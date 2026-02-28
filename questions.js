// ─── Purim Question Bank ─────────────────────────────────────────────────────
// Each category has a pool of questions per value tier (200–1000).
// When a new game is created, ONE question is randomly selected from each pool,
// producing a unique board every time.

const purimCategories = [

  // ──────────────────────────────────────────────────────────────────────────
  // 1. THE MEGILLAH
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'The Megillah',
    questions: {
      200: [
        { clue: 'This is the name of the scroll read on Purim that tells the entire Purim story.', answer: 'What is Megillat Esther (the Book of Esther)?' },
        { clue: 'The Megillah is read this many times over the course of the Purim holiday.', answer: 'What is twice (once at night, once during the day)?' },
        { clue: 'This is the city where the main events of the Megillah take place.', answer: 'What is Shushan (Susa)?' },
        { clue: 'Congregants use noisemakers called this to drown out a villain\'s name during the reading.', answer: 'What are graggers (ra\'ashanim)?' },
        { clue: 'The Megillah is one of the five scrolls in this section of the Hebrew Bible.', answer: 'What are the Ketuvim (Writings)?' },
      ],
      400: [
        { clue: 'The Megillah is notably the only book of the Hebrew Bible that never mentions this entity by name.', answer: 'What is God?' },
        { clue: 'This is the total number of chapters in the Book of Esther.', answer: 'What is ten?' },
        { clue: 'According to tradition, the Megillah must be written on this material, just like a Torah scroll.', answer: 'What is parchment (klaf)?' },
        { clue: 'The Megillah is read from a scroll that is unrolled and folded like this, resembling a letter.', answer: 'What is an igeret (epistle/letter)?' },
        { clue: 'In the Megillah, King Achashverosh rules over this many provinces.', answer: 'What is 127?' },
      ],
      600: [
        { clue: 'This phrase from the Megillah, meaning "on the contrary" or "it was reversed," captures the theme of Purim\'s dramatic turnabout.', answer: 'What is "v\'nahafoch hu"?' },
        { clue: 'The Megillah records that the Jews of Shushan celebrated on the 15th of Adar instead of the 14th, giving rise to this observance.', answer: 'What is Shushan Purim?' },
        { clue: 'This is the name of the tree or gallows that Haman built, which was fifty cubits high.', answer: 'What is the etz (tree/gallows/pole)?' },
        { clue: 'According to the Megillah, Esther invited the king and Haman to this type of gathering — not once, but twice.', answer: 'What is a mishteh (feast/banquet)?' },
        { clue: 'The letters sent throughout the empire authorizing the Jews to defend themselves were sealed with this.', answer: 'What is the king\'s signet ring?' },
      ],
      800: [
        { clue: 'The Megillah states that after Haman\'s downfall, many people of the land converted because of this emotion.', answer: 'What is fear (pachad ha-Yehudim — the fear of the Jews fell upon them)?' },
        { clue: 'This Hebrew word, appearing in Esther 9:28, means "remembered" and is part of why we retell the story each year.', answer: 'What is "nizkarin" (remembered/recalled)?' },
        { clue: 'Esther\'s second banquet request to the king begins with this famous phrase: "If I have found favor in your eyes..."', answer: 'What is "im matzati chen b\'einekha"?' },
        { clue: 'According to the Talmud, this sage was the primary compiler or redactor of the Megillah.', answer: 'Who is the Anshei Knesset HaGedolah (Men of the Great Assembly)?' },
        { clue: 'The Megillah mentions that Mordechai would not bow or prostrate himself; this Hebrew word pair describes his refusal.', answer: 'What is "lo yichra v\'lo yishtachaveh"?' },
      ],
      1000: [
        { clue: 'In the Megillah, the royal scribes are called on the 13th day of this Hebrew month to write Haman\'s decree of destruction.', answer: 'What is Nissan (the first month)?' },
        { clue: 'The final verse of the Megillah describes Mordechai as "ratzui l\'rov echav" — accepted by the majority of his brethren — and the Talmud says this implies this subtle criticism.', answer: 'What is that some members of the Sanhedrin distanced themselves from him (because he entered politics and neglected Torah study)?' },
        { clue: 'This acrostic in Esther 5:4, where the first letters of four consecutive words spell out the Tetragrammaton, is read by some as a hidden divine reference.', answer: 'What is "Yavo HaMelech v\'Haman HaYom" (the first letters spell Y-H-V-H)?' },
        { clue: 'The Megillah uses the Persian loanword "patshegen" for the copy of a royal decree; this word appears only in Esther and one other biblical book.', answer: 'What is the Book of Ezra?' },
        { clue: 'Chapter 9 describes the Jews resting on the 14th of Adar and making it a day of mishteh v\'simcha; this word "simcha" notably does NOT appear in the Megillah in connection with this other event.', answer: 'What is the original 13th of Adar battle (the fighting itself is not described with joy)?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 2. HEROES & VILLAINS
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Heroes & Villains',
    questions: {
      200: [
        { clue: 'This Jewish queen risked her life by approaching the king without being summoned.', answer: 'Who is Esther?' },
        { clue: 'This villain cast lots ("purim") to determine the date for the destruction of the Jews.', answer: 'Who is Haman?' },
        { clue: 'This cousin of Esther raised her as his own daughter and later became a royal official.', answer: 'Who is Mordechai?' },
        { clue: 'This Persian king held a lavish 180-day feast and ruled from India to Ethiopia.', answer: 'Who is King Achashverosh (Ahasuerus/Xerxes)?' },
        { clue: 'This queen was banished for refusing to appear at the king\'s banquet, paving the way for Esther.', answer: 'Who is Vashti?' },
      ],
      400: [
        { clue: 'Haman is identified as the son of this man, an Agagite.', answer: 'Who is Hammedatha?' },
        { clue: 'Mordechai is described in the Megillah as being from this Israelite tribe.', answer: 'What is the tribe of Benjamin?' },
        { clue: 'This was Esther\'s Hebrew name before she was known by her Persian name.', answer: 'What is Hadassah?' },
        { clue: 'These two royal officials plotted to assassinate King Achashverosh, but Mordechai uncovered the conspiracy.', answer: 'Who are Bigtan and Teresh?' },
        { clue: 'Haman\'s wife, who first suggested building the gallows for Mordechai, bore this name.', answer: 'Who is Zeresh?' },
      ],
      600: [
        { clue: 'The Megillah lists this many sons of Haman who were killed by the Jews.', answer: 'What is ten?' },
        { clue: 'This royal official (a eunuch/chamberlain) was sent by the king to bring Vashti wearing the royal crown.', answer: 'Who is Mehuman (or one of the seven chamberlains)?' },
        { clue: 'Mordechai\'s lineage is traced back through Shimei and Kish, connecting him to this biblical king of Israel.', answer: 'Who is King Saul?' },
        { clue: 'According to rabbinic tradition, Haman once served as this lowly occupation before rising to power.', answer: 'What is a barber (or bathhouse attendant)?' },
        { clue: 'Esther\'s chamberlain Hatach served as her messenger to Mordechai; the Talmud identifies him as this biblical figure.', answer: 'Who is Daniel?' },
      ],
      800: [
        { clue: 'Haman is called an "Agagite," connecting him to Agag, the king of this biblical enemy nation of Israel.', answer: 'Who are the Amalekites?' },
        { clue: 'According to midrash, this is the reason Vashti refused to appear at the king\'s feast — she had been afflicted with a skin condition.', answer: 'What is leprosy (or a blemish/tail that appeared on her body)?' },
        { clue: 'The Talmud suggests Esther maintained this quality even while married to the king, as she was "taken" against her will.', answer: 'What is her faithfulness/purity to Mordechai (whom the Talmud says was her husband)?' },
        { clue: 'When the king could not sleep and had the chronicles read, this act of Mordechai was found recorded but unrewarded.', answer: 'What is saving the king\'s life by revealing the assassination plot?' },
        { clue: 'Zeresh advised Haman to prepare the gallows, but when she saw Mordechai being honored, she told Haman he would surely do this.', answer: 'What is fall before Mordechai (she predicted his downfall)?' },
      ],
      1000: [
        { clue: 'The Talmud (Megillah 12b) offers this reason for why the Jews of that generation deserved Haman\'s decree: they participated in the feast of this king.', answer: 'What is the feast of Achashverosh (they enjoyed the banquet that used vessels from the Temple)?' },
        { clue: 'A midrash teaches that when Haman was leading Mordechai through the streets on horseback, this daughter of Haman made a humiliating mistake involving a chamber pot, and then took her own life.', answer: 'What is pouring waste on Haman\'s head (she mistook her own father for Mordechai from above)?' },
        { clue: 'According to the Vilna Gaon, the three-day fast Esther called corresponds to these three Jewish holidays that fell during those days.', answer: 'What are the 14th, 15th, and 16th of Nissan (Pesach)?' },
        { clue: 'The Megillah\'s phrase that Mordechai was "ish Yemini" has a double meaning: a Benjaminite and, according to the Talmud, this.', answer: 'What is that all his actions were with his "right hand" (yamin), meaning righteous?' },
        { clue: 'When the names of Haman\'s ten sons are read in the Megillah, tradition requires them to be read in this distinctive manner.', answer: 'What is in a single breath (to indicate they all died simultaneously)?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 3. PURIM TRADITIONS
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Purim Traditions',
    questions: {
      200: [
        { clue: 'These triangular filled pastries are the most iconic Purim treat.', answer: 'What are hamantaschen (oznei Haman)?' },
        { clue: 'This Purim mitzvah involves sending gifts of food to friends and is known by its Hebrew name.', answer: 'What is mishloach manot (shalach manos)?' },
        { clue: 'On Purim, it is customary to dress up in these, similar to Halloween.', answer: 'What are costumes (masquerades/disguises)?' },
        { clue: 'This mitzvah of giving money to the poor is specifically fulfilled on Purim day.', answer: 'What is matanot la\'evyonim?' },
        { clue: 'The festive Purim meal eaten during the day is called this.', answer: 'What is the Purim seudah?' },
      ],
      400: [
        { clue: 'According to a famous Talmudic statement, one should drink on Purim until they cannot distinguish between these two phrases.', answer: 'What is "cursed be Haman" and "blessed be Mordechai" (arur Haman / baruch Mordechai)?' },
        { clue: 'The minimum requirement for mishloach manot is this many food items sent to this many people.', answer: 'What is two foods to one person?' },
        { clue: 'The fast day observed the day before Purim commemorates Esther\'s request and is called this.', answer: 'What is Ta\'anit Esther (the Fast of Esther)?' },
        { clue: 'Hamantaschen are traditionally filled with this poppy-seed filling in Ashkenazi tradition.', answer: 'What is mohn (poppy seed paste)?' },
        { clue: 'The custom of wearing costumes on Purim is said to hint at this theme of the Purim story.', answer: 'What is hiddenness / concealment (God\'s hidden hand, Esther\'s hidden identity)?' },
      ],
      600: [
        { clue: 'This humorous Purim tradition involves a rabbi or student delivering a mock Torah lecture full of jokes and wordplay.', answer: 'What is a Purim Torah (or Purim shpiel)?' },
        { clue: 'In the Purim seudah, it is customary to begin the meal during the day and extend it into this time.', answer: 'What is the evening (the meal stretches into nightfall)?' },
        { clue: 'This special paragraph is added to the Amidah prayer and to Birkat Hamazon on Purim.', answer: 'What is Al HaNissim (for the miracles)?' },
        { clue: 'Residents of ancient walled cities (like Jerusalem) celebrate Purim one day later, on the 15th of Adar, known as this.', answer: 'What is Shushan Purim?' },
        { clue: 'The minimum matanot la\'evyonim requires giving gifts to at least this many poor people.', answer: 'What is two?' },
      ],
      800: [
        { clue: 'When Purim falls on a specific day in Jerusalem, the celebrations are spread over three days, and this unusual situation is called this.', answer: 'What is Purim Meshulash (Triple Purim, when Shushan Purim falls on Shabbat)?' },
        { clue: 'The custom of the machatzit hashekel (half-shekel) given before Purim commemorates donations to this ancient institution.', answer: 'What is the Beit HaMikdash (Holy Temple)?' },
        { clue: 'This section from the Torah (Exodus 17) is read on Purim morning because it describes the battle with Amalek.', answer: 'What is the Torah reading about the war with Amalek at Rephidim?' },
        { clue: 'According to halacha, the Purim seudah should ideally feature this staple, similar to Shabbat and holidays.', answer: 'What is bread (lechem/challah — a proper meal with bread)?' },
        { clue: 'In some Sephardic communities, a straw effigy of Haman is burned in this Purim night custom.', answer: 'What is the burning of Haman (Haman\'s bonfire)?' },
      ],
      1000: [
        { clue: 'The Rema rules that the Purim seudah obligation is fulfilled even if one eats this type of meal, though it is not ideal.', answer: 'What is a meal without bread (a snack-type meal — though the custom is to have a proper bread meal)?' },
        { clue: 'According to the Mishnah Berurah, mishloach manot should consist of items that are this, so the recipient can eat them at the Purim seudah.', answer: 'What is ready-to-eat foods (foods that require no further preparation)?' },
        { clue: 'The Talmud in Megillah 7b records this shocking incident between Rabbah and Rabbi Zeira at a Purim feast, which is used to debate the limits of drinking.', answer: 'What is Rabbah slaughtering (killing) Rabbi Zeira while intoxicated, then reviving him through prayer?' },
        { clue: 'In a Jewish leap year, the "minor" Purim observed in the first Adar is called this.', answer: 'What is Purim Katan?' },
        { clue: 'The Shulchan Aruch rules that one who lives in an unwalled city but travels to a walled city on Purim must observe this many days of Purim obligations.', answer: 'What is dependent on where one is at dawn (alot hashachar) on the 14th?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 4. PURIM FOOD & DRINK
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Purim Food & Drink',
    questions: {
      200: [
        { clue: 'The triangular shape of hamantaschen is traditionally said to resemble this part of Haman.', answer: 'What are his ears (oznei Haman) or his three-cornered hat?' },
        { clue: 'This alcoholic beverage features prominently in both the Purim story and Purim celebrations.', answer: 'What is wine?' },
        { clue: 'This sweet, braided bread is served at the Purim seudah in many Ashkenazi communities.', answer: 'What is challah?' },
        { clue: 'A popular modern hamantaschen filling, this spread is made from chocolate and hazelnuts.', answer: 'What is Nutella (or chocolate)?' },
        { clue: 'In Israel, hamantaschen are called "oznei Haman," which literally translates to this.', answer: 'What is "ears of Haman"?' },
      ],
      400: [
        { clue: 'This Purim pastry popular in Sephardic communities is a fried dough fritter soaked in honey or sugar syrup.', answer: 'What are bimuelos (or fazuelos/fijuelas)?' },
        { clue: 'Wine plays a central role in the Megillah because the story\'s turning points all happen at these events.', answer: 'What are banquets/feasts (mishteh, from the root "to drink")?' },
        { clue: 'This traditional Ashkenazi Purim food is a bean or chickpea dish, eaten to recall the seeds Esther ate in the palace.', answer: 'What is nahit (cooked chickpeas) or beans?' },
        { clue: 'Kreplach, a meat-filled dumpling, is traditionally eaten on Purim because the meat is hidden, symbolizing this Purim theme.', answer: 'What is hiddenness/concealment?' },
        { clue: 'The word "mishteh" (feast) appears in the Megillah this many times, more than in any other book of Tanakh.', answer: 'What is approximately 20 times?' },
      ],
      600: [
        { clue: 'Persian Jewish communities traditionally serve this saffron-scented rice dish at the Purim seudah, honoring the story\'s Persian setting.', answer: 'What is jeweled rice (or saffron rice / polow)?' },
        { clue: 'According to midrash, Esther ate only seeds and legumes in the palace to maintain this dietary practice.', answer: 'What is keeping kosher (she avoided non-kosher food)?' },
        { clue: 'This Purim treat popular in Italy, also known as "Haman\'s ears," is a fried ribbon-shaped pastry dusted with powdered sugar.', answer: 'What are orecchie di Aman (or galach ears / kiechel)?' },
        { clue: 'Some communities have a custom to include this specific fruit in mishloach manot because its Hebrew name ("egoz") has the same gematria as "cheit" (sin).', answer: 'What are walnuts (though some actually avoid them for this reason)?' },
        { clue: 'Turkish and Greek Jews serve these ring-shaped cookies on Purim called "rosquitas" or "travados," symbolizing this.', answer: 'What are the ropes/chains used on Haman (or the circular nature of fate)?' },
      ],
      800: [
        { clue: 'The Talmudic prescription to drink "ad d\'lo yada" has led to the custom in some communities to fulfill it by doing this instead of heavy drinking.', answer: 'What is taking a nap (sleeping — when asleep you cannot distinguish between Haman and Mordechai)?' },
        { clue: 'Indian Jewish communities (Bene Israel) prepare this coconut-based sweet for Purim, connecting to their local culinary traditions.', answer: 'What is halwa (or coconut burfi/laddu)?' },
        { clue: 'A traditional hamantaschen dough is made with these three base ingredients, distinguishing it from a cookie or cake dough.', answer: 'What are flour, oil/butter, and sugar (a yeast or non-yeast pastry dough)?' },
        { clue: 'The Aruch HaShulchan explains that the obligation to drink on Purim is specifically linked to drinking during this Purim event.', answer: 'What is the Purim seudah (the festive meal, not random partying)?' },
        { clue: 'Some North African communities serve a whole fish at the Purim seudah because the month of Adar is associated with this zodiac sign.', answer: 'What is Pisces (Dagim/fish)?' },
      ],
      1000: [
        { clue: 'The "Keara" tradition in some Yemenite communities involves preparing a special Purim plate with symbolic foods including this many items representing aspects of the Purim story.', answer: 'What is a plate with items like wheat (bread of the seudah), seeds (Esther\'s diet), and wine?' },
        { clue: 'According to the Rambam, the highest form of Purim celebration is not drinking but rather this act, which brings the greatest joy.', answer: 'What is gladdening the hearts of the poor, orphans, and widows (matanot la\'evyonim over the seudah)?' },
        { clue: 'The prune filling (lekvar) in hamantaschen became popular among Eastern European Jews partly because this ingredient was more affordable than poppy seeds in certain regions, and its dark color was said to represent this.', answer: 'What is Haman\'s dark/evil nature (or the darkness before redemption)?' },
        { clue: 'According to one opinion in the Talmud, the trees of the Purim story give a hidden meaning to the word "etz" (tree/gallows), and this wood was used for Haman\'s gallows.', answer: 'What is a thorn bush or cedar (the Talmud debates which species of tree)?' },
        { clue: 'Rav Shlomo Alkabetz (author of Lecha Dodi) wrote a Purim commentary called "Manot HaLevi" in which he explains that the root of mishloach manot is to increase this, countering Haman\'s claim that the Jews were "mefuzar u\'meforad" (scattered and divided).', answer: 'What is friendship and unity among Jews?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 5. SHUSHAN & PERSIA
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Shushan & Persia',
    questions: {
      200: [
        { clue: 'The Purim story takes place in this ancient empire that ruled much of the known world.', answer: 'What is the Persian Empire?' },
        { clue: 'Shushan served as this type of city for the Persian Empire — its main governmental seat.', answer: 'What is the capital (or one of the royal capitals)?' },
        { clue: 'The ruins of ancient Shushan (Susa) are located in this modern-day country.', answer: 'What is Iran?' },
        { clue: 'King Achashverosh\'s empire stretched from India to this African region.', answer: 'What is Cush (Ethiopia/Nubia)?' },
        { clue: 'The king held his famous feast in the garden courtyard of this building.', answer: 'What is the royal palace (bitan ha-melech)?' },
      ],
      400: [
        { clue: 'Many historians identify King Achashverosh with this Persian king known to the Greeks.', answer: 'Who is Xerxes I?' },
        { clue: 'The 180-day feast described in the Megillah is believed by scholars to have been preparation for this military campaign.', answer: 'What is the invasion of Greece?' },
        { clue: 'The Megillah describes the palace decorations using these colorful fabrics: white, fine cotton, and this royal color.', answer: 'What is blue and purple (techelet v\'argaman)?' },
        { clue: 'The royal communication system described in the Megillah, using riders on horseback, resembles this famous Persian postal system.', answer: 'What is the Angarium (the royal post/courier system)?' },
        { clue: 'The Megillah mentions drinking vessels of gold that were "different from one another," reflecting this Persian custom.', answer: 'What is lavish display of royal wealth (each vessel was unique)?' },
      ],
      600: [
        { clue: 'According to the Talmud, the vessels used at Achashverosh\'s feast were actually these sacred objects, plundered from Jerusalem.', answer: 'What are the vessels of the Beit HaMikdash (Holy Temple)?' },
        { clue: 'The Megillah mentions the "law of the Persians and Medes that cannot be revoked," which forced the king to issue a second decree instead of this.', answer: 'What is canceling/revoking the first decree?' },
        { clue: 'The Book of Esther names seven eunuchs and seven advisors to the king, reflecting this Persian governing structure.', answer: 'What is the council of seven noble families (the seven princes of Persia and Media)?' },
        { clue: 'Shushan was situated on the banks of this river, a detail confirmed by both archaeology and the Book of Daniel.', answer: 'What is the Ulai River (or Choaspes/Karkheh)?' },
        { clue: 'The archaeological site of Susa was extensively excavated starting in 1884 by this French archaeologist.', answer: 'Who is Marcel-Auguste Dieulafoy (or earlier, William Loftus)?' },
      ],
      800: [
        { clue: 'The ancient Persian religion practiced by the kings of the Achashverosh era was this faith, founded by Zarathustra.', answer: 'What is Zoroastrianism?' },
        { clue: 'The Purim story takes place during the period between the First and Second Temples, specifically during this era of Jewish history.', answer: 'What is the Babylonian/Persian exile?' },
        { clue: 'The Megillah\'s reference to "letters written in the king\'s name and sealed with the king\'s ring" describes documents written in this script.', answer: 'What is cuneiform (or Old Persian script)?' },
        { clue: 'According to the Talmud, Achashverosh was not of royal blood but rose to power through this means.', answer: 'What is wealth (he bought the throne with his riches)?' },
        { clue: 'The palace at Susa featured a distinctive architectural element — an audience hall supported by 36 columns known by this Persian name.', answer: 'What is an apadana (the columned audience hall)?' },
      ],
      1000: [
        { clue: 'The phrase "every man should rule in his own house" — the final decree of chapter 1 — is seen by historians as reflecting this Persian social institution.', answer: 'What is patriarchal household authority (the Persian emphasis on male household governance)?' },
        { clue: 'Some scholars connect the name "Esther" to this Mesopotamian goddess, while "Mordechai" may derive from this deity\'s name.', answer: 'Who are Ishtar and Marduk?' },
        { clue: 'The French excavations at Susa discovered the famous "Frieze of Archers" from the palace of Darius, now displayed in this museum, giving context to the Purim story\'s setting.', answer: 'What is the Louvre?' },
        { clue: 'An ancient city in Iran called "Shush" maintains a site venerated for centuries by Jews, Muslims, and Christians alike as the tomb of this Purim figure.', answer: 'Who is Daniel (the Tomb of Daniel in Susa) — though a tomb of Esther and Mordechai is in Hamadan?' },
        { clue: 'The city of Hamadan in modern Iran is identified with the ancient city of Ecbatana, and it contains a shrine traditionally identified as the burial site of these two Purim heroes.', answer: 'Who are Esther and Mordechai?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 6. COSTUMES & CONCEALMENT
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Costumes & Concealment',
    questions: {
      200: [
        { clue: 'Esther hid this fact about herself from the king on Mordechai\'s instructions.', answer: 'What is her Jewish identity?' },
        { clue: 'The name "Esther" is related to this Hebrew word meaning "hidden" or "concealed."', answer: 'What is "nistar/hastir" (hidden)?' },
        { clue: 'Purim is the only Jewish holiday where this playful activity of dressing up is a widespread custom.', answer: 'What is wearing costumes?' },
        { clue: 'Children (and adults) on Purim often dress as characters from the Megillah, kings, queens, and this villain.', answer: 'Who is Haman?' },
        { clue: 'The theme of concealment in Purim is echoed in this traditional pastry where the filling is hidden inside.', answer: 'What are hamantaschen?' },
      ],
      400: [
        { clue: 'The concept of "hester panim" — God hiding His face — is connected to Purim through this verse in Deuteronomy 31:18.', answer: 'What is "V\'anochi haster astir panai" (I will surely hide My face)?' },
        { clue: 'According to one tradition, the custom of wearing costumes on Purim began in this Italian Jewish community in the 15th century, influenced by local carnival celebrations.', answer: 'What is the Italian Jewish communities (Venice, Rome, etc.)?' },
        { clue: 'In the Purim story, this character\'s true loyalty is concealed until the climactic moment of revelation at the banquet.', answer: 'Who is Esther (she reveals her identity and Haman\'s plot)?' },
        { clue: 'The Megillah records that Mordechai put on sackcloth, but later he wore these royal garments of blue, white, and gold.', answer: 'What are royal robes (including a golden crown and a garment of fine linen and purple)?' },
        { clue: 'Some explain the custom of masquerading on Purim as representing the idea that things are not as they appear, known as this Purim concept.', answer: 'What is "v\'nahafoch hu" (everything is turned upside down/reversed)?' },
      ],
      600: [
        { clue: 'The Talmud quotes a verse from Deuteronomy — "I will surely hide (haster astir) My face" — and says the double language of hiding alludes to this figure and time period.', answer: 'Who is Esther (the hiding of God during the time of Esther)?' },
        { clue: 'Cross-dressing on Purim is debated by halachic authorities; this 16th-century rabbi in the Rema permits it as Purim joy.', answer: 'Who is Rabbi Moshe Isserles (the Rema)?' },
        { clue: 'In the Megillah, the king\'s sleepless night is described as "the king\'s sleep fled" — which Midrash interprets as referring not to Achashverosh but to this hidden "King."', answer: 'Who is the King of Kings / God (Melech Malchei HaMelachim)?' },
        { clue: 'Purim is compared to Yom Kippurim (literally "a day like Purim") suggesting that both holidays share this theme of transformation beneath the surface.', answer: 'What is the theme of hidden/inner reality being revealed (teshuvah and spiritual transformation)?' },
        { clue: 'Some Hasidic traditions hold that Purim costumes represent the idea that every Jewish soul contains this hidden quality, regardless of outer appearance.', answer: 'What is a spark of holiness (netzutz kedushah) / the hidden pintele Yid?' },
      ],
      800: [
        { clue: 'The Zohar teaches that Purim will be the only holiday still observed in the Messianic era because of this unique quality of the holiday.', answer: 'What is the revelation of God\'s hidden providence / the deepest level of divine concealment becoming revelation?' },
        { clue: 'This kabbalistic concept explains that Purim represents the highest level of divine light specifically because it comes through concealment rather than open miracles.', answer: 'What is "or makif" (surrounding/hidden light) or the concept that the greatest light comes through darkness?' },
        { clue: 'The Arizal taught that Yom Kippurim is called "K-Purim" (like Purim) because while Yom Kippur achieves atonement through affliction, Purim achieves it through this.', answer: 'What is joy and celebration (simcha)?' },
        { clue: 'Haman\'s lots (purim) appeared random, but concealed this deeper reality according to Jewish theology.', answer: 'What is divine providence / hashgacha pratit (God guiding events behind apparent randomness)?' },
        { clue: 'In the adloyada Purim parades (named for "ad d\'lo yada"), costumes and revelry serve this deeper spiritual purpose according to Hasidic thought.', answer: 'What is transcending rational distinctions to reach a level of faith beyond intellect (bittul — self-nullification)?' },
      ],
      1000: [
        { clue: 'Rabbi Tzadok HaKohen of Lublin teaches that the lots of Purim represent the idea that at the deepest level, this apparent opposite pair is actually unified in divine will.', answer: 'What is good and evil (or Haman and Mordechai — at the deepest level, all serves God\'s purpose)?' },
        { clue: 'The Bnei Yissaschar explains that Adar\'s mazal (Pisces — fish) connects to Purim\'s concealment theme because fish have this quality that symbolizes hiddenness from the "evil eye."', answer: 'What is being covered/hidden by water (the sea conceals them, protecting from ayin hara)?' },
        { clue: 'According to Rav Hutner, the fact that Esther\'s name hints at hester (concealment) while her actions bring everything to light represents this paradox at the heart of Purim.', answer: 'What is that the greatest revelation comes specifically from within the deepest concealment (galut leading to geulah)?' },
        { clue: 'The Pri Chadash discusses whether the lenient Purim costume customs extend to violating this Torah prohibition and concludes with specific limitations.', answer: 'What is "lo yilbash" — the prohibition of wearing clothing of the opposite gender?' },
        { clue: 'The Sfat Emet explains that the reason Purim is named for the "pur" (Haman\'s lot) rather than the salvation is because the deepest miracle of Purim is this.', answer: 'What is the transformation of the lot/chance itself — the randomness was revealed to be divine design all along?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 7. PURIM AROUND THE WORLD
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Purim Around the World',
    questions: {
      200: [
        { clue: 'In Israel, children celebrate Purim with costume parades through the streets, called this.', answer: 'What is the Adloyada?' },
        { clue: 'In this Middle Eastern country, Jews visit the traditional Tomb of Esther and Mordechai in Hamadan.', answer: 'What is Iran?' },
        { clue: 'The largest Purim parade in the United States takes place annually in this New York City neighborhood.', answer: 'What is Crown Heights, Brooklyn (the Chabad parade)?' },
        { clue: 'Shushan Purim, celebrated one day after regular Purim, is observed in this holy city.', answer: 'What is Jerusalem?' },
        { clue: 'Many communities around the world hold a Purim carnival with games and booths known by this Yiddish-influenced name.', answer: 'What is a Purim carnival (or Purimshpiel for the theatrical tradition)?' },
      ],
      400: [
        { clue: 'This Italian city\'s Jewish ghetto had one of the earliest recorded Purim carnivals, influenced by the famous local festival held around the same time of year.', answer: 'What is Venice (Purim near Carnival season)?' },
        { clue: 'In this North African country, Jews celebrate a local "Purim" called "Purim of the Burnous" commemorating a community\'s deliverance.', answer: 'What is Libya (or Morocco — various North African communities have local Purims)?' },
        { clue: 'Ethiopian Jews (Beta Israel) celebrate a holiday similar to Purim\'s themes of deliverance, but their unique tradition is called this.', answer: 'What is Buhe or Sigd (though Sigd is more associated with Yom Kippur themes; they celebrate Purim with unique customs)?' },
        { clue: 'Persian Jews have a special Purim custom of hitting each other gently with leek stalks during the Megillah reading, symbolizing this.', answer: 'What is driving away Haman / symbolically beating the enemy?' },
        { clue: 'In Cochin (Kochi), India, the Jewish community celebrates Purim with this type of performance featuring songs in the local language.', answer: 'What is a Purim play/drama (performed in Malayalam)?' },
      ],
      600: [
        { clue: 'Several Jewish communities celebrate their own local "Purim" commemorating miraculous deliverances; the most famous is "Purim Vintz" celebrated by the Jews of this German city.', answer: 'What is Frankfurt?' },
        { clue: 'The tradition of the adloyada parade in Tel Aviv was first organized in this decade of the 20th century.', answer: 'What is the 1910s (first held in 1912)?' },
        { clue: 'Bukharian Jews from Central Asia celebrate Purim with a special dish called "oshi sabo" and performances in this Judeo-language.', answer: 'What is Bukhori (Judeo-Tajik/Judeo-Persian)?' },
        { clue: 'This Mediterranean island\'s Jewish community had a "Purim of the Earthquake" celebrating survival from a devastating natural disaster.', answer: 'What is Rhodes (Purim de los Terremotos)?' },
        { clue: 'The community of Hebron celebrates a special local Purim called "Window Purim" (Purim Taka) commemorating a miracle involving this.', answer: 'What is a window through which the community was saved from a threatening pasha/ruler?' },
      ],
      800: [
        { clue: 'The Jewish community of Saragossa, Spain, established a local Purim in 1420 after being saved from this type of threat that plagued medieval Jewish communities.', answer: 'What is a blood libel / false accusation?' },
        { clue: 'The oldest recorded "special Purim" is "Purim of Narbonne" in France, dating to this century.', answer: 'What is the 12th century (approximately 1236)?' },
        { clue: 'In this country\'s city of Casablanca, the Jewish community celebrates "Purim Hitler" on the same date as regular Purim, adding remembrance of liberation from the Nazis.', answer: 'What is Morocco?' },
        { clue: 'The Cairo Geniza, discovered in this Egyptian synagogue, contained several ancient documents recording local Purim celebrations with unique liturgical poems.', answer: 'What is the Ben Ezra Synagogue?' },
        { clue: 'Yemeni Jewish Purim traditions include reading the Megillah with a unique cantillation (trope) system and this special community gathering on the night before Purim.', answer: 'What is a communal reading and study session / special selichot-style gathering?' },
      ],
      1000: [
        { clue: 'The "Purim of Cairo" (Purim Mitzrayim) in 1524 celebrates the Jewish community\'s deliverance from this Ottoman governor who had plotted their destruction.', answer: 'Who is Ahmad Pasha (who was killed before he could carry out his plot)?' },
        { clue: 'The "Purim Curtains" (Purim de las Cortinas) celebrated by the Jews of this Adriatic coast city commemorates the discovery that accusations against the community were fabricated, with evidence literally hidden behind curtains.', answer: 'What is Zante (Zakynthos), Greece?' },
        { clue: 'Some communities in Kurdistan had a unique Purim tradition of enacting a mock battle in which young men would divide into two teams representing these opposing forces.', answer: 'What are the Jews vs. the forces of Haman (a symbolic reenactment of the Purim battle)?' },
        { clue: 'The "Scroll of Esther" from the Italian Jewish tradition often included elaborate illustrated borders; the earliest known illustrated Megillah dates to this century.', answer: 'What is the 16th century (some argue 13th-14th for fragments)?' },
        { clue: 'In the city of Ancona, Italy, the Jewish community celebrates a second Purim on the 21st of Tevet because of a miracle in 1690 involving this type of natural disaster.', answer: 'What is an earthquake (the Jewish quarter was spared)?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 8. ADAR & THE JEWISH CALENDAR
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Adar & the Calendar',
    questions: {
      200: [
        { clue: 'Purim is celebrated on the 14th of this Hebrew month.', answer: 'What is Adar?' },
        { clue: 'The famous Talmudic saying states: "When Adar enters, we increase in..." this.', answer: 'What is joy (simcha)?' },
        { clue: 'Haman cast lots to choose this specific date for the destruction of the Jews, landing on the 13th of Adar.', answer: 'What is the date of the planned genocide?' },
        { clue: 'The zodiac sign associated with the month of Adar is this water creature.', answer: 'What is Pisces (Dagim — fish)?' },
        { clue: 'In a Jewish leap year, a second Adar is added; Purim is celebrated in this Adar.', answer: 'What is the second Adar (Adar Bet/Sheni)?' },
      ],
      400: [
        { clue: 'The 13th of Adar, the day before Purim, is observed as this fast day.', answer: 'What is Ta\'anit Esther (the Fast of Esther)?' },
        { clue: 'According to tradition, both the birth and death of Moshe Rabbeinu occurred on the 7th of this month, making it significant beyond Purim.', answer: 'What is Adar?' },
        { clue: 'In a leap year, the celebration held in the first Adar on the 14th is called this.', answer: 'What is Purim Katan (minor Purim)?' },
        { clue: 'The Shabbat before Purim has a special Torah reading and is called this, named after the half-shekel contribution.', answer: 'What is Shabbat Shekalim?' },
        { clue: 'The Shabbat immediately before Purim, when we read about Amalek, is called this.', answer: 'What is Shabbat Zachor?' },
      ],
      600: [
        { clue: 'Haman was pleased when the lot fell on Adar because it was the month Moshe died, but he didn\'t know this positive fact about the same date.', answer: 'What is that Moshe was also born on the 7th of Adar (birth outweighs death)?' },
        { clue: 'The four special Shabbatot readings around Purim time are Shekalim, Zachor, Parah, and this one, which discusses the first of Nissan.', answer: 'What is Shabbat HaChodesh?' },
        { clue: 'Megillat Esther states the month was "nahafoch" — transformed — from sorrow to joy, from mourning to this.', answer: 'What is a holiday / yom tov (mi-evel l\'yom tov)?' },
        { clue: 'The reading of Parshat Zachor before Purim is considered by most authorities to be this level of obligation.', answer: 'What is a Torah-level obligation (d\'oraita — a biblical commandment to remember Amalek)?' },
        { clue: 'Cities that were walled in the time of this biblical leader celebrate Purim on the 15th (Shushan Purim), not the 14th.', answer: 'Who is Yehoshua (Joshua)?' },
      ],
      800: [
        { clue: 'The Talmud in Megillah discusses cities that have "doubtful" walled status and must observe Purim on the 14th, 15th, or both; this city in Israel is the classic example.', answer: 'What is Tiberias (because it is walled on one side by the Sea of Galilee)?' },
        { clue: 'According to the Yerushalmi, the reason Purim is connected to Yehoshua for determining walled cities (rather than the time of Achashverosh) is to give honor to this land.', answer: 'What is Eretz Yisrael (the Land of Israel, which was desolate during Achashverosh\'s time)?' },
        { clue: 'The custom of reading the Torah on Purim morning includes the passage from Exodus about the Amalek battle, starting with these words.', answer: 'What is "Vayavo Amalek" (and Amalek came to fight against Israel in Rephidim)?' },
        { clue: 'The Talmud derives that Purim should always be celebrated in Adar and never postponed from this verse in the Megillah.', answer: 'What is "v\'lo ya\'avor" (and it shall not pass/be changed) — the days should not pass from their appointed time?' },
        { clue: 'The month preceding Adar is Shevat; the Talmud connects the joy of Adar to the diminishing of this negative quality that was strong in the preceding months.', answer: 'What is the power of harsh judgment (din) — Adar sweetens the judgments of Tevet and Shevat?' },
      ],
      1000: [
        { clue: 'The Turei Even asks a famous question: how can we read the Megillah on the night of the 14th when the miracle of the Jews\' victory actually occurred on the 13th, and the celebration began on this date?', answer: 'What is the 14th during the day (the night of the 14th is technically still the 13th\'s events)?' },
        { clue: 'According to the Talmud (Megillah 6b), if Purim falls on Shabbat in a walled city, the observances are divided over three days in a practice called Purim Meshulash; the Megillah is read on this day.', answer: 'What is Thursday (the 13th — moved earlier to Friday/Thursday because it can\'t be read on Shabbat in walled cities)?' },
        { clue: 'The Chatam Sofer explains that Haman\'s lot-casting began in Nissan and ended in Adar; the lot "fell" on Adar because God arranged it to be the month farthest from Nissan for this strategic reason.', answer: 'What is to give the Jews maximum time to repent (teshuvah) between the decree and its intended execution?' },
        { clue: 'Some Rishonim hold that the phrase "layehudim hayeta orah v\'simcha v\'sasson vikar" refers not to literal light and joy but to these four specific mitzvot.', answer: 'What are Torah (orah), Yom Tov (simcha), Brit Milah (sasson), and Tefillin (yekar) — per the Talmud Megillah 16b?' },
        { clue: 'The Meshech Chochmah explains the unusual halacha that Purim observance is determined by location (walled vs. unwalled) rather than personal status, unlike every other Jewish holiday, because of this thematic reason.', answer: 'What is that Purim celebrates communal salvation of the Jewish people as a whole — the miracle was about place and community, not individual status?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 9. GEMATRIA & WORDPLAY
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Gematria & Wordplay',
    questions: {
      200: [
        { clue: 'The word "Purim" comes from this Persian/Akkadian word meaning "lot" or "lottery."', answer: 'What is "pur"?' },
        { clue: 'The name "Hadassah" (Esther\'s Hebrew name) means this fragrant plant.', answer: 'What is a myrtle (hadas)?' },
        { clue: 'The Hebrew word "Megillah" comes from the root meaning this action done to a scroll.', answer: 'What is to roll/unroll (galal)?' },
        { clue: 'In modern Hebrew, the word "megillah" has also come to mean this, describing a long, complicated story.', answer: 'What is a long, drawn-out narrative or saga?' },
        { clue: 'The Hebrew word for "lots" gives us the name of the holiday in its plural form: this.', answer: 'What is Purim (plural of pur)?' },
      ],
      400: [
        { clue: 'The gematria (numerical value) of "Haman" is this number.', answer: 'What is 95 (ה=5, מ=40, נ=50)?' },
        { clue: '"Arur Haman" (cursed is Haman) and "Baruch Mordechai" (blessed is Mordechai) share this same gematria value, connecting to the drinking obligation.', answer: 'What is 502?' },
        { clue: 'Esther\'s name in Hebrew (אסתר) is linked to the word "hastara," which means this.', answer: 'What is concealment or hiddenness?' },
        { clue: 'The word "melech" (king) appears in the Megillah approximately this many times, and the Midrash says it sometimes refers to God.', answer: 'What is approximately 190 times?' },
        { clue: 'The three-letter root of "Mordechai" (מ-ר-ד) is connected to this Aramaic word for a bitter spice used in the Temple.', answer: 'What is "mor deror" (pure myrrh — mara dachya in Aramaic)?' },
      ],
      600: [
        { clue: 'The gematria of "Esther" (אסתר) equals 661, which is the same as the phrase "I will surely hide" from this Torah verse.', answer: 'What is "Haster Astir" (Deuteronomy 31:18)?' },
        { clue: 'In the list of Haman\'s ten sons, three Hebrew letters are written smaller than the rest (tav, shin, zayin), and their combined numerical value hints at this future year of significance.', answer: 'What is the year 5707 (1946-47), connected to the Nuremberg trials?' },
        { clue: 'The word "ha-melech" (the king) at the beginning of chapter 6 is interpreted by the Talmud with an extra layer of meaning because the verse lacks this specific information.', answer: 'What is the king\'s name (it just says "the king" — implying the King of Kings, God)?' },
        { clue: 'The unusual large letter "vav" in the name Vaizata (one of Haman\'s sons) is homiletically connected to this image by the commentators.', answer: 'What is the gallows/pole (the elongated vav resembles the tall pole on which they were hung)?' },
        { clue: 'The gematria of "ra\'ash" (noise, as in the noise of the gragger) hints at the first letters of "Rosh, Ayin, Shin" which stand for these three wicked biblical figures.', answer: 'What is an allusion to Esav, Amalek, and other enemies (various interpretations exist)?' },
      ],
      800: [
        { clue: 'The initial letters of "Yavo HaMelech v\'Haman HaYom" (let the king and Haman come today) from Esther 5:4 spell out this four-letter divine name.', answer: 'What is the Tetragrammaton — YHVH (יהוה)?' },
        { clue: 'The final letters of "ki chol zeh einenu shoveh li" (all this is worthless to me), spoken by Haman, spell out this name of God.', answer: 'What is the name of God (the letters also form a divine reference, as analyzed by Ba\'al HaTurim)?' },
        { clue: 'The Torah writes "Timcheh et zecher Amalek" (erase the memory of Amalek), and there is a well-known halachic debate about the pronunciation of "zecher" vs. this alternative vocalization.', answer: 'What is "zeicher" (with a tzeirei vs. a segol — most communities read it both ways to fulfill both opinions)?' },
        { clue: 'The word "pur" is not Hebrew but rather this ancient language, and the Megillah itself translates it as "ha-goral" (the lot).', answer: 'What is Akkadian (or Persian/Old Persian)?' },
        { clue: 'According to the Ba\'al HaTurim, the phrase "laharog u\'l-abed" (to kill and to destroy) in the Megillah has the same gematria as this Hebrew phrase revealing who was truly behind the decree.', answer: 'What is "zeh Haman" or a similar phrase identifying Haman as the instigator (various Ba\'al HaTurim connections exist)?' },
      ],
      1000: [
        { clue: 'The Vilna Gaon found that the initial letters of "HaMelech, ba\'erev, Haman, v\'Esther" (Esther 7:1) plus a divine name hint at the hidden presence of God; this phenomenon of encoded names is called this in Torah study.', answer: 'What is roshei teivot (acronyms/initial letters) — a form of remez (hint)?' },
        { clue: 'The word "v\'nahafoch" (and it was reversed) has a gematria of 155, equal to this key theological term that describes God\'s direct intervention in human affairs.', answer: 'What is "nes nigleh" or similar phrase — various derash connections to revealed miracles exist?' },
        { clue: 'The small letters in the sons of Haman (tav=400, shin=300, zayin=7 = 707) combined with the large vav (=6, representing the 6th millennium) yield 5707, which in the Gregorian calendar corresponds to this specific historical event.', answer: 'What is the hanging of Nazi war criminals at Nuremberg on October 16, 1946 (Hoshana Rabbah 5707)?' },
        { clue: 'Rabbi Yonatan Eybeschutz noted that "Megillat Esther" can be read not just as "the Scroll of Esther" but also parsed as two words meaning this, which captures the holiday\'s theological essence.', answer: 'What is "revealing the hidden" (megalleh et ha-nistar — uncovering that which is concealed)?' },
        { clue: 'The Abudirham notes that the word "Esther" does not appear in the Torah, but the root s-t-r (concealment) appears in the verse "haster astir panai," and the subsequent words "v\'achol v\'hayah l\'echol" hint at Esther being "consumed" by this situation.', answer: 'What is the exile/galut (Esther being consumed by the nations/palace, representing Israel in exile)?' },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 10. MITZVOT OF THE DAY
  // ──────────────────────────────────────────────────────────────────────────
  {
    name: 'Mitzvot of the Day',
    questions: {
      200: [
        { clue: 'These are the four main mitzvot of Purim: reading the Megillah, mishloach manot, matanot la\'evyonim, and this festive meal.', answer: 'What is the seudah (Purim feast)?' },
        { clue: 'Before the Megillah reading, this many brachot (blessings) are recited.', answer: 'What is three (at night) and two or three (by day, depending on custom)?' },
        { clue: 'The mitzvah of matanot la\'evyonim requires giving gifts to at least this many poor people.', answer: 'What is two?' },
        { clue: 'Al HaNissim is added to the Amidah and this other prayer/blessing on Purim.', answer: 'What is Birkat Hamazon (Grace After Meals)?' },
        { clue: 'We do NOT say this prayer of praise on Purim, unlike on Chanukah, because the miracle didn\'t include redemption from a foreign land.', answer: 'What is Hallel?' },
      ],
      400: [
        { clue: 'The Talmud gives this reason for not reciting Hallel on Purim: "The reading of the Megillah is its Hallel."', answer: 'What is that the Megillah itself serves as praise (kriyata zo hillula)?' },
        { clue: 'According to the Rambam, if one can only afford either mishloach manot or matanot la\'evyonim, this one takes priority.', answer: 'What is matanot la\'evyonim (gifts to the poor)?' },
        { clue: 'On Purim morning, this Torah portion about the battle with Amalek is read from a Torah scroll.', answer: 'What is the passage from Exodus 17:8-16 (Vayavo Amalek)?' },
        { clue: 'The obligation to hear the Megillah applies to men, women, and according to some opinions, also children who have reached this age of education.', answer: 'What is chinuch age (old enough to understand the story, typically around 5-6)?' },
        { clue: 'On Purim, one is still obligated to perform this thrice-daily practice, with the addition of Al HaNissim.', answer: 'What is davening (praying the Amidah/Shemoneh Esrei)?' },
      ],
      600: [
        { clue: 'A second reason the Talmud offers for not reciting Hallel on Purim is this: after the miracle, the Jews were still under this political situation.', answer: 'What is being subjects of Achashverosh (avdei Achashverosh anan — we are still servants of Achashverosh)?' },
        { clue: 'According to halacha, the two food items in mishloach manot should ideally be of these two different categories.', answer: 'What are two different types of food (or a food and a drink, two different brachot, etc.)?' },
        { clue: 'Women are obligated in all Purim mitzvot because, as the Talmud says, they were also included in this.', answer: 'What is "af hen hayu b\'oto ha-nes" (they too were part of the miracle)?' },
        { clue: 'The machatzit hashekel (half-shekel) given before Purim involves giving three of these coins, one for each time the Torah uses the word "terumah" in the shekel passage.', answer: 'What are three half-denomination coins (e.g., three half-dollars)?' },
        { clue: 'While work is technically permitted on Purim, the Talmud warns that one who works on Purim will see no blessing from this.', answer: 'What is "eino ro\'eh siman bracha" (will never see a sign of blessing from that work)?' },
      ],
      800: [
        { clue: 'The Shulchan Aruch rules that the Purim seudah must begin before this time of day to fulfill the obligation properly.', answer: 'What is before sunset (the meal should be primarily during the daytime)?' },
        { clue: 'According to the Rambam, there is no greater and more glorious joy than this Purim mitzvah, which he praises above the seudah and mishloach manot.', answer: 'What is gladdening the hearts of the poor, orphans, widows, and converts (matanot la\'evyonim done with genuine love)?' },
        { clue: 'The Megillah must be read from a kosher scroll; if even this many letters are missing or incorrect, the reading is invalid according to some authorities.', answer: 'What is even one letter (it must be complete, like a Torah scroll in this regard)?' },
        { clue: 'One must hear every single word of the Megillah reading; if one misses even one word, this is the consequence according to strict halachic opinion.', answer: 'What is not having fulfilled the obligation (and one must make up the missed words)?' },
        { clue: 'The Rema records the custom of banging/making noise specifically when hearing this phrase during the Megillah reading, not only at Haman\'s name.', answer: 'What is at any mention of Haman\'s name (some also at "Zeresh" or "the enemy of the Jews")?' },
      ],
      1000: [
        { clue: 'The Brisker Rav distinguishes between two types of Purim joy: the simcha of the seudah (which is a specific mitzvah) and this broader obligation that applies all day.', answer: 'What is the general obligation of "layehudim hayeta orah v\'simcha" — a pervading state of joy and celebration beyond just the meal?' },
        { clue: 'Tosafot in Megillah 4a raises the question of why we read the Megillah at night when the miracle occurred during the day, and answers with this principle.', answer: 'What is pirsumei nissa (publicizing the miracle — reading at night adds additional publicity)?' },
        { clue: 'The Magen Avraham discusses whether one can fulfill mishloach manot by sending food through this method, and various poskim debate whether it counts.', answer: 'What is sending through a non-Jewish messenger (or anonymously — the debate is whether the sender must be identifiable)?' },
        { clue: 'The Terumas HaDeshen rules that matanot la\'evyonim money may not be redirected to other charitable causes because of this halachic principle about tzedakah designated for Purim poor.', answer: 'What is "ein meshannin" — designated Purim charity for the poor cannot be changed to another purpose?' },
        { clue: 'The Rambam famously rules that anyone who avoids drinking and claims to be acting l\'shem shamayim is actually committing this error, unless they have a health reason.', answer: 'What is missing the point of Purim\'s joy — the Rambam (per some readings) sees the drinking obligation as integral, though the Rema offers the sleeping alternative?' },
      ],
    },
  },

];

// ─── Build a randomized game board ──────────────────────────────────────────

function buildRandomBoard() {
  // Pick 6 random categories (from the pool of all available)
  const shuffled = [...purimCategories].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 6);

  const categoryNames = selected.map(c => c.name);
  const values = [200, 400, 600, 800, 1000];
  const board = {};

  selected.forEach((cat, ci) => {
    values.forEach((val, qi) => {
      const pool = cat.questions[val];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      board[`${ci}-${qi}`] = {
        value: val,
        clue: pick.clue,
        answer: pick.answer,
        revealed: false,
        answered: false,
        categoryIndex: ci,
        questionIndex: qi,
      };
    });
  });

  return { categoryNames, board };
}

module.exports = { buildRandomBoard };
