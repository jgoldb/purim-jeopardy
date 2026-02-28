const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// ─── In-Memory Stores ────────────────────────────────────────────────────────

const users = new Map();      // username -> { passwordHash, id }
const sessions = new Map();   // token -> username
const games = new Map();      // gameCode -> GameState

// ─── Question Bank ───────────────────────────────────────────────────────────

const { buildRandomBoard } = require('./questions');

// ─── Auth Routes ─────────────────────────────────────────────────────────────

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  if (username.length < 2 || username.length > 20) return res.status(400).json({ error: 'Username must be 2-20 characters' });
  if (password.length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters' });
  if (users.has(username.toLowerCase())) return res.status(409).json({ error: 'Username already taken' });

  const hash = await bcrypt.hash(password, 10);
  const id = uuidv4();
  users.set(username.toLowerCase(), { passwordHash: hash, id, displayName: username });
  const token = uuidv4();
  sessions.set(token, username.toLowerCase());
  res.json({ token, username, userId: id });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  const user = users.get(username.toLowerCase());
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  const token = uuidv4();
  sessions.set(token, username.toLowerCase());
  res.json({ token, username: user.displayName, userId: user.id });
});

// ─── Helper ──────────────────────────────────────────────────────────────────

function generateGameCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function getAuth(socket) {
  const token = socket.handshake.auth?.token;
  if (!token) return null;
  const userKey = sessions.get(token);
  if (!userKey) return null;
  const user = users.get(userKey);
  return { username: user.displayName, userId: user.id, key: userKey };
}

// ─── Socket.IO ───────────────────────────────────────────────────────────────

io.on('connection', (socket) => {
  const auth = getAuth(socket);
  if (!auth) {
    socket.emit('error_msg', 'Authentication required');
    socket.disconnect();
    return;
  }

  console.log(`✓ ${auth.username} connected`);

  // Create Game
  socket.on('create_game', () => {
    let code = generateGameCode();
    while (games.has(code)) code = generateGameCode();

    const { categoryNames, board } = buildRandomBoard();

    const game = {
      code,
      host: auth.key,
      hostName: auth.username,
      players: {},
      categories: categoryNames,
      board,
      state: 'lobby', // lobby | board | clue | buzzer | judging | finished
      currentClue: null,
      buzzerQueue: [],
      buzzerOpen: false,
      currentBuzzerIndex: 0,
      totalSquares: 30,
      answeredSquares: 0,
    };

    game.players[auth.key] = { username: auth.username, score: 0, isHost: true };
    games.set(code, game);
    socket.join(code);
    socket.gameCode = code;
    socket.userKey = auth.key;
    socket.emit('game_created', { code });
    emitGameState(code);
  });

  // Join Game
  socket.on('join_game', ({ code }) => {
    code = (code || '').toUpperCase().trim();
    const game = games.get(code);
    if (!game) return socket.emit('error_msg', 'Game not found');
    if (game.state === 'finished') return socket.emit('error_msg', 'Game has already ended');

    if (!game.players[auth.key]) {
      game.players[auth.key] = { username: auth.username, score: 0, isHost: false };
    }

    socket.join(code);
    socket.gameCode = code;
    socket.userKey = auth.key;
    socket.emit('game_joined', { code });
    emitGameState(code);
    io.to(code).emit('player_joined', { username: auth.username, players: getPlayerList(game) });
  });

  // Start Game (host only)
  socket.on('start_game', () => {
    const game = games.get(socket.gameCode);
    if (!game || game.host !== auth.key) return;
    if (Object.keys(game.players).length < 2) return socket.emit('error_msg', 'Need at least 2 players (including host)');
    game.state = 'board';
    emitGameState(socket.gameCode);
  });

  // Select Square (host only)
  socket.on('select_square', ({ key }) => {
    const game = games.get(socket.gameCode);
    if (!game || game.host !== auth.key || game.state !== 'board') return;
    const square = game.board[key];
    if (!square || square.answered) return;

    square.revealed = true;
    game.currentClue = { key, clue: square.clue, answer: square.answer, value: square.value };
    game.state = 'clue';
    game.buzzerQueue = [];
    game.buzzerOpen = false;
    game.currentBuzzerIndex = 0;
    emitGameState(socket.gameCode);
  });

  // Open Buzzer (host only)
  socket.on('open_buzzer', () => {
    const game = games.get(socket.gameCode);
    if (!game || game.host !== auth.key) return;
    game.state = 'buzzer';
    game.buzzerOpen = true;
    game.buzzerQueue = [];
    game.currentBuzzerIndex = 0;
    io.to(socket.gameCode).emit('buzzer_opened', { timestamp: Date.now() });
    emitGameState(socket.gameCode);
  });

  // Buzz In (player)
  socket.on('buzz_in', () => {
    const game = games.get(socket.gameCode);
    if (!game || !game.buzzerOpen || game.host === auth.key) return;
    // Prevent double buzz
    if (game.buzzerQueue.find(b => b.userKey === auth.key)) return;

    game.buzzerQueue.push({ userKey: auth.key, username: auth.username, timestamp: Date.now() });

    // If first buzzer, notify host immediately
    if (game.buzzerQueue.length === 1) {
      game.state = 'judging';
      game.buzzerOpen = false;
      emitGameState(socket.gameCode);
    }
  });

  // Judge Response (host only)
  socket.on('judge_response', ({ correct }) => {
    const game = games.get(socket.gameCode);
    if (!game || game.host !== auth.key || game.state !== 'judging') return;

    const currentBuzzer = game.buzzerQueue[game.currentBuzzerIndex];
    if (!currentBuzzer) return;

    if (correct) {
      // Award points
      game.players[currentBuzzer.userKey].score += game.currentClue.value;
      game.board[game.currentClue.key].answered = true;
      game.answeredSquares++;

      io.to(socket.gameCode).emit('correct_answer', {
        username: currentBuzzer.username,
        value: game.currentClue.value,
        answer: game.currentClue.answer,
      });

      // Check if game is over
      if (game.answeredSquares >= game.totalSquares) {
        game.state = 'finished';
        emitGameState(socket.gameCode);
        return;
      }

      game.state = 'board';
      game.currentClue = null;
      game.buzzerQueue = [];
      emitGameState(socket.gameCode);
    } else {
      // Deduct points for wrong answer
      game.players[currentBuzzer.userKey].score -= game.currentClue.value;

      io.to(socket.gameCode).emit('wrong_answer', { username: currentBuzzer.username });

      game.currentBuzzerIndex++;
      if (game.currentBuzzerIndex < game.buzzerQueue.length) {
        // Move to next person in queue
        emitGameState(socket.gameCode);
      } else {
        // No more buzzers, re-open or go back to board
        game.state = 'buzzer';
        game.buzzerOpen = true;
        game.currentBuzzerIndex = 0;
        game.buzzerQueue = [];
        emitGameState(socket.gameCode);
      }
    }
  });

  // Skip Question (host only) — no one buzzed / move on
  socket.on('skip_question', () => {
    const game = games.get(socket.gameCode);
    if (!game || game.host !== auth.key) return;

    if (game.currentClue) {
      game.board[game.currentClue.key].answered = true;
      game.answeredSquares++;

      io.to(socket.gameCode).emit('question_skipped', { answer: game.currentClue.answer });

      if (game.answeredSquares >= game.totalSquares) {
        game.state = 'finished';
        emitGameState(socket.gameCode);
        return;
      }
    }

    game.state = 'board';
    game.currentClue = null;
    game.buzzerQueue = [];
    game.buzzerOpen = false;
    emitGameState(socket.gameCode);
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log(`✗ ${auth.username} disconnected`);
  });
});

function getPlayerList(game) {
  return Object.entries(game.players).map(([key, p]) => ({
    username: p.username,
    score: p.score,
    isHost: p.isHost,
  }));
}

function emitGameState(code) {
  const game = games.get(code);
  if (!game) return;

  const sanitizedBoard = {};
  Object.entries(game.board).forEach(([key, sq]) => {
    sanitizedBoard[key] = {
      value: sq.value,
      revealed: sq.revealed,
      answered: sq.answered,
      categoryIndex: sq.categoryIndex,
      questionIndex: sq.questionIndex,
      clue: sq.revealed ? sq.clue : null,
    };
  });

  const currentBuzzer = game.state === 'judging' && game.buzzerQueue[game.currentBuzzerIndex]
    ? game.buzzerQueue[game.currentBuzzerIndex].username
    : null;

  const state = {
    code: game.code,
    hostName: game.hostName,
    state: game.state,
    categories: game.categories,
    board: sanitizedBoard,
    players: getPlayerList(game),
    currentClue: game.currentClue ? { key: game.currentClue.key, clue: game.currentClue.clue, value: game.currentClue.value, answer: game.state === 'judging' ? game.currentClue.answer : null } : null,
    buzzerOpen: game.buzzerOpen,
    currentBuzzer,
    buzzerQueueLength: game.buzzerQueue.length,
    answeredSquares: game.answeredSquares,
    totalSquares: game.totalSquares,
  };

  // Send to all sockets in room, tagging host
  const sockets = io.sockets.adapter.rooms.get(code);
  if (!sockets) return;

  for (const sid of sockets) {
    const s = io.sockets.sockets.get(sid);
    if (s) {
      s.emit('game_state', {
        ...state,
        isHost: s.userKey === game.host,
        myUsername: game.players[s.userKey]?.username,
        // Show answer to host always during clue/buzzer/judging
        currentClue: game.currentClue ? {
          ...state.currentClue,
          answer: s.userKey === game.host ? game.currentClue.answer : state.currentClue?.answer,
        } : null,
      });
    }
  }
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🎯 Jeopardy Live running on http://localhost:${PORT}`));
