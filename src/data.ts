export interface HistoryEvent {
  id: string;
  when: string;
  title: string;
  place: string;
  lon: number;
  lat: number;
  /** other present-day countries this event belongs to, besides the one its pin is in */
  also?: string[];
  /** picture at the head of the card, a file in public/heroes */
  hero?: { file: string; alt: string; credit: string };
  /** words from the time, shown under the picture; `voice` is a reading of them, a file in public/narration */
  quote?: { text: string; by: string; voice?: string };
  text: string[];
}

export interface Age {
  id: string;
  name: string;
  span: string;
  summary: string;
  events: HistoryEvent[];
}

export const ages: Age[] = [
  {
    id: 'first-cities',
    name: 'First cities',
    span: '3500 – 1200 BCE',
    summary:
      'Along great rivers and coasts, farming villages grow into cities. With them come writing, law, monuments and kings, invented independently on several continents.',
    events: [
      {
        id: 'botai',
        hero: {
          file: 'botai.webp',
          alt: 'Stocky dun wild horses graze on open steppe grassland.',
          credit:
            'Przewalski’s horses, wild cousins of the Botai horses, in Mongolia, 2025. CC0.',
        },
        quote: {
          text: 'He paws in the valley, and rejoices in his strength. He mocks at fear, and is not affrighted; neither turns he back from the sword.',
          by: 'The Book of Job, on the horse, some three thousand years later',
          voice: 'botai.mp3',
        },
        when: 'c. 3500 BCE',
        title: 'The horse is tamed',
        place: 'Botai, Kazakhstan',
        lon: 68.4,
        lat: 53.3,
        text: [
          'On the grasslands of northern Kazakhstan a people who live almost entirely on horses keep them penned beside their pit-houses. The animals’ teeth show the wear of a bit, and the pots hold traces of mare’s milk.',
          'Riding makes it possible to herd large flocks over great distances, and a way of life on the move spreads across the steppe from Hungary to Mongolia. A thousand years later the peoples of the steppe add the spoked wheel and the chariot. Until the railway, nothing on land goes faster than a horse.',
        ],
      },
      {
        id: 'uruk',
        hero: {
          file: 'uruk.webp',
          alt: 'Three small clay tablets pressed with round tally marks and early picture signs.',
          credit:
            'Numerical and proto-cuneiform tablets from Mesopotamia, Oriental Institute, Chicago. Photo: Daderot, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Go up on the wall of Uruk and walk around. Examine its foundation, inspect its brickwork thoroughly. Is not its brickwork of kiln-fired brick?',
          by: 'Epic of Gilgamesh, tablet I',
          voice: 'uruk.mp3',
        },
        when: 'c. 3200 BCE',
        title: 'Writing begins at Uruk',
        place: 'Uruk, Mesopotamia (Iraq)',
        lon: 45.64,
        lat: 31.32,
        text: [
          'Temple accountants in Uruk, perhaps the largest city on Earth at the time, press marks into clay tablets to track grain, sheep and beer. Over a few centuries those tallies become cuneiform, a script able to record language itself.',
          'Writing lets a state remember more than any person can. Contracts, laws, letters and eventually literature, including the Epic of Gilgamesh about a king of this very city, all follow from it.',
        ],
      },
      {
        id: 'narmer',
        hero: {
          file: 'narmer.webp',
          alt: 'Both faces of a shield-shaped slate palette, carved with a king smiting an enemy and long-necked beasts.',
          credit:
            'The Narmer Palette, Egyptian Museum, Cairo. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The priests told me that Min was the first king of Egypt, and that he first separated Memphis from the Nile by a dam.',
          by: 'Herodotus, Histories, 2,600 years later',
          voice: 'narmer.mp3',
        },
        when: 'c. 3100 BCE',
        title: 'Egypt becomes one kingdom',
        place: 'Hierakonpolis, Egypt',
        lon: 32.78,
        lat: 25.1,
        text: [
          'A king from the south, whose name is written with a catfish and a chisel, is shown on a slab of dark stone wearing the white crown of the valley on one side and the red crown of the delta on the other. Before him lie rows of the beheaded.',
          'The Nile valley, a thousand kilometres of farmland a few kilometres wide, is now one state under one ruler who is also a god. It stays one, with interruptions, for three thousand years.',
        ],
      },
      {
        id: 'susa',
        hero: {
          file: 'susa.webp',
          alt: 'A frieze of glazed bricks in blue, green and gold, showing a file of Persian archers with spears.',
          credit:
            'The frieze of archers from Darius’s palace at Susa, Louvre. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The cedar timber was brought from a mountain named Lebanon. The gold was brought from Sardis and from Bactria. The stone-cutters who wrought the stone were Ionians and Sardians.',
          by: 'Darius I, on rebuilding Susa, 2,600 years later',
          voice: 'susa.mp3',
        },
        when: 'c. 3100 BCE',
        title: 'Susa keeps its own accounts',
        place: 'Susa, Khuzestan, Iran',
        lon: 48.25,
        lat: 32.19,
        text: [
          'Where the Mesopotamian plain meets the Iranian highlands, the town of Susa trades grain and cloth for the metal, timber and stone of the plateau. Its clerks begin to keep accounts on clay in a script of their own, unlike that of Uruk, which spreads to trading posts a thousand kilometres east.',
          'The script dies out and has never been fully read, but the city lasts. Susa is a capital of Elam for two thousand years, and then of the Persian kings, who rebuild it with materials from their whole empire.',
        ],
      },
      {
        id: 'liangzhu',
        hero: {
          file: 'liangzhu.webp',
          alt: 'A squat tube of pale green jade, square outside and round within, carved at each corner with a staring mask.',
          credit:
            'Jade cong of the Liangzhu culture. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'With a blue-green disc he pays homage to Heaven; with a yellow tube he pays homage to Earth.',
          by: 'Rites of Zhou, written some 2,500 years later',
          voice: 'liangzhu.mp3',
        },
        when: 'c. 3000 BCE',
        title: 'Jade and dams at Liangzhu',
        place: 'Liangzhu, Yangtze delta, China',
        lon: 120.03,
        lat: 30.38,
        text: [
          'In the wet lowlands south of the Yangtze, a walled city of some three square kilometres stands among rice fields. North of it, earthen dams built from bundles of grass and mud hold back the hill streams, among the oldest large waterworks known anywhere.',
          'Its rulers are buried with hundreds of jades: flat discs, square tubes and axes cut with the same staring mask. The city has no writing we can read, but the discs and tubes are still being made, and explained, by Chinese ritual specialists two thousand years later.',
        ],
      },
      {
        id: 'sannai-maruyama',
        hero: {
          file: 'sannai-maruyama.webp',
          alt: 'Excavated post-holes of a great house in the grass, with reconstructed thatched dwellings behind.',
          credit:
            'The Sannai-Maruyama site, Aomori. Photo: Abasaa, public domain.',
        },
        quote: {
          text: 'When chaos had begun to condense, but force and form were not yet manifest, and there was nought named, nought done, who could know its shape?',
          by: 'Kojiki, the oldest chronicle of Japan, written 3,700 years later',
          voice: 'sannai-maruyama.mp3',
        },
        when: 'c. 3000 BCE',
        title: 'A village of hunters and potters',
        place: 'Sannai-Maruyama, Aomori, Japan',
        lon: 140.7,
        lat: 40.81,
        text: [
          'At the northern tip of Honshu several hundred people live in one place for some fifteen hundred years without farming. They gather chestnuts from groves they tend, fish the bay, and store food in raised sheds. Six chestnut trunks a metre thick once carried a tower.',
          'Their ancestors were making pottery, among the oldest in the world, thousands of years before. Its cord-pressed patterns give the long age its name, Jomon. Rice, metal and kings come to the islands only around 900 BCE, from the mainland.',
        ],
      },
      {
        id: 'saqqara',
        hero: {
          file: 'saqqara.webp',
          alt: 'The six-stepped pyramid of Djoser rises behind the stone shrines of its courtyard.',
          credit:
            'The Step Pyramid at Saqqara. Museo Egizio, Turin, photographic archive, CC0.',
        },
        quote: {
          text: 'I have heard the words of Imhotep and Hordedef, whose sayings are so much quoted. What are their places now? Their walls are fallen, as if they had never been.',
          by: 'A harper’s song, from a tomb of some six centuries later',
          voice: 'saqqara.mp3',
        },
        when: 'c. 2650 BCE',
        title: 'A pyramid of stone steps',
        place: 'Saqqara, Egypt',
        lon: 31.216,
        lat: 29.871,
        text: [
          'Kings of Egypt have been buried under flat-topped blocks of mud brick. For King Djoser, his minister Imhotep builds in cut stone instead, and stacks six such blocks one upon another, sixty metres high, inside a walled court of stone copies of reed and timber halls.',
          'It is the first large building of dressed stone anywhere. Within a century the steps are being filled in to make smooth pyramids, and Imhotep is on his way to being worshipped as a god of learning and healing.',
        ],
      },
      {
        id: 'caral',
        hero: {
          file: 'caral.webp',
          alt: 'A sunken circular plaza of dry stone in a brown desert valley, with visitors walking its rim.',
          credit:
            'The sunken plaza at Caral today. Photo: Daniel Barker, US Navy, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'They are memorials or registers made of cords, in which different knots and different colours signify different things.',
          by: 'José de Acosta on the knotted cords of Peru, 1590; the oldest known was found at Caral',
          voice: 'caral.mp3',
        },
        when: 'c. 2600 BCE',
        title: 'Caral rises in the Supe valley',
        place: 'Caral, Peru',
        lon: -77.52,
        lat: -10.89,
        text: [
          'On the desert coast of Peru, people build stepped platform mounds and sunken circular plazas at Caral, among the oldest monumental centres in the Americas.',
          'Caral had no pottery and no known writing, and its economy rested on cotton, fishing nets and trade between coast and valley. It shows that city life was invented more than once, with no contact between the hemispheres.',
        ],
      },
      {
        id: 'giza',
        hero: {
          file: 'giza.webp',
          alt: 'The three pyramids of Giza on bare desert, with a man and a camel small in the foreground.',
          credit:
            'Pyramids of El-Geezeh from the south-west, about 1857. Photo: Francis Frith, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A hundred thousand men laboured constantly, and were relieved every three months by a fresh lot. The pyramid itself was twenty years in building.',
          by: 'Herodotus, Histories, two thousand years later',
          voice: 'giza.mp3',
        },
        when: 'c. 2560 BCE',
        title: 'The Great Pyramid is completed',
        place: 'Giza, Egypt',
        lon: 31.13,
        lat: 29.98,
        text: [
          'The tomb of the pharaoh Khufu rises about 146 metres above the Nile plain, built from roughly 2.3 million stone blocks. It remained the tallest structure made by people for nearly four thousand years.',
          'The builders were not slaves but organised crews of paid and fed labourers, housed in a nearby town. The pyramid is as much a feat of administration as of engineering.',
        ],
      },
      {
        id: 'mohenjo-daro',
        hero: {
          file: 'mohenjo-daro.webp',
          alt: 'A slender bronze figure of a young woman, one hand on her hip, her arm covered in bangles.',
          credit:
            'The bronze “dancing girl” from Mohenjo-daro, National Museum, New Delhi. Photo: Gary Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'The ships from Meluhha, the ships from Magan, the ships from Dilmun he made tie up alongside the quay of Agade.',
          by: 'Inscription of Sargon of Akkad; Meluhha is probably the Indus country',
          voice: 'mohenjo-daro.mp3',
        },
        when: 'c. 2500 BCE',
        title: 'Mohenjo-daro at its height',
        place: 'Indus valley (Pakistan)',
        lon: 68.14,
        lat: 27.33,
        text: [
          'The cities of the Indus civilisation are laid out on grids, with baked-brick houses, covered drains and a large public bath. Standard weights and seals are used across a region larger than Egypt or Mesopotamia.',
          'Their script has never been deciphered, so we do not know what the people called themselves or how they were ruled. Notably, no palaces or grand royal tombs have been found.',
        ],
      },
      {
        id: 'stonehenge',
        hero: {
          file: 'stonehenge.webp',
          alt: 'The standing stones of Stonehenge under a stormy sky with a double rainbow.',
          credit:
            'Stonehenge, watercolour by John Constable, 1835. Public domain.',
        },
        quote: {
          text: 'Stones of wonderful size have been erected after the manner of doorways, and no one can conceive how such great stones have been so raised aloft, or why they were built there.',
          by: 'Henry of Huntingdon, about 1130',
          voice: 'stonehenge.mp3',
        },
        when: 'c. 2500 BCE',
        title: 'The great stones go up at Stonehenge',
        place: 'Salisbury Plain, England',
        lon: -1.826,
        lat: 51.179,
        text: [
          'Farmers who have no metal, no wheel and no writing drag eighty sandstone blocks of up to thirty tonnes across thirty kilometres of chalk downland, and smaller bluestones more than two hundred kilometres from the hills of Wales. They shape them with stone hammers and join the lintels with carpenters’ joints.',
          'The circle is lined up on midsummer sunrise and midwinter sunset. People travel from the far north of Britain, with their pigs, to feast near it at midwinter. What they believed is lost.',
        ],
      },
      {
        id: 'harkhuf',
        hero: {
          file: 'harkhuf.webp',
          alt: 'The rock-cut chamber of Harkhuf’s tomb at Aswan, its walls carved with his inscriptions.',
          credit:
            'The tomb of Harkhuf at Qubbet el-Hawa. Museo Egizio, Turin, photographic archive, CC0.',
        },
        quote: {
          text: 'Come north to the residence at once! Hurry, and bring with you this pygmy. My Majesty desires to see this pygmy more than the gifts of the mine-land and of Punt.',
          by: 'King Pepi II, letter to Harkhuf',
          voice: 'harkhuf.mp3',
        },
        when: 'c. 2270 BCE',
        title: 'Harkhuf returns from the south',
        place: 'Elephantine (Aswan), Egypt',
        lon: 32.89,
        lat: 24.1,
        text: [
          'Harkhuf, governor of Egypt’s southern frontier, leads four donkey caravans far up the Nile into Africa and returns with incense, ebony, leopard skins and ivory. From the last journey he also brings a dancing pygmy.',
          'The king, Pepi II, is a boy of about eight. His excited letter of reply so pleases Harkhuf that he has it carved, word for word, on the front of his tomb, where it can still be read: the oldest account of an expedition of discovery.',
        ],
      },
      {
        id: 'taosi',
        hero: {
          file: 'taosi.webp',
          alt: 'A museum model of the Taosi terrace: a curved row of earthen pillars on a platform, lit in warm light.',
          credit:
            'Model of the observatory terrace at Taosi. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'He commanded Xi and He, in reverent accord with august Heaven, to reckon and delineate the sun, moon and stars, and respectfully to give the seasons to the people.',
          by: 'Book of Documents, ‘Canon of Yao’',
          voice: 'taosi.mp3',
        },
        when: 'c. 2100 BCE',
        title: 'Watching the sunrise at Taosi',
        place: 'Taosi, Shanxi, China',
        lon: 111.5,
        lat: 35.88,
        text: [
          'On a terrace at the edge of a walled town in the Fen valley, a curved row of rammed-earth pillars leaves narrow slots facing the eastern hills. Seen from a marked spot, the sun rises in a different slot as the year turns, giving the dates of solstice and sowing.',
          'It is the oldest observatory yet found in East Asia. Later tradition places the sage king Yao in this same region and credits him with fixing the calendar, which is the first duty of every Chinese ruler after him.',
        ],
      },
      {
        id: 'ur',
        hero: {
          file: 'ur.webp',
          alt: 'A broad brick stairway climbs the restored face of the ziggurat of Ur.',
          credit:
            'The ziggurat of Ur, 2010. Photo: Samantha Ciaramitaro, US Army, public domain.',
        },
        quote: {
          text: 'O city, your name exists, but you have been destroyed. O city, your wall rises high, but your land has perished.',
          by: 'Lament for Ur',
          voice: 'ur.mp3',
        },
        when: 'c. 2100 BCE',
        title: 'The ziggurat of Ur',
        place: 'Ur, Sumer (Iraq)',
        lon: 46.103,
        lat: 30.963,
        text: [
          'Ur-Nammu, king of the Sumerian port of Ur, rules all Mesopotamia through governors and clerks who record every sheep and day’s wage on clay. He issues the oldest law code known, and builds for the moon god a stepped tower of baked brick, three terraces rising from a base sixty metres long.',
          'Queens of an earlier age lie nearby in tombs with gold, lapis and their attendants. A century after Ur-Nammu the city is sacked by raiders from Elam, and a poet laments it.',
        ],
      },
      {
        id: 'erlitou',
        hero: {
          file: 'erlitou.webp',
          alt: 'A slender bronze cup on three pointed legs, with a long spout, in a museum case.',
          credit:
            'Bronze jue wine cup, Erlitou culture. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Yu lived away from home for thirteen years, passing the gate of his own house without daring to enter.',
          by: 'Sima Qian, Records of the Grand Historian',
          voice: 'erlitou.mp3',
        },
        when: 'c. 1800 BCE',
        title: 'A bronze-age court at Erlitou',
        place: 'Erlitou, Luo valley, China',
        lon: 112.69,
        lat: 34.69,
        text: [
          'Near the Luo river a town grows up around walled palace compounds set on rammed-earth platforms, with roads wide enough for carts between them. Its workshops cast the first Chinese bronze vessels in piece moulds and inlay bronze plaques with turquoise.',
          'Many scholars link Erlitou with the Xia, the dynasty that tradition says was founded by Yu, tamer of the great flood. No writing from the site settles the matter, but the court ritual of bronze cups and cauldrons begins here and lasts two thousand years.',
        ],
      },
      {
        id: 'hammurabi',
        hero: {
          file: 'hammurabi.webp',
          alt: 'A tall stele of polished black stone, its surface covered in columns of cuneiform.',
          credit:
            'The stele of Hammurabi’s laws, Louvre. Photo: Rmashhadi, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'To cause justice to prevail in the land, to destroy the wicked and the evil, that the strong might not oppress the weak.',
          by: 'Hammurabi, prologue to the laws',
          voice: 'hammurabi.mp3',
        },
        when: 'c. 1754 BCE',
        title: 'Hammurabi sets his laws in stone',
        place: 'Babylon, Mesopotamia (Iraq)',
        lon: 44.42,
        lat: 32.54,
        text: [
          'King Hammurabi of Babylon has 282 legal rulings carved on a basalt pillar, covering trade, wages, property, marriage and injury. Penalties depend on the social rank of both parties.',
          'It is not the oldest law collection, but it is the best preserved. Its lasting idea is that justice should be written down and publicly displayed rather than left to the mood of the powerful.',
        ],
      },
      {
        id: 'knossos',
        hero: {
          file: 'knossos.webp',
          alt: 'A fresco of a charging bull with acrobats vaulting over its back, framed by coloured bands.',
          credit:
            'The bull-leaping fresco from Knossos, Heraklion Archaeological Museum. Photo: Jebulon, CC0.',
        },
        quote: {
          text: 'There is a land called Crete, in the midst of the wine-dark sea, a fair, rich land. Among its cities is the great city Knossos, where Minos reigned.',
          by: 'Homer, Odyssey, a thousand years later',
          voice: 'knossos.mp3',
        },
        when: 'c. 1700 BCE',
        title: 'The palace at Knossos',
        place: 'Knossos, Crete, Greece',
        lon: 25.163,
        lat: 35.298,
        text: [
          'On Crete a building of more than a thousand rooms rises round a paved court: storerooms of oil jars taller than a man, workshops, shrines, stairways lit by light wells, drains and running water. Its walls are painted with dolphins, lilies and young people vaulting over bulls. It has no fortifications.',
          'The Cretans keep accounts in a script still unread and trade by sea with Egypt and the Levant. Around 1450 BCE Greek-speakers from the mainland take over. The maze of ruins may lie behind the later legend of the labyrinth.',
        ],
      },
      {
        id: 'rigveda',
        hero: {
          file: 'rigveda.webp',
          alt: 'A page of Sanskrit verses in black Devanagari script, with red margin lines.',
          credit:
            'A Rigveda manuscript of the early nineteenth century. The hymns were passed on by mouth for millennia before any were written down. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Who really knows? Who will here proclaim it? Whence was it produced? Whence is this creation? The gods came afterwards.',
          by: 'Rigveda, the hymn of creation',
          voice: 'rigveda.mp3',
        },
        when: 'c. 1500 BCE',
        title: 'The hymns of the Rigveda',
        place: 'Punjab plains, India',
        lon: 76.8,
        lat: 29.97,
        text: [
          'Herding peoples who call themselves Arya move through the Punjab with cattle, horses and chariots. Their priests compose hymns to fire, dawn, storm and the pressed drink soma: more than a thousand of them, gathered into ten books.',
          'Nothing is written down. The hymns are learnt syllable by syllable and handed from teacher to pupil with such care that they are recited today almost exactly as they were composed. They are the oldest layer of Hindu scripture, and the oldest long text in any Indian language.',
        ],
      },
      {
        id: 'hatshepsut',
        hero: {
          file: 'hatshepsut.webp',
          alt: 'The colonnaded terraces of Hatshepsut’s temple set against towering cliffs.',
          credit:
            'The temple of Hatshepsut at Deir el-Bahari. Museo Egizio, Turin, photographic archive, CC0.',
        },
        quote: {
          text: 'Now my heart turns this way and that, as I think what the people will say, those who shall see my monuments in years to come.',
          by: 'Hatshepsut, inscription on her obelisk at Karnak',
          voice: 'hatshepsut.mp3',
        },
        when: 'c. 1470 BCE',
        title: 'Hatshepsut rules as king',
        place: 'Deir el-Bahri, Thebes, Egypt',
        lon: 32.607,
        lat: 25.738,
        text: [
          'Hatshepsut, widow of one king and regent for another, takes the full titles of pharaoh and is shown in statues with the royal beard. She rules for some twenty years of peace.',
          'She sends five ships down the Red Sea to the land of Punt for incense trees, and builds a temple of rising terraces against the cliffs opposite Thebes with the voyage carved on its walls. After her death her name is chiselled out of the monuments, but not thoroughly enough.',
        ],
      },
      {
        id: 'amarna',
        hero: {
          file: 'amarna.webp',
          alt: 'A limestone relief of Akhenaten and Nefertiti with their daughters, under the rays of the sun disc.',
          credit:
            'Akhenaten, Nefertiti and their children, Neues Museum, Berlin. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'How manifold it is, what you have made! They are hidden from the face of man. O sole god, like whom there is no other!',
          by: 'The Great Hymn to the Aten',
          voice: 'amarna.mp3',
        },
        when: 'c. 1346 BCE',
        title: 'Akhenaten builds a city for one god',
        place: 'Amarna, Egypt',
        lon: 30.9,
        lat: 27.65,
        text: [
          'The pharaoh Amenhotep IV changes his name to Akhenaten, closes the temples of the old gods and moves his court to a new city on empty ground. There he worships only the Aten, the disc of the sun, in temples open to the sky.',
          'Artists show him and Queen Nefertiti with long faces and soft bodies, playing with their daughters. Within a few years of his death the city is abandoned and his name erased. His son, born Tutankhaten, restores the old gods.',
        ],
      },
      {
        id: 'abu-simbel',
        hero: {
          file: 'abu-simbel.webp',
          alt: 'Giant statues of Ramesses line a dim pillared hall cut deep into the rock.',
          credit:
            'The hypostyle hall of the great temple at Abu Simbel, by David Roberts, 1849. Public domain.',
        },
        quote: {
          text: 'A temple of great and mighty monuments, for the Great Royal Wife Nefertari, for whose sake the very sun does shine.',
          by: 'Ramesses II, dedication of the smaller temple',
          voice: 'abu-simbel.mp3',
        },
        when: 'c. 1264 BCE',
        title: 'Ramesses II cuts temples at Abu Simbel',
        place: 'Abu Simbel, Nubia, Egypt',
        lon: 31.626,
        lat: 22.337,
        text: [
          'Ramesses II reigns for sixty-six years and builds more than any other pharaoh. Far up the Nile in conquered Nubia he has two temples cut into a sandstone cliff. Four seated figures of himself, each twenty metres high, guard the larger; the smaller is for his queen, Nefertari.',
          'Twice a year the rising sun shines down the axis to light the statues at the back. In the 1960s the temples are sawn into blocks and raised sixty-five metres to save them from the lake behind the Aswan dam.',
        ],
      },
      {
        id: 'hattusa',
        quote: {
          text: 'Behold, Hattusili, the great prince of Hatti, has made a treaty with Ramesses, the great ruler of Egypt, that good peace and brotherhood may be between us for ever.',
          by: 'The treaty of Kadesh',
          voice: 'hattusa.mp3',
        },
        when: 'c. 1259 BCE',
        title: 'The first peace treaty',
        place: 'Hattusa, Anatolia (Turkey)',
        lon: 34.615,
        lat: 40.02,
        text: [
          'From a walled capital on the Anatolian plateau the Hittites rule from the Aegean to Syria, with iron tools, light chariots and an archive of thousands of clay tablets. Fifteen years after fighting Ramesses II to a standstill at Kadesh, their king Hattusili makes peace with him.',
          'Each promises not to attack the other, to send help against enemies, and to return fugitives unharmed. Copies survive from both capitals, the oldest treaty between great powers whose text we have. Within eighty years Hattusa is burnt and abandoned.',
        ],
      },
      {
        id: 'anyang',
        hero: {
          file: 'anyang.webp',
          alt: 'Inscribed ox shoulder blades from Anyang, columns of small characters cut into pale bone.',
          credit:
            'Oracle bones from Yinxu, Anyang. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Crack-making on the day jiashen, Que divined: Lady Hao’s childbearing will be good.',
          by: 'Oracle bone inscription, reign of King Wu Ding',
          voice: 'anyang.mp3',
        },
        when: 'c. 1250 BCE',
        title: 'Oracle bones at Anyang',
        place: 'Yin (Anyang), China',
        lon: 114.32,
        lat: 36.12,
        text: [
          'Diviners of the Shang kings carve questions on ox shoulder blades and turtle shells, apply heat, and read the cracks: will the harvest be good, will the queen bear a son, should the army march?',
          'These inscriptions are the earliest substantial body of Chinese writing. Many of the characters are direct ancestors of those still written today.',
        ],
      },
      {
        id: 'sanxingdui',
        hero: {
          file: 'sanxingdui.webp',
          alt: 'A flat bronze mask with huge round eyes, a wide grin, and scrolls curling up from its brow like horns.',
          credit:
            'Bronze mask from Sanxingdui. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'There was a lord of Shu named Cancong, whose eyes stood out from his face. He was the first to call himself king.',
          by: 'Chang Qu, Chronicles of Huayang',
          voice: 'sanxingdui.mp3',
        },
        when: 'c. 1200 BCE',
        title: 'The bronze masks of Sanxingdui',
        place: 'Sanxingdui, Sichuan, China',
        lon: 104.2,
        lat: 30.99,
        text: [
          'On the Chengdu plain, far from the Shang heartland, people break and burn their temple treasures and bury them in pits: elephant tusks, gold foil, a bronze tree nearly four metres tall, a standing figure of 2.6 metres, and dozens of masks with jutting eyes and great ears.',
          'Nothing like them is known elsewhere, and no text explains them. They show that bronze-age China was not one civilisation spreading from one centre, but several, each with its own gods.',
        ],
      },
      {
        id: 'san-lorenzo',
        hero: {
          file: 'san-lorenzo.webp',
          alt: 'A colossal basalt head with a close-fitting helmet, broad nose and full lips, seen face on.',
          credit:
            'Olmec colossal head from San Lorenzo, Museo de Antropología de Xalapa. Photo: Gary Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'In very truth they were rich. Their home, their land, was a land of riches, a land of flowers, a land of abundance.',
          by: 'Florentine Codex, on the people of the rubber country, written 2,700 years later',
          voice: 'san-lorenzo.mp3',
        },
        when: 'c. 1200 BCE',
        title: 'The Olmec build San Lorenzo',
        place: 'Gulf coast, Mexico',
        lon: -94.76,
        lat: 17.75,
        text: [
          'In the tropical lowlands of the Gulf of Mexico, the Olmec raise a great earthen plateau and carve colossal basalt heads, portraits of rulers weighing many tonnes, from stone dragged some 60 kilometres.',
          'Olmec art, ritual ball courts and symbols were shared and reworked by later Mesoamerican peoples, including the Maya.',
        ],
      },
      {
        id: 'troy',
        hero: {
          file: 'troy.webp',
          alt: 'A city burns at night as crowds flee through its gates.',
          credit:
            'The burning of Troy, attributed to Gillis Mostaert, 1580s. Public domain.',
        },
        quote: {
          text: 'The day shall come when sacred Troy shall perish, and Priam, and the people of Priam of the good ashen spear.',
          by: 'Hector, in Homer’s Iliad',
          voice: 'troy.mp3',
        },
        when: 'c. 1180 BCE',
        title: 'Troy burns',
        place: 'Troy (Hisarlik), Turkey',
        lon: 26.239,
        lat: 39.957,
        text: [
          'A fortified town commanding the entrance to the Dardanelles is destroyed by fire, with arrowheads and unburied bodies in its streets. In these same decades the Hittite empire, the palaces of Greece and the cities of the Syrian coast all fall, and Egypt barely survives. Writing vanishes from Greece for four centuries.',
          'Greek singers keep a memory of a great war at Troy. Around 750 BCE it becomes the Iliad. In the 1870s Heinrich Schliemann, trusting Homer, digs into the mound and finds nine cities, one above another.',
        ],
      },
      {
        id: 'deir-el-medina',
        hero: {
          file: 'deir-el-medina.webp',
          alt: 'The bare desert hillside above the workmen’s village, during the excavations.',
          credit:
            'Excavations at Deir el-Medina, 1905–09. Museo Egizio, Turin, photographic archive, CC0.',
        },
        quote: {
          text: 'We have come here because of hunger and thirst. There is no clothing, no ointment, no fish, no vegetables. Send to Pharaoh, our good lord, about it.',
          by: 'The workmen, as the scribe Amennakht recorded them',
          voice: 'deir-el-medina.mp3',
        },
        when: 'c. 1157 BCE',
        title: 'The tomb-builders stop work',
        place: 'Deir el-Medina, Thebes, Egypt',
        lon: 32.601,
        lat: 25.728,
        text: [
          'The craftsmen who cut and paint the royal tombs live in a walled village in the desert and are paid in grain. Under Ramesses III the rations come late, and then not at all. The men put down their tools, walk past the guards and sit down behind a temple.',
          'A scribe records it day by day. They are paid, the pay stops, and they walk out again. It is the first strike of which any account survives, in a kingdom whose long prosperity is running out.',
        ],
      },
      {
        id: 'byblos',
        hero: {
          file: 'byblos.webp',
          alt: 'A long stone coffin with a heavy lid, its side carved with a procession, as found in its tomb shaft.',
          credit:
            'The sarcophagus of Ahiram at its discovery in 1923. Photo: Raphaël Savignac, public domain.',
        },
        quote: {
          text: 'The Phoenicians who came with Cadmus brought into Greece, among many other kinds of learning, the alphabet, which had been unknown before this to the Greeks.',
          by: 'Herodotus, Histories',
          voice: 'byblos.mp3',
        },
        when: 'c. 1050 BCE',
        title: 'The Phoenician alphabet',
        place: 'Byblos, Lebanon',
        lon: 35.65,
        lat: 34.12,
        text: [
          'The port of Byblos has shipped cedar to Egypt for two thousand years and bought papyrus in return; the Greeks name the book, biblos, after it. On the stone coffin of its king Ahiram is carved a curse written with only twenty-two signs, one for each consonant.',
          'Cuneiform and hieroglyphs need hundreds of signs and years of schooling. This script can be learnt in days. Phoenician traders carry it west; the Greeks add vowels; Aramaic scribes carry it east. Almost every alphabet now in use descends from it.',
        ],
      },
    ],
  },
  {
    id: 'classical',
    name: 'Classical empires',
    span: '800 BCE – 500 CE',
    summary:
      'Large empires knit together tens of millions of people. Philosophies and religions that still shape daily life take form in Greece, India, China and the Near East.',
    events: [
      {
        id: 'muye',
        hero: {
          file: 'muye.webp',
          alt: 'A dark bronze food vessel on a square base, its sides cast with staring animal masks and its two handles shaped as beasts.',
          credit:
            'The Li gui, cast days after the battle and inscribed with its date. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'The field of Muye stretched wide, the sandalwood chariots gleamed, the teams of four bays pressed on.',
          by: 'Book of Songs, ‘Great Brightness’',
          voice: 'muye.mp3',
        },
        when: 'c. 1046 BCE',
        title: 'The Zhou claim Heaven’s mandate',
        place: 'Muye, Henan, China',
        lon: 113.93,
        lat: 35.3,
        text: [
          'King Wu of Zhou leads an alliance of western peoples against the last Shang king and breaks his army in a single morning at Muye. A bronze vessel cast a week later records the day.',
          'The victors explain their conquest with a new idea: Heaven gives the right to rule to the virtuous and takes it from the cruel. This Mandate of Heaven is used to justify, and to judge, every Chinese dynasty that follows.',
        ],
      },
      {
        id: 'chavin',
        hero: {
          file: 'chavin.webp',
          alt: 'Stone ruins and a bridge in a steep Andean valley, in an old photograph.',
          credit:
            'The old bridge at Chavín de Huántar, 1907. Photo: C. Reginald Enock, public domain.',
        },
        quote: {
          text: 'It was a huaca or sanctuary, one of the most famous of the heathen, like Rome or Jerusalem among us.',
          by: 'Antonio Vázquez de Espinosa, Spanish friar, 1616',
          voice: 'chavin.mp3',
        },
        when: 'c. 900 BCE',
        title: 'The temple at Chavín',
        place: 'Chavín de Huántar, Peru',
        lon: -77.177,
        lat: -9.593,
        text: [
          'High in the Andes, where two rivers meet on a route between coast and jungle, stands a temple of stone honeycombed with dark galleries and water channels that roar when flooded. At its heart is a granite blade four and a half metres tall, carved as a fanged god.',
          'Pilgrims come from hundreds of kilometres away, and leave with a shared style of jaguars, eagles and serpents that appears on cloth, gold and pottery across Peru: the first art common to the whole Andean world.',
        ],
      },
      {
        id: 'olympia',
        hero: {
          file: 'olympia.webp',
          alt: 'A black-figure vase painted with runners in full stride.',
          credit:
            'Runners on a Panathenaic prize amphora, about 530 BCE. British Museum, public domain.',
        },
        quote: {
          text: 'Water is best, and gold, like a blazing fire in the night, stands out supreme of all lordly wealth. But let us proclaim no contest greater than Olympia.',
          by: 'Pindar, First Olympian Ode',
          voice: 'olympia.mp3',
        },
        when: '776 BCE',
        title: 'The first Olympic games',
        place: 'Olympia, Greece',
        lon: 21.63,
        lat: 37.638,
        text: [
          'At a sanctuary of Zeus in the western Peloponnese, a cook named Koroibos wins a foot race of about 190 metres. Greeks later count their years from this festival, held every fourth summer for almost twelve centuries. Wrestling, boxing, chariot racing and the pentathlon are added.',
          'The Greeks live in hundreds of quarrelsome small cities, from the Black Sea to Spain, but a truce lets athletes travel to the games. Shared festivals, shared gods and the poems of Homer make them one people. Victors receive a wreath of wild olive.',
        ],
      },
      {
        id: 'rome-founding',
        hero: {
          file: 'rome-founding.webp',
          alt: 'A bronze she-wolf stands with ears pricked as two infant boys suckle beneath her.',
          credit:
            'The Capitoline Wolf, Capitoline Museums, Rome; the twins were added in the Renaissance. CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Go, and tell the Romans that by heaven’s will my Rome shall be capital of the world.',
          by: 'Romulus, in Livy’s History of Rome',
          voice: 'rome-founding.mp3',
        },
        when: '753 BCE',
        title: 'Rome is founded',
        place: 'Rome, Italy',
        lon: 12.487,
        lat: 41.889,
        text: [
          'Shepherds and farmers have huts on the hills beside a ford of the Tiber, where the salt road crosses. Romans later fix the birth of their city to a day, the twenty-first of April, and tell of twins suckled by a she-wolf, one of whom kills the other over the line of a wall.',
          'For two and a half centuries the town is ruled by kings, the last of them Etruscans. Then the leading families expel them and found a republic, with a horror of one-man rule that lasts five hundred years.',
        ],
      },
      {
        id: 'nineveh',
        hero: {
          file: 'nineveh.webp',
          alt: 'A broken clay tablet densely covered with cuneiform.',
          credit:
            'Tablet XI of the Epic of Gilgamesh, with the flood story, from Ashurbanipal’s library. British Museum, CC0.',
        },
        quote: {
          text: 'I wrote on tablets the wisdom of Nabu. I checked and collated them, and placed them within my palace for my royal contemplation and reading.',
          by: 'Ashurbanipal, note at the end of his tablets',
          voice: 'nineveh.mp3',
        },
        when: 'c. 650 BCE',
        title: 'Ashurbanipal’s library',
        place: 'Nineveh, Assyria (Iraq)',
        lon: 43.15,
        lat: 36.36,
        text: [
          'Assyria rules from Egypt to Iran by terror and deportation, and shows it in stone reliefs of sieges and lion hunts. Its last great king, Ashurbanipal, boasts that unlike his fathers he can read. He has scribes copy every text they can find in the temples of Babylonia: omens, medicine, mathematics, epics.',
          'In 612 BCE Nineveh is burnt by Babylonians and Medes. The fire bakes the tablets hard. Some thirty thousand pieces are dug up in the 1850s, among them the story of Gilgamesh and a flood.',
        ],
      },
      {
        id: 'sardis',
        hero: {
          file: 'sardis.webp',
          alt: 'A small lump of pale gold electrum, stamped on one face.',
          credit:
            'An electrum coin minted at Sardis, Lydia. Bibliothèque nationale de France, public domain.',
        },
        quote: {
          text: 'The Lydians were the first people we know of to strike and use coins of gold and silver, and the first to sell goods by retail.',
          by: 'Herodotus, Histories',
          voice: 'sardis.mp3',
        },
        when: 'c. 600 BCE',
        title: 'The first coins',
        place: 'Sardis, Lydia (Turkey)',
        lon: 28.04,
        lat: 38.488,
        text: [
          'The kings of Lydia, whose river carries gold dust down from the mountains, begin to stamp small lumps of metal with a lion’s head to guarantee their weight. Under Croesus, a byword for wealth, the mint issues separate coins of pure gold and pure silver.',
          'The Greek cities of the coast copy the idea within a generation, then Persia. Wealth can now be counted, carried, taxed and paid as wages. Coinage appears independently in China and India in the same centuries.',
        ],
      },
      {
        id: 'babylon-539',
        hero: {
          file: 'babylon-539.webp',
          alt: 'A barrel-shaped clay cylinder covered in rows of cuneiform, in a museum case.',
          credit:
            'The Cyrus Cylinder, British Museum. Photo: Daderot, CC0.',
        },
        quote: {
          text: 'I returned the images of the gods to their sanctuaries, and I gathered all their people and returned them to their settlements.',
          by: 'Cyrus, the Cyrus Cylinder',
          voice: 'babylon-539.mp3',
        },
        when: '539 BCE',
        title: 'Cyrus enters Babylon',
        place: 'Babylon, Mesopotamia (Iraq)',
        lon: 44.43,
        lat: 32.535,
        text: [
          'Babylon under Nebuchadnezzar is the largest city in the world, with double walls, a gate of blue glazed brick, and a temple tower ninety metres high. Among its many deported peoples are the Jews of Jerusalem, who in exile put their scriptures in order.',
          'Cyrus of Persia takes the city almost without a fight. A clay cylinder buried in its walls announces that he has restored the gods to their shrines and sent captive peoples home. Mesopotamia, after three thousand years, is never again the centre of an empire of its own.',
        ],
      },
      {
        id: 'pasargadae',
        hero: {
          file: 'pasargadae.webp',
          alt: 'A small gabled stone house on a stepped base, alone on a plain.',
          credit:
            'The tomb of Cyrus at Pasargadae, 1851. New York Public Library, public domain.',
        },
        quote: {
          text: 'O man, whoever you are and wherever you come from, for I know you will come, I am Cyrus, who won the Persians their empire. Do not grudge me this little earth that covers my body.',
          by: 'Epitaph on the tomb, as Plutarch gives it',
          voice: 'pasargadae.mp3',
        },
        when: 'c. 530 BCE',
        title: 'Cyrus is buried at Pasargadae',
        place: 'Pasargadae, Fars, Iran',
        lon: 53.167,
        lat: 30.194,
        text: [
          'In thirty years Cyrus, king of a small Persian people, has conquered the Medes, the Lydians of Anatolia and Babylon itself, and rules from the Aegean to Central Asia: the largest empire the world has yet seen. He dies fighting on its north-eastern frontier.',
          'He is remembered as a conqueror who let subject peoples keep their gods and customs, and sent the exiled Jews home from Babylon. His tomb, a small gabled house of stone on a stepped base, still stands on the plain where he built his palace and gardens.',
        ],
      },
      {
        id: 'sarnath',
        hero: {
          file: 'sarnath.webp',
          alt: 'A worn stone relief of the seated Buddha teaching, surrounded by listening monks.',
          credit:
            'The Buddha’s first sermon at Sarnath, a Gandharan relief. Photo: Gary Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'There is a middle way, avoiding both these extremes, which gives vision and knowledge, and leads to calm, to insight, to enlightenment.',
          by: 'The Buddha, the first sermon, as the Pali canon preserves it',
          voice: 'sarnath.mp3',
        },
        when: 'c. 528 BCE',
        title: 'The Buddha teaches at Sarnath',
        place: 'Sarnath, near Varanasi, India',
        lon: 83.02,
        lat: 25.38,
        text: [
          'Siddhartha Gautama, a nobleman’s son who has left his home to understand suffering, sits beneath a fig tree at Bodh Gaya until he believes he has. He walks to a deer park outside Varanasi and explains it to five former companions.',
          'What he teaches is a middle way between indulgence and self-torment, and a path by which anyone, of any birth, may be free of craving. His followers form an order of monks and nuns. Within a few centuries they carry the teaching across Asia.',
        ],
      },
      {
        id: 'behistun',
        hero: {
          file: 'behistun.webp',
          alt: 'A rock relief of Darius with a foot on a fallen rival, a line of roped captives before him, inscriptions all around.',
          credit:
            'The Behistun relief and inscription. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Says Darius the king: you who shall hereafter read this inscription, let what I have done be believed. Do not think it a lie.',
          by: 'Darius I, the Behistun inscription',
          voice: 'behistun.mp3',
        },
        when: 'c. 520 BCE',
        title: 'Darius writes on the cliff',
        place: 'Behistun (Bisotun), Iran',
        lon: 47.436,
        lat: 34.39,
        text: [
          'Darius, a distant cousin of Cyrus, seizes the Persian throne and spends a year putting down nine rival kings. He has the story carved a hundred metres up a cliff beside the road from Babylon to the plateau, with the rebels roped by the neck before him.',
          'The text is given in three languages, Old Persian, Elamite and Babylonian. In the 1830s a British officer, Henry Rawlinson, copies it while hanging from the rock face; it becomes the key to reading cuneiform, as the Rosetta Stone was to hieroglyphs.',
        ],
      },
      {
        id: 'persepolis',
        hero: {
          file: 'persepolis.webp',
          alt: 'Rows of carved figures in procession climb a stone stairway, bringing gifts to the king.',
          credit:
            'Reliefs on the Apadana stairway at Persepolis. Photo: Pentocelo, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'May Ahuramazda protect this country from a hostile army, from famine, from the Lie.',
          by: 'Darius I, inscription on the terrace wall at Persepolis',
          voice: 'persepolis.mp3',
        },
        also: ['Iraq', 'Turkey', 'Egypt'],
        when: 'c. 518 BCE',
        title: 'Darius founds Persepolis',
        place: 'Persepolis, Persia (Iran)',
        lon: 52.89,
        lat: 29.93,
        text: [
          'Darius I begins a ceremonial capital for the Achaemenid Persian empire, which stretches from the Aegean to the Indus. Reliefs on its stairways show delegations from more than twenty peoples bringing gifts.',
          'Persia ruled this diversity through provinces, royal roads, a postal relay and a general tolerance of local customs and religions. Later empires borrowed the model.',
        ],
      },
      {
        id: 'athens',
        hero: {
          file: 'athens.webp',
          alt: 'The marble porch of the Erechtheion on the Acropolis, glowing orange at dusk under a rising moon.',
          credit:
            'The Erechtheion on the Acropolis of Athens, built a century after Cleisthenes. Photo: Jebulon, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Our constitution is called a democracy because power is in the hands not of a minority but of the whole people.',
          by: 'Pericles, as Thucydides reports him, three generations later',
          voice: 'athens.mp3',
        },
        when: '508 BCE',
        title: 'Athens tries rule by the people',
        place: 'Athens, Greece',
        lon: 23.73,
        lat: 37.97,
        text: [
          'After the fall of a tyranny, the reforms of Cleisthenes give the assembly of citizens the final say and fill most offices by lot. Athenians call the system demokratia.',
          'Citizenship excluded women, slaves and foreigners, most of the population. Even so, the idea that ordinary citizens can govern themselves has been argued over ever since.',
        ],
      },
      {
        id: 'confucius',
        hero: {
          file: 'confucius.webp',
          alt: 'A painted portrait of Confucius as an old man with a long beard, in a dark robe with blue borders.',
          credit:
            'Portrait of Confucius kept at the Kong family mansion, Qufu. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'To learn, and at due times to practise what one has learned, is that not a pleasure? To have friends come from afar, is that not a joy?',
          by: 'Confucius, Analects',
          voice: 'confucius.mp3',
        },
        when: 'c. 500 BCE',
        title: 'Confucius teaches in Lu',
        place: 'Qufu, Shandong, China',
        lon: 116.99,
        lat: 35.6,
        text: [
          'Kong Qiu, a minor official of the small state of Lu, fails to find a ruler who will follow his advice, and turns to teaching. He takes pupils of any rank who are willing to learn, which is new.',
          'He teaches that good government begins with the character of those who govern, shaped by study, ritual and care for family. His pupils write down his sayings, and for two thousand years every educated person in East Asia learns them by heart.',
        ],
      },
      {
        id: 'sunzi',
        hero: {
          file: 'sunzi.webp',
          alt: 'Narrow strips of bamboo, each with a single column of brush-written characters, lying side by side.',
          credit:
            'Bamboo writing strips of the Warring States period. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'To win a hundred victories in a hundred battles is not the height of skill. To subdue the enemy without fighting is the height of skill.',
          by: 'Sunzi, The Art of War',
          voice: 'sunzi.mp3',
        },
        when: 'c. 500 BCE',
        title: 'Sunzi and the art of war',
        place: 'Wu (Suzhou), China',
        lon: 120.62,
        lat: 31.3,
        text: [
          'As the Zhou kings lose their grip, their vassals fight one another with ever larger armies of conscript foot soldiers. In the southern state of Wu, tradition says, a general named Sun Wu sets down thirteen short chapters on how such wars are won.',
          'The book treats war as a matter of calculation, deception and supply rather than courage, and holds that the best victory costs nothing. It is still read by soldiers, and by people who have never seen a battlefield.',
        ],
      },
      {
        id: 'thermopylae',
        hero: {
          file: 'thermopylae.webp',
          alt: 'Leonidas sits calm at the centre of his Spartans as they arm and embrace before the battle.',
          credit:
            'Leonidas at Thermopylae, by Jacques-Louis David, 1814. Louvre, public domain.',
        },
        quote: {
          text: 'Go tell the Spartans, stranger passing by, that here, obedient to their laws, we lie.',
          by: 'Simonides, epitaph for the three hundred',
          voice: 'thermopylae.mp3',
        },
        when: '480 BCE',
        title: 'Thermopylae and Salamis',
        place: 'Thermopylae, Greece',
        lon: 22.536,
        lat: 38.796,
        text: [
          'Xerxes of Persia leads the largest army yet seen into Greece. At a pass between cliffs and sea, a few thousand Greeks under the Spartan king Leonidas hold it for three days, until a path round the mountain is betrayed. Leonidas sends most away and dies with three hundred Spartans and their allies.',
          'Athens is burnt. But weeks later its fleet destroys the Persian navy in the narrows of Salamis, and Xerxes goes home. In the fifty years of confidence that follow, the Greek cities produce tragedy, history, philosophy and the Parthenon.',
        ],
      },
      {
        id: 'zeng-hou-yi',
        hero: {
          file: 'zeng-hou-yi.webp',
          alt: 'Rows of bronze bells hanging from a red and black lacquered frame, three tiers high, in a museum hall.',
          credit:
            'The bells of Marquis Yi of Zeng, Hubei Provincial Museum. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'In the king’s fifty-sixth year, returning from Xiyang, King Xiong Zhang of Chu made this temple vessel for Marquis Yi of Zeng. May he use it in offerings for ever.',
          by: 'Inscription on a bell from the tomb',
          voice: 'zeng-hou-yi.mp3',
        },
        when: '433 BCE',
        title: 'The bells of Marquis Yi',
        place: 'Suizhou, Hubei, China',
        lon: 113.37,
        lat: 31.72,
        text: [
          'The ruler of a small state on the Han river is buried with twenty-one young women, a lacquered coffin, and an orchestra. Its centrepiece is a set of sixty-five bronze bells on a frame three tiers high, weighing two and a half tonnes.',
          'Each bell sounds two notes, depending on where it is struck, and inscriptions name every pitch. Together they span five octaves, and when the tomb is opened in 1978 they can still be played.',
        ],
      },
      {
        id: 'parthenon',
        hero: {
          file: 'parthenon.webp',
          alt: 'The ruined Parthenon glows in evening light above a field of fallen marble.',
          credit:
            'The Parthenon, by Frederic Edwin Church, 1871. Public domain.',
        },
        quote: {
          text: 'Mighty indeed are the marks and monuments of our empire which we have left. Future ages will wonder at us, as the present age wonders at us now.',
          by: 'Pericles, as Thucydides reports him',
          voice: 'parthenon.mp3',
        },
        when: '432 BCE',
        title: 'The Parthenon is finished',
        place: 'The Acropolis, Athens, Greece',
        lon: 23.7265,
        lat: 37.9715,
        text: [
          'Athens leads a league of some two hundred Greek cities against Persia, and spends their contributions on itself. On the rock the Persians burnt, Pericles has a temple of white marble built for Athena, with a frieze a hundred and sixty metres long and a statue of gold and ivory twelve metres high.',
          'Its lines are subtly curved so as to look straight. The year after it is finished, war begins with Sparta; in twenty-seven years Athens loses its empire. The building serves as a church, a mosque and a powder magazine, and is blown up in 1687.',
        ],
      },
      {
        id: 'socrates',
        hero: {
          file: 'socrates.webp',
          alt: 'Socrates, on his bed in a prison cell, reaches for the cup of hemlock while lecturing his grieving friends.',
          credit:
            'The Death of Socrates, by Jacques-Louis David, 1787. Metropolitan Museum of Art, public domain.',
        },
        quote: {
          text: 'The hour of departure has arrived, and we go our ways: I to die, and you to live. Which is better, God only knows.',
          by: 'Socrates, in Plato’s Apology',
          voice: 'socrates.mp3',
        },
        when: '399 BCE',
        title: 'The death of Socrates',
        place: 'The Agora, Athens, Greece',
        lon: 23.722,
        lat: 37.976,
        text: [
          'A stonemason’s son of seventy, who has spent his life in the marketplace asking people what they mean by courage or justice and showing that they do not know, is tried by a jury of five hundred for impiety and corrupting the young. He is condemned by a narrow vote, refuses to escape, and drinks hemlock.',
          'He wrote nothing. His pupil Plato writes dialogues in which he speaks, and founds a school; Plato’s pupil Aristotle founds another, and tutors Alexander. Western philosophy starts from these three.',
        ],
      },
      {
        id: 'shang-yang',
        hero: {
          file: 'shang-yang.webp',
          alt: 'A shallow oblong bronze scoop with a handle, its side covered in fine incised characters.',
          credit:
            'The bronze standard measure issued under Shang Yang in 344 BCE. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'There is more than one way to govern the world, and no need to imitate antiquity in order to benefit the state.',
          by: 'The Book of Lord Shang',
          voice: 'shang-yang.mp3',
        },
        when: '356 BCE',
        title: 'Shang Yang remakes Qin',
        place: 'Yueyang, Qin (Shaanxi), China',
        lon: 109.23,
        lat: 34.7,
        text: [
          'A minister from the east persuades the duke of Qin, a rough state on the western edge of the Chinese world, to tear up custom. Noble rank now comes only from heads taken in battle, households are grouped to answer for each other’s crimes, and farmers are rewarded while merchants are held down.',
          'The laws apply to everyone, which makes enemies; when the duke dies, Shang Yang is torn apart by chariots. But his system stays, and within a hundred and forty years Qin has conquered all its rivals.',
        ],
      },
      {
        id: 'mencius',
        hero: {
          file: 'mencius.webp',
          alt: 'A painted half-length portrait of Mencius in a pale robe and black cap, with a thin beard.',
          credit:
            'Mencius, from an album of portraits of sages. Anonymous. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The people are the most important; the altars of soil and grain come next; the ruler is the least.',
          by: 'Mencius',
          voice: 'mencius.mp3',
        },
        when: 'c. 320 BCE',
        title: 'Mencius speaks to kings',
        place: 'Zou, Shandong, China',
        lon: 116.97,
        lat: 35.4,
        text: [
          'Meng Ke travels from court to court in an age of constant war, telling kings to their faces that a ruler exists for his people and not the other way about. Human nature, he argues, is good, as water runs downhill; anyone who sees a child about to fall into a well feels alarm.',
          'A king who ruins his people, he says, is no king but a mere fellow, and may be removed. The book of his conversations later joins the Analects as the core of Confucian schooling.',
        ],
      },
      {
        id: 'daodejing',
        hero: {
          file: 'daodejing.webp',
          alt: 'An old man with a white beard rides a dark ox past bamboo, painted in soft colours on silk.',
          credit:
            'Laozi Riding an Ox, by Chen Hongshou, seventeenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The Way that can be spoken of is not the constant Way; the name that can be named is not the constant name.',
          by: 'Daodejing',
          voice: 'daodejing.mp3',
        },
        when: 'c. 300 BCE',
        title: 'The Daodejing is written down',
        place: 'Hangu Pass, Henan, China',
        lon: 110.93,
        lat: 34.63,
        text: [
          'Legend says the archivist Laozi, weary of the world, rode west on an ox, and that the keeper of the Hangu Pass made him write down his teaching before he vanished. The oldest known copies, on bamboo strips, date from around 300 BCE.',
          'In five thousand characters the book praises water, emptiness and doing nothing that goes against the grain of things. It becomes the founding text of Daoism and one of the most translated books in the world.',
        ],
      },
      {
        id: 'zhuangzi',
        hero: {
          file: 'zhuangzi.webp',
          alt: 'A man sleeps propped against a rock under willow branches while two butterflies hover above him.',
          credit:
            'Zhuangzi Dreaming of a Butterfly, by Lu Zhi, sixteenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Once Zhuang Zhou dreamt he was a butterfly, flitting about, happy with himself. He did not know whether he was Zhou who had dreamt of being a butterfly, or a butterfly dreaming it was Zhou.',
          by: 'Zhuangzi',
          voice: 'zhuangzi.mp3',
        },
        when: 'c. 300 BCE',
        title: 'Zhuangzi dreams of a butterfly',
        place: 'Meng (Shangqiu), Henan, China',
        lon: 115.65,
        lat: 34.44,
        text: [
          'This is the age the Chinese call the Hundred Schools, when thinkers compete for the ear of rulers. Zhuang Zhou, a minor clerk in a lacquer garden, wants none of it; offered high office, he says he would rather be a live turtle dragging its tail in the mud.',
          'His book argues in jokes and tall tales that our certainties are small and the world is large. It gives Chinese literature its taste for freedom, and gives painters and poets a way to step outside public life.',
        ],
      },
      {
        id: 'alexandria',
        hero: {
          file: 'alexandria.webp',
          alt: 'Scholars in robes read scrolls in a lofty colonnaded hall lined with shelves.',
          credit:
            'The library of Alexandria as imagined by O. Von Corven, nineteenth century. Public domain.',
        },
        quote: {
          text: 'Demetrius of Phalerum was provided with large sums of money to collect, if possible, all the books in the world.',
          by: 'The Letter of Aristeas',
          voice: 'alexandria.mp3',
        },
        when: 'c. 283 BCE',
        title: 'The library at Alexandria',
        place: 'Alexandria, Egypt',
        lon: 29.9,
        lat: 31.2,
        text: [
          'Alexander’s general Ptolemy has made himself king of Egypt and rules from the new Greek city on the coast. He and his son found a temple of the Muses with salaried scholars, and a library meant to hold every book there is. Ships entering the harbour are searched for scrolls to copy.',
          'Here Euclid writes his geometry, Eratosthenes measures the circumference of the Earth to within a few per cent, and editors fix the text of Homer. The collection is lost by degrees, to fire, neglect and war.',
        ],
      },
      {
        id: 'qu-yuan',
        hero: {
          file: 'qu-yuan.webp',
          alt: 'A faded handscroll in ink line: robed spirits and attendants among pines and clouds.',
          credit:
            'The Nine Songs, illustrations to the poems of Qu Yuan. Anonymous handscroll. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The road ahead is long and far; I shall search high and low.',
          by: 'Qu Yuan, ‘Encountering Sorrow’',
          voice: 'qu-yuan.mp3',
        },
        when: 'c. 278 BCE',
        title: 'Qu Yuan walks into the river',
        place: 'Miluo river, Hunan, China',
        lon: 113.07,
        lat: 28.85,
        text: [
          'Qu Yuan, a minister of the southern kingdom of Chu, is slandered and sent away from court. In exile he writes long poems of flight through the heavens in search of a worthy lord; when Qin troops sack his capital, he drowns himself in the Miluo.',
          'He is the first Chinese poet known by name. People still race dragon boats and throw rice dumplings into the water on the fifth day of the fifth month, in memory, it is said, of the search for his body.',
        ],
      },
      {
        id: 'ashoka',
        hero: {
          file: 'ashoka.webp',
          alt: 'Four lions sitting back to back on a round abacus, carved from polished sandstone, in a museum hall.',
          credit:
            'The lion capital of Ashoka’s pillar at Sarnath, Sarnath Museum. Photo: Apurv013, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'On conquering Kalinga the Beloved of the Gods felt remorse, for when an independent country is conquered, the slaughter, death and deportation of the people is extremely grievous.',
          by: 'Ashoka, Thirteenth Rock Edict',
          voice: 'ashoka.mp3',
        },
        also: ['Pakistan', 'Afghanistan', 'Nepal'],
        when: 'c. 260 BCE',
        title: 'Ashoka renounces conquest',
        place: 'Pataliputra (Patna), India',
        lon: 85.14,
        lat: 25.61,
        text: [
          'The Maurya emperor Ashoka conquers Kalinga in a war that, by his own account, kills a hundred thousand people. Stricken with remorse, he turns to Buddhist teaching.',
          'He has edicts carved on rocks and pillars across the subcontinent urging non-violence, tolerance between sects and care for people and animals. His patronage helps Buddhism spread beyond India.',
        ],
      },
      {
        id: 'dujiangyan',
        hero: {
          file: 'dujiangyan.webp',
          alt: 'A plank suspension bridge with pavilions crosses a wide grey-green river towards wooded hills; people walk and cycle over it.',
          credit:
            'The Anlan bridge over the Min river at Dujiangyan, 1991. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Flood and drought follow the will of the people. They know no famine and the years no dearth, and the world calls it the Storehouse of Heaven.',
          by: 'Chang Qu, Chronicles of Huayang',
          voice: 'dujiangyan.mp3',
        },
        when: 'c. 256 BCE',
        title: 'Li Bing divides the Min river',
        place: 'Dujiangyan, Sichuan, China',
        lon: 103.61,
        lat: 31.0,
        text: [
          'Where the Min river leaves the mountains, the Qin governor Li Bing builds no dam. A long island of stone-filled bamboo baskets splits the current, and a channel cut through a hill leads part of it out across the Chengdu plain.',
          'The works tame the spring floods and water thousands of square kilometres of fields. Maintained every year since, they still do, and are the oldest irrigation system in the world working to its original design.',
        ],
      },
      {
        id: 'qin',
        hero: {
          file: 'qin.webp',
          alt: 'Life-size terracotta soldiers standing in close ranks, each face different.',
          credit:
            'Terracotta Army, Pit 1, near Xi’an. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Weights and measures were made uniform; carts ran on axles of one width; writing was set down in one script.',
          by: 'Sima Qian, Records of the Grand Historian',
          voice: 'qin.mp3',
        },
        when: '221 BCE',
        title: 'Qin unifies China',
        place: 'Xianyang, China',
        lon: 108.71,
        lat: 34.33,
        text: [
          'The king of Qin defeats the last rival state and takes the title Shi Huangdi, First Emperor. He standardises the script, weights, coinage and even the width of cart axles.',
          'His dynasty outlives him by only four years, but the idea of a single unified China endures. He is buried near an army of thousands of terracotta soldiers.',
        ],
      },
      {
        id: 'cannae',
        hero: {
          file: 'cannae.webp',
          alt: 'Roman soldiers gather round a dying consul on a battlefield strewn with the fallen.',
          credit:
            'The death of Paulus Aemilius at Cannae, by John Trumbull, 1773. Yale University Art Gallery, public domain.',
        },
        quote: {
          text: 'You know how to win a victory, Hannibal; you do not know how to use one.',
          by: 'Maharbal, his cavalry commander, in Livy’s account',
          voice: 'cannae.mp3',
        },
        when: '216 BCE',
        title: 'Hannibal destroys an army at Cannae',
        place: 'Cannae, Apulia, Italy',
        lon: 16.13,
        lat: 41.3,
        text: [
          'Hannibal of Carthage has marched from Spain across the Alps, with elephants, into Italy. On a plain in the south he lets the Roman centre push forward, then closes his cavalry and African infantry round it. Some fifty thousand Romans die in an afternoon.',
          'Generals study the battle ever after. But Rome refuses to make peace, raises new legions, and wears him down over thirteen years. Carthage is beaten in Africa, and Rome becomes master of the western Mediterranean.',
        ],
      },
      {
        id: 'great-wall',
        hero: {
          file: 'great-wall.webp',
          alt: 'A handscroll of snowy mountains in ink and pale colour, with camps and riders in the valleys.',
          credit:
            'Snow Scene of the Mountains Beyond the Great Wall, Qing dynasty painting. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'He built a Great Wall, following the lie of the land and using its narrow passes, from Lintao to Liaodong, more than ten thousand li.',
          by: 'Sima Qian, Records of the Grand Historian',
          voice: 'great-wall.mp3',
        },
        when: 'c. 214 BCE',
        title: 'The first Great Wall',
        place: 'Northern frontier, China',
        lon: 109.84,
        lat: 40.66,
        text: [
          'Having conquered the settled world, the First Emperor sends General Meng Tian north with 300,000 men to drive the Xiongnu horsemen from the bend of the Yellow River. Older walls of the fallen kingdoms are joined into one line of rammed earth and stone.',
          'Conscripts and convicts die building it in great numbers, and songs about them outlast the dynasty. Later rulers rebuild the wall many times; the brick one that visitors climb today is the work of the Ming, eighteen centuries on.',
        ],
      },
      {
        id: 'terracotta-army',
        hero: {
          file: 'terracotta-army.webp',
          alt: 'A group of life-size clay soldiers standing in rows, lit from one side, each with a different face.',
          credit:
            'Warriors of the terracotta army, Lintong. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Quicksilver was used to fashion the hundred rivers, the Yangtze and the Yellow River, and the great sea. Above were set the heavens, below the lie of the land.',
          by: 'Sima Qian, Records of the Grand Historian',
          voice: 'terracotta-army.mp3',
        },
        when: '210 BCE',
        title: 'An army of clay for the First Emperor',
        place: 'Mount Li, Shaanxi, China',
        lon: 109.28,
        lat: 34.38,
        text: [
          'The First Emperor dies on a tour of the east and is buried under a man-made hill that 700,000 labourers have worked on since he was a boy. In pits to the east stand some eight thousand life-size soldiers of fired clay, with chariots, horses and real bronze weapons.',
          'No two faces are quite the same. The pits are forgotten until farmers digging a well strike a clay head in 1974; the tomb chamber itself, with its rivers of mercury, has never been opened.',
        ],
      },
      {
        id: 'chen-sheng',
        hero: {
          file: 'chen-sheng.webp',
          alt: 'A clay horse and a clay soldier of the Qin, life-size, standing in a museum gallery.',
          credit:
            'Terracotta horse and soldier of the Qin dynasty. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Are kings and nobles, generals and ministers, born to their rank?',
          by: 'Chen Sheng, in Sima Qian’s Records of the Grand Historian',
          voice: 'chen-sheng.mp3',
        },
        when: '209 BCE',
        title: 'Chen Sheng raises a revolt',
        place: 'Daze village, Anhui, China',
        lon: 117.1,
        lat: 33.5,
        text: [
          'Nine hundred conscripts marching to a frontier post are stopped by rain. Under Qin law the penalty for arriving late is death, so two of them, Chen Sheng and Wu Guang, kill their officers and rise; having nothing to lose, the others follow.',
          'It is the first great peasant rising in Chinese history. Chen Sheng is dead within six months, but the revolt spreads, and three years later the dynasty that was meant to last ten thousand generations is gone.',
        ],
      },
      {
        id: 'han-founding',
        hero: {
          file: 'han-founding.webp',
          alt: 'A long painting on red-brown silk: a column of riders winds through mountains and pines towards a palace.',
          credit:
            'Liu Bang Enters Guanzhong, attributed to Zhao Boju, twelfth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A great wind rises, the clouds fly up. My might rules all within the seas, and I come home to my village. Where shall I find brave men to guard the four corners?',
          by: 'Liu Bang, ‘Song of the Great Wind’',
          voice: 'han-founding.mp3',
        },
        when: '202 BCE',
        title: 'A commoner founds the Han',
        place: 'Pei, Jiangsu, China',
        lon: 116.93,
        lat: 34.73,
        text: [
          'Liu Bang, a village constable from Pei who likes wine more than work, outlasts every other rebel leader and defeats the aristocrat Xiang Yu. He takes the throne as the first emperor of the Han.',
          'His dynasty keeps the Qin machinery of counties and officials but softens its laws, and lasts four centuries. Most Chinese today call themselves, their language and their script by its name.',
        ],
      },
      {
        id: 'rosetta',
        hero: {
          file: 'rosetta.webp',
          alt: 'A dark granite slab with three bands of writing: hieroglyphs, demotic and Greek.',
          credit:
            'The Rosetta Stone, British Museum, photographed in 1922. Public domain.',
        },
        quote: {
          text: 'This decree shall be inscribed on a stela of hard stone, in sacred, and native, and Greek characters.',
          by: 'The Rosetta Stone, last lines',
          voice: 'rosetta.mp3',
        },
        when: '196 BCE',
        title: 'A decree in three scripts',
        place: 'Rosetta (Rashid), Egypt',
        lon: 30.42,
        lat: 31.4,
        text: [
          'The priests of Egypt, meeting at Memphis, thank the thirteen-year-old king Ptolemy V for his tax concessions and order their decree set up in every temple: in hieroglyphs for the gods, in everyday Egyptian script, and in Greek for the government.',
          'One copy ends up built into a fort wall at Rosetta, where French soldiers find it in 1799. Because the Greek can be read, Jean-François Champollion uses it in 1822 to decipher the hieroglyphs, and three thousand years of Egyptian writing become legible again.',
        ],
      },
      {
        id: 'carthage',
        hero: {
          file: 'carthage.webp',
          alt: 'A golden sun sets over a harbour of classical buildings as crowds mourn on the steps.',
          credit:
            'The Decline of the Carthaginian Empire, by J. M. W. Turner, 1817. Public domain.',
        },
        quote: {
          text: 'Moreover, I consider that Carthage must be destroyed.',
          by: 'Cato the Elder, at the end of every speech in the Senate',
          voice: 'carthage.mp3',
        },
        when: '146 BCE',
        title: 'Carthage is destroyed',
        place: 'Carthage, Tunisia',
        lon: 10.323,
        lat: 36.853,
        text: [
          'Carthage, founded by Phoenicians from Tyre, has been the great trading city of the western Mediterranean for six centuries, and twice Rome’s enemy. Disarmed and no longer a threat, it is nonetheless besieged for three years. The last defenders burn themselves in a temple; fifty thousand survivors are sold.',
          'The city is levelled and its territory becomes the Roman province of Africa. In the same year Rome destroys Corinth in Greece. A republic of farmers has become master of the Mediterranean, and the wealth that pours in will break it.',
        ],
      },
      {
        id: 'zhang-qian',
        hero: {
          file: 'zhang-qian.webp',
          alt: 'A cave mural in earth colours: an emperor on horseback with attendants, and a kneeling man taking his leave.',
          credit:
            'Zhang Qian taking leave of Emperor Wu, mural in Mogao cave 323, Dunhuang, eighth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The land of Dayuan has many fine horses. The horses sweat blood, and their forebears were foaled by the horses of Heaven.',
          by: 'Sima Qian, Records of the Grand Historian',
          voice: 'zhang-qian.mp3',
        },
        when: '138 BCE',
        title: 'Zhang Qian rides west',
        place: 'Yumen Pass, Gansu, China',
        lon: 93.86,
        lat: 40.35,
        text: [
          'Emperor Wu sends an officer named Zhang Qian to find allies against the Xiongnu. He is captured, held for ten years, escapes, crosses the Pamirs, and comes home after thirteen years with one companion out of a hundred, and no alliance.',
          'What he brings instead is news: of Ferghana, Bactria, Parthia and India, and of Chinese cloth already on sale there. Han armies and envoys follow his route, and silk begins to travel the roads that will carry Buddhism back the other way.',
        ],
      },
      {
        id: 'sima-qian',
        hero: {
          file: 'sima-qian.webp',
          alt: 'A line drawing of Sima Qian, a beardless man in a soft cap and robe.',
          credit:
            'Sima Qian, from a later book of portraits. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A man has only one death. That death may be weightier than Mount Tai, or lighter than a goose feather; it depends on what he dies for.',
          by: 'Sima Qian, letter to Ren An',
          voice: 'sima-qian.mp3',
        },
        when: 'c. 91 BCE',
        title: 'Sima Qian finishes his history',
        place: 'Xiayang (Hancheng), Shaanxi, China',
        lon: 110.44,
        lat: 35.48,
        text: [
          'The court astrologer Sima Qian speaks up for a defeated general and is condemned. He accepts castration rather than the honourable suicide expected of him, because the history his father began is not finished.',
          'His Records run from the Yellow Emperor to his own day in 130 chapters: annals, tables, and vivid lives of assassins, merchants and jesters as well as kings. Every later dynasty has its history written on his pattern.',
        ],
      },
      {
        id: 'alesia',
        hero: {
          file: 'alesia.webp',
          alt: 'Vercingetorix on a white horse throws down his weapons at the feet of the seated Caesar.',
          credit:
            'Vercingetorix throws down his arms, by Lionel Royer, 1899. Public domain.',
        },
        quote: {
          text: 'He had undertaken the war, he said, not for his own ends but for the liberty of all; and since they must yield to fortune, he offered himself to them.',
          by: 'Julius Caesar on Vercingetorix, The Gallic War',
          voice: 'alesia.mp3',
        },
        when: '52 BCE',
        title: 'Gaul falls at Alesia',
        place: 'Alesia, Burgundy, France',
        lon: 4.5,
        lat: 47.54,
        text: [
          'After six years of Roman campaigns the peoples of Gaul unite under a young Arvernian noble, Vercingetorix. Caesar pens him in the hill town of Alesia with a ring of ditches and towers fifteen kilometres round, then builds a second ring facing outward and beats off the relieving army from between them.',
          'Starved, the town gives in. Gaul becomes Roman for five centuries; its people take up Latin, which in time becomes French. Vercingetorix is kept six years for Caesar’s triumph and then strangled.',
        ],
      },
      {
        id: 'rubicon',
        hero: {
          file: 'rubicon.webp',
          alt: 'Caesar on horseback, wrapped in a red cloak, pauses with a companion by the reedy river.',
          credit:
            'Caesar arrives at the Rubicon, by Gustave Boulanger, 1854. Public domain.',
        },
        quote: {
          text: 'Let us go where the omens of the gods and the crimes of our enemies summon us. The die is cast.',
          by: 'Julius Caesar, as Suetonius reports him',
          voice: 'rubicon.mp3',
        },
        when: '49 BCE',
        title: 'Caesar crosses the Rubicon',
        place: 'The Rubicon, near Rimini, Italy',
        lon: 12.4,
        lat: 44.09,
        text: [
          'Julius Caesar has spent eight years conquering Gaul and has an army that loves him. The Senate orders him to give it up. A general may not bring troops out of his province; the boundary of his is a small river. On a January night he leads one legion across.',
          'Four years of civil war make him master of Rome and dictator for life. Senators stab him to death in 44 BCE to save the republic, and get instead a second civil war and an emperor.',
        ],
      },
      {
        id: 'augustus',
        hero: {
          file: 'augustus.webp',
          alt: 'A marble statue of Augustus in a breastplate, right arm raised to address his troops.',
          credit:
            'The Augustus of Prima Porta, Vatican Museums, photographed in the late nineteenth century. Rijksmuseum, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'After that time I excelled all in influence, although I possessed no more official power than others who were my colleagues in the several magistracies.',
          by: 'Augustus, Res Gestae',
          voice: 'augustus.mp3',
        },
        also: ['France', 'Spain', 'Greece', 'Egypt', 'Turkey', 'Tunisia'],
        when: '27 BCE',
        title: 'Augustus becomes first emperor of Rome',
        place: 'Rome, Italy',
        lon: 12.5,
        lat: 41.9,
        text: [
          'After decades of civil war, the Senate grants Octavian the name Augustus. He keeps the forms of the republic while holding real power himself.',
          'For about two centuries the empire around the Mediterranean is largely at peace within its borders. Roman law, roads, Latin and, later, Christianity spread along with it.',
        ],
      },
      {
        id: 'meroe',
        hero: {
          file: 'meroe.webp',
          alt: 'Rows of steep small pyramids on a desert ridge, with camels in the foreground.',
          credit:
            'The pyramids of Meroë in 1821, by Frédéric Cailliaud. Public domain.',
        },
        quote: {
          text: 'A masculine sort of woman, and blind in one eye.',
          by: 'Strabo, Greek geographer, on the queen',
          voice: 'meroe.mp3',
        },
        when: 'c. 24 BCE',
        title: 'A queen of Kush fights Rome',
        place: 'Meroë, Kush (Sudan)',
        lon: 33.75,
        lat: 16.94,
        text: [
          'South of Egypt the kingdom of Kush has lasted a thousand years; its kings once ruled Egypt itself as pharaohs. Its capital, Meroë, smelts iron, writes its own language in its own alphabet, and buries its rulers under more than two hundred steep small pyramids.',
          'When Rome takes Egypt, the ruling queen, the Kandake Amanirenas, raids the frontier and carries off a bronze head of Augustus, which she buries under a temple step. A Roman army sacks her northern city; she negotiates a peace that lasts three centuries, and pays no tribute.',
        ],
      },
      {
        id: 'teutoburg',
        hero: {
          file: 'teutoburg.webp',
          alt: 'Germanic warriors in winged helmets overwhelm Roman legionaries in a forest.',
          credit:
            'The battle in the Teutoburg Forest, by Otto Albert Koch, 1909. Public domain.',
        },
        quote: {
          text: 'Quinctilius Varus, give me back my legions!',
          by: 'Augustus, as Suetonius reports him',
          voice: 'teutoburg.mp3',
        },
        when: '9',
        title: 'Three legions are lost in the forest',
        place: 'Kalkriese, Germany',
        lon: 8.13,
        lat: 52.41,
        text: [
          'Rome has pushed its frontier from the Rhine towards the Elbe and begun to tax the German tribes. Arminius, a chieftain’s son who has served as a Roman officer, leads the governor Varus and three legions into wooded, marshy country and ambushes them along a narrow track. In three days some fifteen thousand soldiers are killed.',
          'Rome never again tries to hold the lands beyond the Rhine. The river becomes the lasting border between a Latin-speaking south and west and a German-speaking north and east.',
        ],
      },
      {
        id: 'jerusalem',
        hero: {
          file: 'jerusalem.webp',
          alt: 'Jerusalem’s walls and domes on a far hill, with pilgrims resting on the slope in the foreground.',
          credit:
            'Jerusalem from the Mount of Olives, by David Roberts, 1842. Public domain.',
        },
        quote: {
          text: 'Blessed are the meek, for they shall inherit the earth. Blessed are the peacemakers, for they shall be called the children of God.',
          by: 'Jesus, the Sermon on the Mount, in the Gospel of Matthew',
          voice: 'jerusalem.mp3',
        },
        when: 'c. 30',
        title: 'Jesus of Nazareth is crucified',
        place: 'Jerusalem',
        lon: 35.2298,
        lat: 31.7784,
        also: ['Israel'],
        text: [
          'A Jewish teacher and healer from Galilee, who has preached the coming kingdom of God to fishermen, tax collectors and the poor, comes to Jerusalem for Passover. He causes a disturbance in the Temple. The Roman governor has him put to death by crucifixion, the punishment for rebels and slaves.',
          'His followers declare that he has risen. One convert, Paul, carries the message to the Greek cities, to Jews and non-Jews alike. Within three centuries it is the religion of the Roman emperors, and today of nearly a third of humanity.',
        ],
      },
      {
        id: 'pompeii',
        hero: {
          file: 'pompeii.webp',
          alt: 'People flee through a street of falling statues under a red sky and lightning.',
          credit:
            'The Last Day of Pompeii, by Karl Bryullov, 1830–33. Public domain.',
        },
        quote: {
          text: 'You could hear the shrieks of women, the wailing of infants and the shouting of men. Many besought the aid of the gods, but still more imagined there were no gods left.',
          by: 'Pliny the Younger, who watched from across the bay',
          voice: 'pompeii.mp3',
        },
        when: '79',
        title: 'Vesuvius buries Pompeii',
        place: 'Pompeii, Campania, Italy',
        lon: 14.485,
        lat: 40.75,
        text: [
          'Vesuvius, not known to be a volcano, throws a column of ash and pumice thirty kilometres into the air. It falls for eighteen hours on the towns round the Bay of Naples; then surges of burning gas pour down the slopes and kill everyone who has stayed.',
          'Pompeii lies sealed until the eighteenth century, when digging uncovers a Roman town as it was on its last day: bread in the ovens, election slogans on the walls, the hollows left by bodies in the ash.',
        ],
      },
      {
        id: 'nazca',
        hero: {
          file: 'nazca.webp',
          alt: 'Straight pale lines cut across the dark desert floor, seen from the air.',
          credit:
            'The Nazca lines from the air. Photo: Ernsud, CC0.',
        },
        quote: {
          text: 'The largest astronomy book in the world.',
          by: 'Paul Kosok, who began the study of the lines in 1941',
          voice: 'nazca.mp3',
        },
        when: 'c. 100',
        title: 'The Nazca draw on the desert',
        place: 'Nazca, Peru',
        lon: -75.13,
        lat: -14.74,
        text: [
          'On one of the driest plains on Earth, people clear away the dark surface stones to show the pale ground beneath. Over centuries they make straight lines kilometres long, trapezoids, and some seventy figures: a hummingbird, a monkey with a coiled tail, a spider, each drawn in a single unbroken path.',
          'The figures can be seen whole only from the air. They were probably walked in procession, in rites asking for water; the same people dug spiral wells down to underground streams. With almost no rain, the lines have lasted two thousand years.',
        ],
      },
      {
        id: 'cai-lun',
        hero: {
          file: 'cai-lun.webp',
          alt: 'A woodcut of a papermaker dipping a screen into a vat of pulp, in an open-sided workshop.',
          credit:
            'Dipping the screen, from a Ming woodcut series on papermaking. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'He conceived the idea of using tree bark, hemp ends, rags and fishing nets to make paper. From then on it was used everywhere, and all the world called it Marquis Cai’s paper.',
          by: 'Fan Ye, Book of the Later Han',
          voice: 'cai-lun.mp3',
        },
        when: '105 CE',
        title: 'Cai Lun presents paper',
        place: 'Luoyang, China',
        lon: 112.62,
        lat: 34.72,
        text: [
          'Books in Han China are written on bamboo strips, which are heavy, or on silk, which is dear. Cai Lun, a eunuch in charge of the palace workshops, reports to the emperor a better way: pulp of bark and rags, spread on a screen and dried into sheets.',
          'Rough paper existed before him, but his process makes it good enough to write on and cheap enough to waste. It reaches Samarkand in the eighth century and Europe in the twelfth, and nothing has carried more of human thought.',
        ],
      },
      {
        id: 'hadrians-wall',
        hero: {
          file: 'hadrians-wall.webp',
          alt: 'A stone wall runs along the crest of green hills and crags into the distance.',
          credit:
            'Hadrian’s Wall west of Housesteads. Photo: Steven Fruitsmaak, public domain.',
        },
        quote: {
          text: 'For the day of the celebration of my birthday, sister, I give you a warm invitation to make sure that you come to us, to make the day more enjoyable for me by your arrival.',
          by: 'Claudia Severa, an officer’s wife, letter found at Vindolanda',
          voice: 'hadrians-wall.mp3',
        },
        when: '122',
        title: 'Hadrian’s Wall',
        place: 'Vindolanda, Northumberland, England',
        lon: -2.36,
        lat: 54.99,
        text: [
          'The emperor Hadrian, who has given up his predecessor’s conquests in the east, visits Britain and orders a wall from sea to sea, a hundred and seventeen kilometres of stone and turf with a fort every few miles. The empire has decided where it stops.',
          'Some ten thousand soldiers, recruited from Belgium, Syria and Spain, hold the line for nearly three centuries. At the fort of Vindolanda, wet ground has preserved their letters on slips of wood: requests for socks and beer, strength reports, and a party invitation in a woman’s own hand.',
        ],
      },
      {
        id: 'zhang-heng',
        hero: {
          file: 'zhang-heng.webp',
          alt: 'A model of a large jar ringed with dragons, each above an open-mouthed toad.',
          credit:
            'Modern model of Zhang Heng’s seismoscope, Museo Oriental, Valladolid. Photo: Zarateman, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'When the earth shook, the mechanism of one dragon was set off, and it let fall the ball from its mouth; the toad below caught it.',
          by: 'Fan Ye, Book of the Later Han',
          voice: 'zhang-heng.mp3',
        },
        when: '132 CE',
        title: 'Zhang Heng detects an earthquake',
        place: 'Luoyang, China',
        lon: 112.45,
        lat: 34.62,
        text: [
          'The court astronomer Zhang Heng builds a bronze jar two metres across, ringed by eight dragons, each holding a ball above an open-mouthed toad. One day a ball drops though no one feels a tremor; days later a rider arrives with news of an earthquake far to the west.',
          'Zhang Heng also maps the stars, builds a water-driven model of the heavens, and writes that the moon shines with the sun’s reflected light. His seismoscope is lost, and how it worked is still debated.',
        ],
      },
      {
        id: 'yellow-turbans',
        hero: {
          file: 'yellow-turbans.webp',
          alt: 'A black-and-white woodcut of mounted warriors with spears charging beneath a tree.',
          credit:
            'Woodcut from an early printed edition of the Romance of the Three Kingdoms. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The Azure Heaven is dead; the Yellow Heaven shall rise. In the year jiazi, great fortune under heaven.',
          by: 'Slogan of the Yellow Turbans',
          voice: 'yellow-turbans.mp3',
        },
        when: '184',
        title: 'The Yellow Turbans rise',
        place: 'Julu, Hebei, China',
        lon: 115.03,
        lat: 37.07,
        text: [
          'After years of flood, plague and misrule by palace factions, the healer Zhang Jue promises a new age of Great Peace. On his signal hundreds of thousands of followers in eight provinces tie yellow cloths round their heads and attack government offices.',
          'The rising is crushed within the year, but the generals who crush it keep their armies. The Han never recovers its authority, and China breaks into the three kingdoms of later story.',
        ],
      },
      {
        id: 'teotihuacan',
        hero: {
          file: 'teotihuacan.webp',
          alt: 'A huge stepped pyramid of rough stone rising over scrub, photographed in black and white.',
          credit:
            'The Pyramid of the Sun at Teotihuacan, 1910. Photographer unknown, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'When yet all was in darkness, when yet no sun had shone and no dawn had broken, the gods gathered and took counsel among themselves there at Teotihuacan.',
          by: 'Florentine Codex, an Aztec account of a city already long in ruins',
          voice: 'teotihuacan.mp3',
        },
        when: 'c. 200 CE',
        title: 'Teotihuacan raises the Pyramid of the Sun',
        place: 'Valley of Mexico',
        lon: -98.84,
        lat: 19.69,
        text: [
          'A planned city grows along a broad avenue in the highlands of Mexico, with apartment compounds for a population that passes 100,000, one of the largest cities in the world at the time.',
          'We do not know what its people called it or what language they spoke. The Aztecs, finding the ruins centuries later, gave it the name we use: the place where the gods were made.',
        ],
      },
      {
        id: 'red-cliffs',
        hero: {
          file: 'red-cliffs.webp',
          alt: 'An ink painting of pale cliffs rising from a river under a full moon, with one small boat below.',
          credit:
            'Red Cliff, by Yamamoto Baiitsu, nineteenth century. Minneapolis Institute of Art. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The enemy are many and we are few; we cannot hold out for long. But I see that Cao’s ships are joined stem to stern. They can be burned and put to flight.',
          by: 'Huang Gai, in Chen Shou’s Records of the Three Kingdoms',
          voice: 'red-cliffs.mp3',
        },
        when: '208',
        title: 'Fire on the river at Red Cliffs',
        place: 'Chibi, Hubei, China',
        lon: 113.9,
        lat: 29.72,
        text: [
          'The warlord Cao Cao, master of the north, comes down the Yangtze with a vast fleet to finish his rivals Sun Quan and Liu Bei. Their commander Zhou Yu sends boats packed with dry reeds and oil, under pretence of surrender, and lets the wind carry them into the chained ships.',
          'The north’s army burns or drowns, and China stays divided in three for sixty years. A thousand years later the story is retold in the Romance of the Three Kingdoms, and its heroes are known to every child.',
        ],
      },
      {
        id: 'himiko',
        hero: {
          file: 'himiko.webp',
          alt: 'A wooded keyhole-shaped tomb mound reflected in a still moat.',
          credit:
            'The Hashihaka tomb mound, Nara, sometimes said to be Himiko’s. Photo: Saigen Jiro, CC0.',
        },
        quote: {
          text: 'She occupied herself with magic and sorcery, bewitching the people. Though mature in age, she remained unmarried. She had a younger brother who assisted her in ruling the country.',
          by: 'Records of Wei, a Chinese chronicle of the third century',
          voice: 'himiko.mp3',
        },
        when: 'c. 239',
        title: 'Queen Himiko sends envoys to China',
        place: 'Makimuku, Nara basin, Japan',
        lon: 135.84,
        lat: 34.54,
        text: [
          'Chinese officials record that the people of Wa, across the eastern sea, after years of war among their chiefdoms have agreed to obey a woman named Himiko. She lives shut away, served by a thousand women, and speaks through one man. The Wei court sends her a gold seal and a hundred bronze mirrors.',
          'It is the first named person in Japanese history, though Japanese chronicles do not mention her. Where her country of Yamatai lay is still argued. Great keyhole-shaped tombs begin to be built in the Nara basin in just these years.',
        ],
      },
      {
        id: 'shapur',
        hero: {
          file: 'shapur.webp',
          alt: 'A rock relief of a Persian king on horseback, with a Roman emperor kneeling before him.',
          credit:
            'Shapur I and the captive Valerian, Naqsh-e Rostam. Photo: Ali Ganjei, public domain.',
        },
        quote: {
          text: 'We fought a great battle with Valerian Caesar beyond Carrhae and Edessa, and we took Valerian Caesar prisoner with our own hands.',
          by: 'Shapur I, inscription at Naqsh-e Rostam',
          voice: 'shapur.mp3',
        },
        when: '260',
        title: 'A Roman emperor is taken prisoner',
        place: 'Naqsh-e Rostam, Fars, Iran',
        lon: 52.89,
        lat: 29.99,
        text: [
          'A new Persian dynasty, the Sasanians, has overthrown the Parthians and claims the heritage of Cyrus and Darius. Its second king, Shapur, defeats three Roman emperors. The last, Valerian, is captured alive near Edessa with his whole staff, and dies in Persia.',
          'Shapur has the scene carved below the tombs of the old Persian kings: himself on horseback, the Roman kneeling. The captured soldiers are set to building dams and bridges. For four centuries Rome has an equal on its eastern border.',
        ],
      },
      {
        id: 'milvian-bridge',
        hero: {
          file: 'milvian-bridge.webp',
          alt: 'A great crowded battle of horsemen and soldiers by a river, Constantine at its centre.',
          credit:
            'The battle of the Milvian Bridge, by Giulio Romano, Vatican, 1520–24. Public domain.',
        },
        quote: {
          text: 'He saw with his own eyes the trophy of a cross of light in the heavens, above the sun, and bearing the inscription: Conquer by this.',
          by: 'Eusebius, Life of Constantine',
          voice: 'milvian-bridge.mp3',
        },
        when: '312',
        title: 'Constantine wins under the cross',
        place: 'Milvian Bridge, Rome, Italy',
        lon: 12.467,
        lat: 41.935,
        text: [
          'Constantine, one of four rival emperors, marches on Rome. Before the battle at the Tiber bridge he has his soldiers mark their shields with a Christian sign; his opponent drowns in the river. The next year he and his eastern colleague declare that everyone may worship as they choose.',
          'Christians, perhaps a tenth of the empire and lately persecuted, now have the emperor’s favour, money and basilicas. By the end of the century theirs is the only religion the state allows.',
        ],
      },
      {
        id: 'nicaea',
        hero: {
          file: 'nicaea.webp',
          alt: 'A crowded assembly of bishops in mitres around a central throne, in a Renaissance fresco.',
          credit:
            'The Council of Nicaea, fresco in the Sistine Hall of the Vatican Library, 1590. Public domain.',
        },
        quote: {
          text: 'We believe in one God, the Father almighty, maker of all things visible and invisible; and in one Lord Jesus Christ, the Son of God, of one substance with the Father.',
          by: 'The Creed of Nicaea',
          voice: 'nicaea.mp3',
        },
        when: '325',
        title: 'The Council of Nicaea',
        place: 'Nicaea (Iznik), Turkey',
        lon: 29.72,
        lat: 40.43,
        text: [
          'Christians, lately persecuted and now favoured, are bitterly divided over whether Christ is God in the same sense as the Father. Constantine summons some three hundred bishops to his lakeside palace, pays their travel, presides in person and presses them to agree on a form of words.',
          'The creed they sign is still recited every Sunday in most churches. The council sets the pattern for the next thousand years: doctrine settled by assemblies of bishops, with the emperor in the room. Five years later Constantine founds a new capital on the Bosphorus.',
        ],
      },
      {
        id: 'aksum',
        hero: {
          file: 'aksum.webp',
          alt: 'The carved base of a granite stele, cut to look like a many-storeyed house with a false door, in a park.',
          credit:
            'The stelae field at Aksum today. Photo: O. Mustafin, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'By the might of the Lord of Heaven, who in heaven and on earth is mightier than all that is.',
          by: 'King Ezana, inscription at Aksum',
          voice: 'aksum.mp3',
        },
        when: 'c. 330 CE',
        title: 'Aksum adopts Christianity',
        place: 'Aksum, Ethiopia',
        lon: 38.72,
        lat: 14.13,
        text: [
          'King Ezana of Aksum, a trading power linking the Roman world with India through the Red Sea, converts to Christianity and puts the cross on his coins.',
          'Aksum minted its own gold coinage and raised granite stelae over 20 metres tall. The Ethiopian church that grew from this moment is among the oldest in the world.',
        ],
      },
      {
        id: 'wang-xizhi',
        hero: {
          file: 'wang-xizhi.webp',
          alt: 'Columns of flowing brush-written characters on aged paper, stamped with many red collectors’ seals.',
          credit:
            'The Orchid Pavilion preface, in the Tang copy attributed to Feng Chengsu. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Those who come after will look on us as we now look on those who went before. How sad!',
          by: 'Wang Xizhi, preface to the Orchid Pavilion poems',
          voice: 'wang-xizhi.mp3',
        },
        when: '353',
        title: 'A gathering at the Orchid Pavilion',
        place: 'Shanyin (Shaoxing), China',
        lon: 120.5,
        lat: 29.94,
        text: [
          'On a spring day forty-two friends sit along a winding stream. Cups of wine float down it, and whoever a cup stops beside must write a poem or drink. Their host, Wang Xizhi, slightly drunk, writes a preface for the collection with a weasel-hair brush.',
          'Its 324 characters come to be held the finest piece of handwriting in Chinese. The original is said to lie in a Tang emperor’s tomb; what survives are copies, and the idea that writing is the highest of the arts.',
        ],
      },
      {
        id: 'tao-yuanming',
        hero: {
          file: 'tao-yuanming.webp',
          alt: 'A poet sits on the ground beside a tall rock and bamboo, chrysanthemums growing by a fence.',
          credit:
            'The Poet Tao Yuanming, anonymous Chinese painting. Museum of East Asian Art, Cologne. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I pluck chrysanthemums beneath the eastern hedge, and far off I see the southern hills.',
          by: 'Tao Yuanming, ‘Drinking Wine’',
          voice: 'tao-yuanming.mp3',
        },
        when: '405',
        title: 'Tao Yuanming goes home to farm',
        place: 'Chaisang (Jiujiang), China',
        lon: 115.99,
        lat: 29.52,
        text: [
          'After eighty days as a county magistrate, Tao Yuanming declines to bow to a visiting inspector for the sake of five pecks of rice. He hands back his seal and returns to his few fields below Mount Lu, where he stays poor for the rest of his life.',
          'His plain poems about beans, wine and neighbours found a tradition. For centuries afterwards, officials weary of office dream of doing what he did, and his tale of a hidden valley, the Peach Blossom Spring, becomes the Chinese word for utopia.',
        ],
      },
      {
        id: 'rome-410',
        hero: {
          file: 'rome-410.webp',
          alt: 'Barbarian warriors haul down a marble statue among the temples of Rome.',
          credit:
            'The Visigoths sack Rome, by Joseph-Noël Sylvestre, 1890. Public domain.',
        },
        quote: {
          text: 'My voice sticks in my throat, and sobs choke me as I dictate. The city which had taken the whole world was itself taken.',
          by: 'Jerome, writing from Bethlehem',
          voice: 'rome-410.mp3',
        },
        when: '410',
        title: 'The Goths sack Rome',
        place: 'Rome, Italy',
        lon: 12.5,
        lat: 41.91,
        text: [
          'Alaric’s Visigoths, a people the empire has by turns hired, cheated and fought, blockade Rome three times. On an August night someone opens the Salarian gate. For three days they loot the city, which no foreign enemy has entered for eight hundred years.',
          'The emperor, safe in Ravenna, does nothing. The shock is felt everywhere: Augustine in Africa begins The City of God to answer it. The last emperor in the west is deposed in 476, and Gothic, Frankish and Vandal kings divide the provinces.',
        ],
      },
      {
        id: 'nalanda',
        hero: {
          file: 'nalanda.webp',
          alt: 'A drawing of how Nalanda may have looked: brick courts and towering temples within a wall.',
          credit:
            'A conjectural reconstruction of Nalanda. Public domain.',
        },
        quote: {
          text: 'The day is not sufficient for asking and answering profound questions. From morning till night they engage in discussion; the old and the young mutually help one another.',
          by: 'Xuanzang, Chinese pilgrim, who studied there in the 630s',
          voice: 'nalanda.mp3',
        },
        when: 'c. 427',
        title: 'A university at Nalanda',
        place: 'Nalanda, Bihar, India',
        lon: 85.44,
        lat: 25.14,
        text: [
          'Under the Gupta kings a Buddhist monastery in Bihar grows into something larger: a walled town of brick courts, temples and libraries where thousands of monks study logic, grammar, medicine and philosophy. Villages are assigned to feed it.',
          'Students come from China, Korea, Tibet and Java, and must pass an examination at the gate. Nalanda teaches for some seven hundred years, until an army burns it at the end of the twelfth century.',
        ],
      },
      {
        id: 'yungang',
        hero: {
          file: 'yungang.webp',
          alt: 'A colossal seated Buddha carved from a sandstone cliff, a smaller standing figure at his side, under a blue sky.',
          credit:
            'The great Buddha of cave 20, Yungang. Photo: Dudva, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'They chiselled the rock and opened the mountain, building against the cliff: figures true to life, vast and majestic, such as the world has seldom seen.',
          by: 'Li Daoyuan, Commentary on the Water Classic',
          voice: 'yungang.mp3',
        },
        when: 'c. 460',
        title: 'Buddhas carved in the cliff at Yungang',
        place: 'Pingcheng (Datong), China',
        lon: 113.13,
        lat: 40.11,
        text: [
          'Buddhism has come along the Silk Road during the centuries of division, and the Northern Wei, a dynasty of steppe horsemen ruling north China, makes it a faith of state. Near their capital the monk Tanyao has five colossal Buddhas cut into a sandstone cliff, one for each emperor.',
          'Over the next decades the cliff is filled with some fifty thousand figures, in styles that reach back through Central Asia to Gandhara and Greece. A foreign religion is becoming Chinese.',
        ],
      },
      {
        id: 'clovis',
        hero: {
          file: 'clovis.webp',
          alt: 'A bishop pours water over the head of a kneeling king in a crowded Gothic church.',
          credit:
            'The baptism of Clovis, by the Master of Saint Giles, about 1500. National Gallery of Art, CC0.',
        },
        quote: {
          text: 'Bow your head in meekness, Sicamber. Worship what you have burnt; burn what you have worshipped.',
          by: 'Bishop Remigius, in Gregory of Tours’ History of the Franks',
          voice: 'clovis.mp3',
        },
        when: 'c. 496',
        title: 'Clovis is baptised',
        place: 'Reims, France',
        lon: 4.034,
        lat: 49.254,
        text: [
          'Clovis, king of the Franks, has made himself master of most of Roman Gaul by killing his rivals. Other Germanic kings are Christians of the Arian kind, heretics to their Roman subjects. Clovis, urged by his wife, is baptised a Catholic at Reims with three thousand of his warriors.',
          'The Gallo-Roman bishops and landowners now back him against his neighbours. The alliance of Frankish kings and the Roman church shapes western Europe for a thousand years, and the country takes the Franks’ name.',
        ],
      },
      {
        id: 'aryabhata',
        hero: {
          file: 'aryabhata.webp',
          alt: 'The curve of the night-side Earth seen from orbit, with part of the space station above.',
          credit:
            'The turning Earth seen from the International Space Station, 2021. NASA, public domain.',
        },
        quote: {
          text: 'Just as a man in a boat moving forward sees the stationary objects on the bank as moving backward, just so are the stationary stars seen as moving exactly towards the west.',
          by: 'Aryabhata, Aryabhatiya',
          voice: 'aryabhata.mp3',
        },
        when: '499',
        title: 'Aryabhata sets the Earth turning',
        place: 'Kusumapura (Patna), India',
        lon: 85.2,
        lat: 25.55,
        text: [
          'At twenty-three a mathematician named Aryabhata finishes a short book in verse. It gives a value for pi correct to four places, a table of sines, and rules for solving equations that have many answers.',
          'It also says that the stars do not wheel overhead: the Earth is a sphere that turns on its axis once a day. Few of his successors accept that, but his arithmetic, written in a place-value system, travels west through the Arab world.',
        ],
      },
    ],
  },
  {
    id: 'faiths-and-roads',
    name: 'Faiths and roads',
    span: '500 – 1000',
    summary:
      'World religions travel along caravan trails and sea lanes. Baghdad and Chang’an become the great cities of the age, while learning passes between cultures.',
    events: [
      {
        id: 'monte-cassino',
        hero: {
          file: 'monte-cassino.webp',
          alt: 'Benedict, in a white habit, teaches a group of peasants in a hill landscape.',
          credit:
            'Benedict instructs the peasants, fresco by Il Sodoma at Monte Oliveto, 1505–08. Public domain.',
        },
        quote: {
          text: 'Idleness is the enemy of the soul. Therefore the brothers should have specified periods for manual labour as well as for prayerful reading.',
          by: 'The Rule of Saint Benedict',
          voice: 'monte-cassino.mp3',
        },
        when: 'c. 529',
        title: 'Benedict writes a rule for monks',
        place: 'Monte Cassino, Italy',
        lon: 13.814,
        lat: 41.49,
        text: [
          'Benedict of Nursia, who has lived for years as a hermit in a cave, founds a community on a hilltop between Rome and Naples and writes a short guide to running it: an elected abbot, set hours of prayer, reading and manual work, moderation in everything.',
          'The Rule spreads until nearly every monastery in western Europe follows it. Through centuries of invasion these houses copy books, clear land, keep schools and shelter travellers, and preserve most of what survives of Latin literature.',
        ],
      },
      {
        id: 'hagia-sophia',
        hero: {
          file: 'hagia-sophia.webp',
          alt: 'The vast interior of Hagia Sophia beneath its golden dome, with great round shields of Arabic calligraphy.',
          credit:
            'The nave of Hagia Sophia, lithograph by Louis Haghe after Gaspare Fossati, 1852. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'It seems not to rest upon solid masonry, but to cover the space with its golden dome suspended from Heaven.',
          by: 'Procopius, On Buildings',
          voice: 'hagia-sophia.mp3',
        },
        when: '537',
        title: 'Hagia Sophia is dedicated',
        place: 'Constantinople (Istanbul)',
        lon: 28.98,
        lat: 41.01,
        text: [
          'Emperor Justinian opens a church whose dome, 31 metres across, seems to float on a ring of windows. It is built in under six years.',
          'For nine centuries it is the heart of Eastern Christianity and the pride of the Byzantine empire, the surviving eastern half of the Roman world.',
        ],
      },
      {
        id: 'zhaozhou-bridge',
        hero: {
          file: 'zhaozhou-bridge.webp',
          alt: 'A single low stone arch over still green water, with two small arches cut through each shoulder.',
          credit:
            'The Anji bridge at Zhaozhou. Photo: Zhao 1974. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Its making is so strange that no one knows how it was done.',
          by: 'Zhang Jiazhen, inscription for the bridge',
          voice: 'zhaozhou-bridge.mp3',
        },
        when: 'c. 605',
        title: 'Li Chun spans the Xiao river',
        place: 'Zhaozhou, Hebei, China',
        lon: 114.76,
        lat: 37.72,
        text: [
          'The mason Li Chun throws a single low arch of limestone, 37 metres across, over the Xiao river. Instead of a half circle he uses a shallow segment, and he pierces each shoulder with two small arches that lighten the load and let floods pass.',
          'Europe builds nothing like it for seven hundred years. The bridge has stood through floods, wars and earthquakes for fourteen centuries, and still carries people on foot.',
        ],
      },
      {
        id: 'horyuji',
        hero: {
          file: 'horyuji.webp',
          alt: 'A two-storey wooden hall and a five-storey pagoda with deep curved roofs.',
          credit:
            'The Golden Hall and pagoda of Hōryū-ji. Photo: ONO Masanobu, CC0.',
        },
        quote: {
          text: 'Harmony is to be valued, and an avoidance of wanton opposition to be honoured.',
          by: 'Prince Shotoku, the Seventeen-Article Constitution',
          voice: 'horyuji.mp3',
        },
        when: '607',
        title: 'Prince Shotoku builds Horyu-ji',
        place: 'Ikaruga, Nara, Japan',
        lon: 135.734,
        lat: 34.614,
        text: [
          'Buddhism has reached the Yamato court from Korea within living memory, and the leading clans have fought over it. Prince Shotoku, regent for his aunt the empress, founds temples, sends students to China, and issues seventeen maxims for officials that draw on Buddhist and Confucian teaching alike.',
          'His temple at Ikaruga, rebuilt after a fire later in the century, still stands: the oldest wooden buildings in the world. Within a hundred years Japan has a Chinese-style capital, law codes, and a written history.',
        ],
      },
      {
        id: 'grand-canal',
        hero: {
          file: 'grand-canal.webp',
          alt: 'A painted scroll of a busy canal town: barges, bridges, shops and crowds along the water.',
          credit:
            'The Qianlong Emperor’s Southern Inspection Tour, scroll six: along the Grand Canal to Suzhou, by Xu Yang, 1770. CC0, Metropolitan Museum of Art, via Wikimedia Commons.',
        },
        quote: {
          text: 'All say the Sui fell because of this river, yet to this day a thousand li depend on its flow.',
          by: 'Pi Rixiu, ‘Thinking of the Past on the Bian River’',
          voice: 'grand-canal.mp3',
        },
        when: '609',
        title: 'The Grand Canal joins north and south',
        place: 'Jiangdu (Yangzhou), China',
        lon: 119.42,
        lat: 32.39,
        text: [
          'The Sui dynasty has reunited China after nearly three centuries of division. Emperor Yang conscripts more than a million men and women to link older channels into one waterway from Hangzhou to the Yellow River and on towards modern Beijing.',
          'The cost in lives helps bring the Sui down within a decade. But the canal lets the rice of the south feed the capitals and armies of the north, and it holds the country together for the next thirteen hundred years.',
        ],
      },
      {
        id: 'hijra',
        hero: {
          file: 'hijra.webp',
          alt: 'A view of Medina in an old book: a walled town with minarets on a broad plain.',
          credit:
            'Medina, about 1880, photographed by an Ottoman soldier. CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'The believers, and those who follow them and strive with them, are one community, apart from all other people.',
          by: 'The Constitution of Medina',
          voice: 'hijra.mp3',
        },
        when: '622',
        title: 'Muhammad migrates to Medina',
        place: 'Medina, Arabia',
        lon: 39.61,
        lat: 24.47,
        text: [
          'Facing hostility in Mecca, the prophet Muhammad and his followers move to Medina, where they form the first Muslim community. The Islamic calendar counts its years from this journey, the Hijra.',
          'Within a century, Muslim rule extends from Spain to the borders of India, joining those lands in one zone of trade, faith and scholarship.',
        ],
      },
      {
        id: 'brahmagupta',
        hero: {
          file: 'brahmagupta.webp',
          alt: 'Old Indian numeral forms for three, four and five drawn beside their modern equivalents.',
          credit:
            'Numerals of the Bakhshali manuscript, drawn by Augustus Hoernle, 1887. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A debt minus zero is a debt. A fortune minus zero is a fortune. Zero minus zero is zero.',
          by: 'Brahmagupta, Brahmasphutasiddhanta',
          voice: 'brahmagupta.mp3',
        },
        when: '628',
        title: 'Rules for zero',
        place: 'Bhinmal, Rajasthan, India',
        lon: 72.27,
        lat: 25.0,
        text: [
          'Indian reckoners already write numbers with nine digits and a dot for an empty place. Brahmagupta, an astronomer at Bhinmal, takes the step that matters: he treats the empty place as a number, and writes rules for adding, subtracting and multiplying with it, and with debts, which is to say negative numbers.',
          'His book is translated in Baghdad in the next century. The digits and the zero reach Europe through Arabic some five hundred years after that, and all later arithmetic is done with them.',
        ],
      },
      {
        id: 'xuanzang',
        also: ['India'],
        hero: {
          file: 'xuanzang.webp',
          alt: 'A cave mural of travellers leading a laden elephant through sharp green mountains.',
          credit:
            'Travellers returning with scriptures, mural in Mogao cave 103, Dunhuang, eighth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I would rather die going west than live by turning back east.',
          by: 'Xuanzang, in the biography by his disciple Huili',
          voice: 'xuanzang.mp3',
        },
        when: '629',
        title: 'Xuanzang sets out for India',
        place: 'Guazhou, Gansu, China',
        lon: 95.78,
        lat: 40.52,
        text: [
          'The monk Xuanzang, troubled by errors in the Chinese scriptures, slips past the frontier guards without a permit and walks into the Gobi. He loses his water bag, goes five days without drinking, and keeps on.',
          'He returns sixteen years later with 657 Buddhist texts and spends the rest of his life translating them. His record of the kingdoms he saw is the best account of seventh-century India that exists, and his journey grows into the novel Journey to the West.',
        ],
      },
      {
        id: 'bamiyan',
        hero: {
          file: 'bamiyan.webp',
          alt: 'A painted ceiling of a seated Buddha in red robes among smaller Buddhas, in blue and green.',
          credit:
            'A painting above the Bamiyan Buddha, recorded by Jean Carl in the 1930s. Public domain.',
        },
        quote: {
          text: 'On the declivity of a mountain is placed a stone figure of Buddha, erect, in height a hundred and forty or fifty feet. Its golden hues sparkle on every side.',
          by: 'Xuanzang, Chinese pilgrim',
          voice: 'bamiyan.mp3',
        },
        when: 'c. 630',
        title: 'The Buddhas of Bamiyan',
        place: 'Bamiyan, Afghanistan',
        lon: 67.83,
        lat: 34.83,
        text: [
          'In a high valley of the Hindu Kush, on the caravan road between India, Persia and China, two standing Buddhas have been cut into a sandstone cliff, fifty-five and thirty-eight metres tall, and painted and gilded. The rock round them is honeycombed with the cells of several thousand monks.',
          'It is by this road, through such kingdoms, that Buddhism has travelled from India to China. The valley turns Muslim two centuries later; the statues stand, their faces cut away, until they are dynamited by the Taliban in 2001.',
        ],
      },
      {
        id: 'mecca',
        hero: {
          file: 'mecca.webp',
          alt: 'An engraving of the great mosque at Mecca, its arcades surrounding the Kaaba.',
          credit:
            'The sanctuary at Mecca, engraving published in 1887. Public domain.',
        },
        quote: {
          text: 'All mankind is from Adam and Eve. An Arab has no superiority over a non-Arab, nor a white over a black, except by piety and good action.',
          by: 'Muhammad, the farewell sermon, as tradition preserves it',
          voice: 'mecca.mp3',
        },
        when: '632',
        title: 'The Prophet’s farewell pilgrimage',
        place: 'Mecca, Arabia',
        lon: 39.826,
        lat: 21.4225,
        text: [
          'Ten years after leaving Mecca as a fugitive, Muhammad returns at the head of the first pilgrimage made by Muslims alone. The shrine of the Kaaba has been cleared of its idols, and almost all the tribes of Arabia have accepted Islam. On the plain of Arafat he speaks to tens of thousands.',
          'He dies three months later in Medina. Within thirty years his successors rule from Libya to Iran. The pilgrimage he led is repeated every year, by some two million people from every country.',
        ],
      },
      {
        id: 'fustat',
        hero: {
          file: 'fustat.webp',
          alt: 'Worshippers sit in the arcaded prayer hall of the mosque of Amr ibn al-As, its courtyard beyond.',
          credit:
            'The mosque of Amr ibn al-As at Fustat, rebuilt many times since 641. Photo: Michel Benoist, public domain.',
        },
        quote: {
          text: 'I have taken a city of which I can only say that it contains four thousand palaces, four thousand baths, four hundred theatres, and twelve thousand sellers of green vegetables.',
          by: 'Amr ibn al-As, reporting the capture of Alexandria to the caliph',
          voice: 'fustat.mp3',
        },
        when: '641',
        title: 'Arab armies take Egypt',
        place: 'Fustat (Old Cairo), Egypt',
        lon: 31.233,
        lat: 30.006,
        text: [
          'Amr ibn al-As crosses from Palestine with a few thousand horsemen. The Byzantine garrison surrenders the fortress of Babylon on the Nile, and then Alexandria itself. Egypt’s grain, which has fed Rome and Constantinople for seven centuries, now goes to Arabia.',
          'Amr builds a mosque and a camp-city, Fustat, beside the fortress; Cairo will grow from it. Most Egyptians remain Christian for centuries, but Arabic slowly replaces Coptic and Greek.',
        ],
      },
      {
        id: 'gyeongju',
        hero: {
          file: 'gyeongju.webp',
          alt: 'A bottle-shaped tower of stone blocks with a square window halfway up.',
          credit:
            'Cheomseongdae, the Silla observatory at Gyeongju. Photo: Dudva, CC0.',
        },
        quote: {
          text: 'I will become a great dragon after my death, and protect the kingdom.',
          by: 'King Munmu, as the Memorabilia of the Three Kingdoms records him',
          voice: 'gyeongju.mp3',
        },
        when: '668',
        title: 'Silla unites Korea',
        place: 'Gyeongju, South Korea',
        lon: 129.33,
        lat: 35.79,
        text: [
          'Three kingdoms have shared the Korean peninsula for six centuries. Silla, the smallest, allies with Tang China to destroy the other two, then fights its ally until the Chinese armies withdraw. Most of the peninsula is under one ruler for the first time.',
          'The capital, Gyeongju, grows to perhaps a million people, with an observatory, grass-covered royal tombs full of gold crowns, and a granite cave-temple where a Buddha faces the sunrise over the sea. King Munmu asks to be buried in that sea.',
        ],
      },
      {
        id: 'karbala',
        hero: {
          file: 'karbala.webp',
          alt: 'A crowded Persian painting of Husayn’s companions fighting on horseback against a great army.',
          credit:
            'The battle of Karbala, by Abbas al-Musavi. Brooklyn Museum, public domain.',
        },
        quote: {
          text: 'I see death as nothing but happiness, and living under oppressors as nothing but torment.',
          by: 'Husayn ibn Ali, as tradition records him',
          voice: 'karbala.mp3',
        },
        when: '680',
        title: 'Husayn is killed at Karbala',
        place: 'Karbala, Iraq',
        lon: 44.03,
        lat: 32.616,
        text: [
          'The caliphate has passed to the Umayyad family in Damascus, who make it hereditary. Husayn, grandson of the Prophet, refuses allegiance and sets out for Iraq with his family and some seventy followers. An army of thousands cuts them off from the river, and on the tenth day of the month of Muharram kills him and nearly all the men.',
          'Those who hold that leadership belongs to the Prophet’s family, the Shia, never forgive it. They mourn the day each year with processions and passion plays, and Karbala becomes their place of pilgrimage.',
        ],
      },
      {
        id: 'palenque',
        hero: {
          file: 'palenque.webp',
          alt: 'An engraving of a stone palace with a tower rising out of the forest on a hillside.',
          credit:
            'General view of Palenque, frontispiece to Stephens’s Incidents of Travel, 1854. Public domain.',
        },
        quote: {
          text: 'Here were the remains of a cultivated, polished, and peculiar people, who had passed through all the stages incident to the rise and fall of nations; reached their golden age, and perished, entirely unknown.',
          by: 'John Lloyd Stephens, among the ruins in 1840',
          voice: 'palenque.mp3',
        },
        when: '683',
        title: 'Pakal is buried at Palenque',
        place: 'Palenque, Chiapas, Mexico',
        lon: -92.046,
        lat: 17.484,
        text: [
          'K’inich Janaab Pakal has ruled the Maya city of Palenque for sixty-eight years, since he was twelve. He is laid in a stone coffin under a carved lid of five tonnes, his face covered by a mask of jade, at the foot of a stair inside a pyramid built to hold him.',
          'Three long panels of writing in the temple above record his ancestors and his deeds, with dates exact to the day. The Maya script, the only full writing system of the ancient Americas, is deciphered only in the late twentieth century.',
        ],
      },
      {
        id: 'srivijaya',
        hero: {
          file: 'srivijaya.webp',
          alt: 'A dark stone slab inscribed with lines of old Malay in a Pallava script.',
          credit:
            'The Talang Tuwo inscription, Palembang, 684. Public domain.',
        },
        quote: {
          text: 'In the fortified city of Fo-shi there are more than a thousand Buddhist priests whose minds are bent on study and good works.',
          by: 'Yijing, Chinese pilgrim, who stayed there in 671',
          voice: 'srivijaya.mp3',
        },
        when: '683',
        title: 'Srivijaya commands the straits',
        place: 'Palembang, Sumatra, Indonesia',
        lon: 104.76,
        lat: -2.99,
        text: [
          'Every ship between India and China must pass the straits of Malacca and wait there for the monsoon to turn. A Malay king at Palembang gathers the river-mouth ports of Sumatra and the peninsula into one sea power, taxes the trade, and keeps down piracy. A stone inscription records his expedition of twenty thousand men.',
          'His capital is a centre of Buddhist learning where Chinese pilgrims stop to study Sanskrit. Srivijaya lasts some six centuries; its language, Malay, becomes the trading tongue of the islands, and today’s Indonesian.',
        ],
      },
      {
        id: 'wu-zetian',
        hero: {
          file: 'wu-zetian.webp',
          alt: 'The calm stone face of a colossal Buddha, with long ears and a halo carved in the cliff behind.',
          credit:
            'The Vairocana Buddha of Fengxian temple, Longmen, finished in 676. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Look around the land today: whose house rules the world?',
          by: 'Luo Binwang, proclamation against Wu Zetian',
          voice: 'wu-zetian.mp3',
        },
        when: '690',
        title: 'Wu Zetian takes the throne',
        place: 'Luoyang, China',
        lon: 112.47,
        lat: 34.56,
        text: [
          'Wu Zhao enters the palace as a girl of thirteen, becomes empress, and rules through her husband and sons for thirty years. At sixty-six she sets them aside and declares her own dynasty, the only woman in Chinese history to reign as emperor in her own name.',
          'She promotes officials through examination rather than birth and favours Buddhism; the great Buddha at Longmen, near her capital, is said to bear her face. Later historians, all men, are harsh to her, but the empire she hands on is at peace.',
        ],
      },
      {
        id: 'changan',
        hero: {
          file: 'changan.webp',
          alt: 'Tang wall painting of court officials in wide-sleeved robes receiving foreign envoys.',
          credit:
            'Envoys received at the Tang court, wall painting from the tomb of Li Xian, 706. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A hundred, a thousand houses, laid out like a chessboard; twelve avenues, straight as the rows of a vegetable plot.',
          by: 'Bai Juyi, looking over Chang’an',
          voice: 'changan.mp3',
        },
        when: 'c. 700',
        title: 'Chang’an, capital of the Tang',
        place: 'Chang’an (Xi’an), China',
        lon: 108.95,
        lat: 34.27,
        text: [
          'The eastern end of the Silk Road is a walled grid of about a million people. Persian merchants, Sogdian musicians, Japanese monks and Korean students walk its markets.',
          'Tang China is known for its poetry, for woodblock printing, and for an exam system that selects officials partly on merit.',
        ],
      },
      {
        id: 'damascus',
        hero: {
          file: 'damascus.webp',
          alt: 'The long arcaded façade and dome of the Umayyad mosque, with a minaret behind.',
          credit:
            'The Great Mosque of Damascus, 1862. Photo: Francis Bedford, public domain.',
        },
        quote: {
          text: 'The mosque of Damascus is the fairest of any that the Muslims now hold, and nowhere is there collected a greater treasure.',
          by: 'Al-Muqaddasi, geographer, about 985',
          voice: 'damascus.mp3',
        },
        when: '715',
        title: 'The great mosque of Damascus',
        place: 'Damascus, Syria',
        lon: 36.3066,
        lat: 33.5116,
        text: [
          'From Damascus the Umayyad caliphs rule the largest empire the world has yet seen. In these very years their armies cross into Spain and reach the Indus and the borders of China. Caliph al-Walid takes over the cathedral of the city, itself once a temple of Jupiter, and builds a mosque on the site.',
          'Byzantine craftsmen cover its walls with mosaics of rivers, trees and palaces in green and gold, without a single living figure. Arabic is made the language of government from the Atlantic to Central Asia.',
        ],
      },
      {
        id: 'bede',
        hero: {
          file: 'bede.webp',
          alt: 'A page of medieval Latin with a large red and blue decorated initial.',
          credit:
            'A manuscript of Bede’s works, reproduced in J. A. Giles’s edition, 1843. Public domain.',
        },
        quote: {
          text: 'The present life of man, O king, seems to me like the swift flight of a sparrow through the hall where you sit at supper in winter. It flies in at one door and immediately out at another.',
          by: 'A counsellor of King Edwin, in Bede’s Ecclesiastical History',
          voice: 'bede.mp3',
        },
        when: '731',
        title: 'Bede finishes his history',
        place: 'Jarrow, Northumbria, England',
        lon: -1.472,
        lat: 54.98,
        text: [
          'A monk who entered the monastery at seven and has scarcely left it completes a history of how the English, pagan settlers of a lost Roman province, became Christian. He names his sources, weighs them, and dates events from the birth of Christ, a habit Europe takes from him.',
          'The twin monasteries of Wearmouth and Jarrow hold one of the best libraries north of the Alps, and send out the missionaries and scholars who carry learning back to the continent.',
        ],
      },
      {
        id: 'tours',
        hero: {
          file: 'tours.webp',
          alt: 'Charles Martel on horseback leads the Franks against the charging Arab cavalry.',
          credit:
            'The battle of Poitiers, by Charles de Steuben, 1837. Public domain.',
        },
        quote: {
          text: 'The men of the north stood as motionless as a wall, holding together like a glacier in the cold regions, and in the blink of an eye annihilated the Arabs with the sword.',
          by: 'A Christian chronicler in Muslim Spain, 754',
          voice: 'tours.mp3',
        },
        when: '732',
        title: 'Charles Martel halts a raid near Tours',
        place: 'Between Tours and Poitiers, France',
        lon: 0.5,
        lat: 46.75,
        text: [
          'A century after the death of Muhammad, Muslim rule runs from the Indus to the Pyrenees. The governor of Spain leads an army north towards the rich shrine of Saint Martin at Tours. Charles, who rules the Franks in the name of a powerless king, meets it with infantry drawn up on rising ground.',
          'The governor is killed and his army withdraws in the night. Charles is given the name Martel, the Hammer. His grandson Charlemagne will be crowned emperor.',
        ],
      },
      {
        id: 'li-bai',
        hero: {
          file: 'li-bai.webp',
          alt: 'A painted portrait of Li Bai in a white robe and black cap, with a long thin beard, glancing sideways.',
          credit:
            'Li Bai, from an album of portraits of famous Tang officials. Anonymous. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Among the flowers, a jug of wine; I drink alone, no friend at hand. I raise my cup to invite the bright moon; with my shadow we make three.',
          by: 'Li Bai, ‘Drinking Alone Beneath the Moon’',
          voice: 'li-bai.mp3',
        },
        when: 'c. 744',
        title: 'Li Bai and the poets of the Tang',
        place: 'Caishi, on the Yangtze, China',
        lon: 118.47,
        lat: 31.64,
        text: [
          'Under the Tang, writing verse is part of the examination for office, and every educated person does it. Some fifty thousand poems survive from these three centuries. Li Bai, a wanderer and drinker dismissed from court, is counted with his friend Du Fu as the greatest of their makers.',
          'Legend says he drowned at Caishi, leaning from a boat to embrace the moon’s reflection. Chinese children still learn his poems before they can read.',
        ],
      },
      {
        id: 'tikal',
        hero: {
          file: 'tikal.webp',
          alt: 'Forest canopy seen from high on a temple, with the stone roof-comb of another pyramid rising above the trees.',
          credit:
            'Tikal, from the Great Temple. Photo: Alfred Maudslay, 1899, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This is the account of how all was in suspense, all calm, in silence; all motionless, still, and the expanse of the sky was empty.',
          by: 'Popol Vuh, the Maya book of creation, written down eight centuries later',
          voice: 'tikal.mp3',
        },
        when: 'c. 750',
        title: 'Tikal at the Maya peak',
        place: 'Tikal, Guatemala',
        lon: -89.62,
        lat: 17.22,
        text: [
          'Temple pyramids rise above the rainforest canopy in one of dozens of rival Maya city-states. Scribes record the deeds of kings in a full writing system.',
          'Maya astronomers track Venus and predict eclipses, and their mathematics uses a symbol for zero. Within two centuries most southern lowland cities are abandoned, though Maya people and languages live on.',
        ],
      },
      {
        id: 'nara',
        hero: {
          file: 'nara.webp',
          alt: 'A colossal bronze Buddha with a raised palm, seated before a golden halo of small Buddhas.',
          credit:
            'The Great Buddha of Tōdai-ji, Nara. Photo: Balon Greyjoy, CC0.',
        },
        quote: {
          text: 'It is we who possess the wealth of the land; it is we who possess all power in the land. With this wealth and power at our command, we have resolved to create this venerable object of worship.',
          by: 'Emperor Shomu, edict of 743',
          voice: 'nara.mp3',
        },
        when: '752',
        title: 'The Great Buddha of Nara',
        place: 'Nara, Japan',
        lon: 135.84,
        lat: 34.689,
        text: [
          'After years of smallpox, famine and revolt, Emperor Shomu orders a bronze Buddha fifteen metres high for his capital, and asks every subject to give at least a twig or a handful of earth. Casting it takes most of the country’s copper. An Indian monk paints in the eyes before ten thousand clergy and envoys.',
          'The emperor’s treasures, given to the temple by his widow, include glass from Persia and lutes from Central Asia: the far end of the Silk Road. The hall that shelters the figure is still among the largest wooden buildings on Earth.',
        ],
      },
      {
        id: 'an-lushan',
        hero: {
          file: 'an-lushan.webp',
          alt: 'A painted landscape of blue and green peaks, with a small party of riders crossing a bridge below.',
          credit:
            'Emperor Minghuang’s Journey to Shu, by Qiu Ying, sixteenth century. Freer Gallery of Art. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The nation is shattered; hills and rivers remain. Spring in the city: grass and trees grow deep.',
          by: 'Du Fu, ‘Spring View’',
          voice: 'an-lushan.mp3',
        },
        when: '755',
        title: 'An Lushan’s rebellion',
        place: 'Mawei, Shaanxi, China',
        lon: 108.48,
        lat: 34.3,
        text: [
          'An Lushan, a frontier general of Sogdian and Turkic birth and a favourite at court, marches on the capital with 150,000 men. The aged emperor flees west; at the post station of Mawei his guards refuse to go on until his beloved consort Yang Guifei is strangled.',
          'The war lasts eight years. The census counts fifty-three million people before it and seventeen million after, most of the loss being households that officials can no longer find. The Tang survives another century and a half, but never as it was.',
        ],
      },
      {
        id: 'lu-yu',
        hero: {
          file: 'lu-yu.webp',
          alt: 'Court ladies sit round a large table, drinking from bowls while others play instruments.',
          credit:
            'A Palace Concert, anonymous, Tang dynasty: court ladies with tea and music. National Palace Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Tea is a fine tree of the south. It may be one or two feet tall, or as much as several tens of feet.',
          by: 'Lu Yu, The Classic of Tea',
          voice: 'lu-yu.mp3',
        },
        when: 'c. 760',
        title: 'Lu Yu writes the Classic of Tea',
        place: 'Huzhou, Zhejiang, China',
        lon: 120.1,
        lat: 30.87,
        text: [
          'Lu Yu, an orphan raised in a monastery, settles in the hills near Huzhou and writes the first book about tea: where it grows, how to pick and roast it, which water to use, and the twenty-four utensils needed to do it properly.',
          'Tea has been a southern medicine and a monks’ aid to wakefulness; in his lifetime it becomes the drink of the whole country, and the government soon taxes it. From China the habit spreads to Japan, Tibet, Russia and, much later, Britain.',
        ],
      },
      {
        id: 'baghdad',
        hero: {
          file: 'baghdad.webp',
          alt: 'Scholars in turbans sit reading and talking in a library, its arched shelves stacked with books.',
          credit:
            'A library, from al-Hariri’s Maqamat, painted by Yahya al-Wasiti in Baghdad, 1237. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This is the Tigris; there is no obstacle between us and China. Everything on the sea can come to us on it.',
          by: 'The caliph al-Mansur, as al-Tabari reports him',
          voice: 'baghdad.mp3',
        },
        when: '762',
        title: 'Baghdad is founded',
        place: 'Baghdad, Iraq',
        lon: 44.4,
        lat: 33.34,
        text: [
          'The Abbasid caliph al-Mansur builds a round city on the Tigris. It quickly becomes a centre of trade and of learning.',
          'Scholars there translate Greek, Persian and Indian works into Arabic and extend them. Algebra takes its name from a book written in Baghdad by al-Khwarizmi, whose own name gives us the word algorithm.',
        ],
      },
      {
        id: 'lindisfarne',
        hero: {
          file: 'lindisfarne.webp',
          alt: 'An intricately decorated page of knotwork, spirals and birds forming the Greek letters chi and rho.',
          credit:
            'The Chi-Rho page of the Lindisfarne Gospels, about 700. British Library, public domain.',
        },
        quote: {
          text: 'Never before has such terror appeared in Britain as we have now suffered from a pagan race, nor was it thought that such an inroad from the sea could be made.',
          by: 'Alcuin of York, letter to the king of Northumbria',
          voice: 'lindisfarne.mp3',
        },
        when: '793',
        title: 'Vikings raid Lindisfarne',
        place: 'Lindisfarne, Northumbria, England',
        lon: -1.8,
        lat: 55.67,
        text: [
          'Ships come out of the North Sea to the island monastery where the bones of Saint Cuthbert lie and a famous gospel book was made. The raiders kill some monks, drown others, carry off the young as slaves, and take the altar plate.',
          'It is the first well-recorded blow of the Viking age. For two and a half centuries Scandinavian crews raid, trade and settle from Ireland to Russia. They found Dublin, Normandy and Kiev, and for a time rule half of England.',
        ],
      },
      {
        id: 'charlemagne',
        hero: {
          file: 'charlemagne.webp',
          alt: 'Charlemagne kneels in red robes before the altar as the pope lowers a crown towards his head.',
          credit:
            'The coronation of Charlemagne, by Friedrich Kaulbach. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'He declared that he would not have set foot in the church that day, although it was a great feast-day, if he could have foreseen the design of the Pope.',
          by: 'Einhard, Life of Charlemagne',
          voice: 'charlemagne.mp3',
        },
        also: ['France', 'Italy'],
        when: '800',
        title: 'Charlemagne is crowned emperor',
        place: 'Aachen, Frankish kingdom (Germany)',
        lon: 6.08,
        lat: 50.78,
        text: [
          'On Christmas Day in Rome, the pope crowns the Frankish king Charlemagne as emperor, reviving a western imperial title that had lapsed three centuries before. He rules from his palace at Aachen.',
          'His court gathers scholars and promotes a clear new handwriting. The lower-case letters you are reading descend from it.',
        ],
      },
      {
        id: 'borobudur',
        hero: {
          file: 'borobudur.webp',
          alt: 'Rows of bell-shaped stone stupas on the upper terraces of Borobudur, with hills behind.',
          credit:
            'The terraces of Borobudur, 1913. Photo: Frank Hurley, public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'All that we are is the result of what we have thought: it is founded on our thoughts, it is made up of our thoughts.',
          by: 'Dhammapada, verses of the Buddha’s teaching',
          voice: 'borobudur.mp3',
        },
        when: 'c. 800',
        title: 'Borobudur is built',
        place: 'Java, Indonesia',
        lon: 110.2,
        lat: -7.61,
        text: [
          'The Sailendra dynasty raises the largest Buddhist monument in the world: a stone mountain of nine terraces, with thousands of relief panels and 504 Buddha statues.',
          'Pilgrims walk upward in a spiral from scenes of daily life to open terraces at the top. The monument shows how far Indian religions had travelled along the sea routes of Asia.',
        ],
      },
      {
        id: 'lhasa-treaty',
        hero: {
          file: 'lhasa-treaty.webp',
          alt: 'An old photograph of a crowd gathered before a whitewashed Tibetan temple front, with a large willow tree at the left.',
          credit:
            'Looking towards the Jokhang, Lhasa, in 1904. Photo: John Claude White. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Tibetans shall be happy in the land of Tibet, and Chinese shall be happy in the land of China.',
          by: 'Treaty inscription of the Tang and Tibetan empires',
          voice: 'lhasa-treaty.mp3',
        },
        when: '823',
        title: 'A peace pillar at Lhasa',
        place: 'Lhasa, Tibet',
        lon: 91.13,
        lat: 29.65,
        text: [
          'For two centuries the Tibetan empire has been the Tang’s strongest rival. Its kings have married Chinese princesses, taken up Buddhism, and in 763 briefly captured Chang’an itself. Now, both exhausted, the two courts swear peace and fix their border.',
          'The treaty is carved in Tibetan and Chinese on a stone pillar that still stands before the Jokhang temple. Both empires fall apart within decades, but the Buddhism planted in these years comes to shape the whole plateau.',
        ],
      },
      {
        id: 'house-of-wisdom',
        hero: {
          file: 'house-of-wisdom.webp',
          alt: 'Two pages of an Arabic manuscript with geometric diagrams in the margins.',
          credit:
            'Al-Khwarizmi’s book on algebra, a later copy in the Bodleian Library, Oxford. Public domain.',
        },
        quote: {
          text: 'A short work on calculating by completion and reduction, confining it to what is easiest and most useful in arithmetic, such as men constantly require in cases of inheritance, lawsuits and trade.',
          by: 'Al-Khwarizmi, preface to his Algebra',
          voice: 'house-of-wisdom.mp3',
        },
        when: 'c. 830',
        title: 'Algebra in the House of Wisdom',
        place: 'Baghdad, Iraq',
        lon: 44.37,
        lat: 33.35,
        text: [
          'The Abbasid caliphs pay for the science and philosophy of the Greeks, Persians and Indians to be put into Arabic. Whole libraries are translated, often by Syriac-speaking Christians, on paper, which Baghdad has learnt to make from China.',
          'A scholar from Central Asia, al-Khwarizmi, writes a handbook on solving equations whose title gives us the word algebra; his name gives us algorithm. Another of his books teaches reckoning with the Indian numerals. Baghdad’s scholars measure the Earth, chart the stars and write the medicine Europe will study.',
        ],
      },
      {
        id: 'gunpowder',
        hero: {
          file: 'gunpowder.webp',
          alt: 'A silk banner painting: demons surround a meditating Buddha, one pointing a tube that spouts flame, another holding a smoking bomb.',
          credit:
            'Demons with a fire lance and a grenade, the earliest known picture of gunpowder weapons. Banner from Dunhuang, tenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Some have heated together sulphur, realgar and saltpetre with honey. Smoke and flames result, so that their hands and faces have been burnt, and even the whole house burned down.',
          by: 'Daoist alchemical handbook, ninth century',
          voice: 'gunpowder.mp3',
        },
        when: 'c. 850',
        title: 'Alchemists stumble on gunpowder',
        place: 'Zhongnan mountains, Shaanxi, China',
        lon: 108.8,
        lat: 33.95,
        text: [
          'Daoist adepts searching for a drug of immortality have long experimented with saltpetre and sulphur. A handbook of their craft lists thirty-five mixtures too dangerous to try, and this is one of them. They call it fire-drug, which is still the Chinese word for gunpowder.',
          'Within two centuries Song armies are using it in fire arrows, bombs and flame-throwing lances, and a military manual of 1044 prints the first recipes. The Mongol wars carry the secret west, where it brings down castles and the knights who lived in them.',
        ],
      },
      {
        id: 'fez',
        hero: {
          file: 'fez.webp',
          alt: 'A courtyard of white arcades and green tiled roofs, with a carved wooden pavilion over a fountain.',
          credit:
            'The courtyard of al-Qarawiyyin, Fez. Photo: Khonsali, public domain.',
        },
        quote: {
          text: 'A world it is to see how large, how populous, how well-fortified and walled this city is.',
          by: 'Leo Africanus, who studied there about 1500',
          voice: 'fez.mp3',
        },
        when: '859',
        title: 'A mosque school at Fez',
        place: 'Fez, Morocco',
        lon: -4.973,
        lat: 34.064,
        text: [
          'Fatima al-Fihri, daughter of a rich merchant among the refugees from Kairouan in Tunisia, spends her inheritance on a mosque for her quarter of the young city of Fez. Teaching begins in its courtyard and grows into a college of law, grammar, astronomy and medicine.',
          'Al-Qarawiyyin is often called the oldest university still in being. Fez becomes the learned capital of the Muslim west, linked by caravan to the gold of West Africa and by scholarship to Córdoba and Cairo.',
        ],
      },
      {
        id: 'novgorod',
        hero: {
          file: 'novgorod.webp',
          alt: 'Norse warriors in mail stand beside their ship as Slav elders in fur coats come to meet them.',
          credit:
            'The Varangians, by Viktor Vasnetsov. Public domain.',
        },
        quote: {
          text: 'Our land is great and rich, but there is no order in it. Come to rule and reign over us.',
          by: 'The Primary Chronicle',
          voice: 'novgorod.mp3',
        },
        when: '862',
        title: 'The Rus come to Novgorod',
        place: 'Novgorod, Russia',
        lon: 31.27,
        lat: 58.52,
        text: [
          'Scandinavian traders and raiders, called Rus, travel the rivers of the eastern forests, carrying furs and slaves to Constantinople and Baghdad. The chronicle written by monks in Kiev long afterwards says that the quarrelling Slav and Finnic tribes of the north invited one of them, Rurik, to rule.',
          'His successors move south to Kiev and in 988 take Christianity from the Byzantines. Novgorod grows rich on the fur trade as a city that hires and dismisses its own princes. Rurik’s line rules in Russia until 1598.',
        ],
      },
      {
        id: 'diamond-sutra',
        hero: {
          file: 'diamond-sutra.webp',
          alt: 'A printed scroll: the Buddha preaching to a crowd of monks and guardians, beside columns of printed text.',
          credit:
            'Frontispiece of the Diamond Sutra of 868, British Library. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Reverently made for universal free distribution by Wang Jie on behalf of his two parents, on the fifteenth day of the fourth month of the ninth year of Xiantong.',
          by: 'Colophon of the Diamond Sutra',
          voice: 'diamond-sutra.mp3',
        },
        when: '868',
        title: 'The Diamond Sutra is printed',
        place: 'Dunhuang, Gansu, China',
        lon: 94.8,
        lat: 40.04,
        text: [
          'A scroll five metres long is printed from carved wooden blocks: a fine picture of the Buddha preaching, then the text of a sermon on the emptiness of all things. The man who paid for it gives the exact date, which makes it the oldest dated printed book in the world.',
          'Its skill shows that printing is already an old craft in China. Around the year 1000 the scroll is sealed with forty thousand others in a cave near the oasis of Dunhuang, and it lies there in the dry dark for nine hundred years.',
        ],
      },
      {
        id: 'huang-chao',
        hero: {
          file: 'huang-chao.webp',
          alt: 'A bearded rider in a pale coat on a white horse leads a black horse beside him, painted on silk.',
          credit:
            'Groom with two horses, attributed to Han Gan, Tang dynasty. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Its fragrance, rising in ranks to heaven, will fill all Chang’an, and the whole city will be clad in armour of gold.',
          by: 'Huang Chao, ‘On the Chrysanthemum, After Failing the Examination’',
          voice: 'huang-chao.mp3',
        },
        when: '875',
        title: 'Huang Chao’s revolt',
        place: 'Caozhou (Heze), Shandong, China',
        lon: 115.48,
        lat: 35.24,
        text: [
          'Huang Chao, a salt smuggler who has failed the examinations, joins a rising in a year of drought and locusts and ends up leading it. His army marches the length of China, sacks the foreign merchants’ quarter of Guangzhou, and in 881 takes Chang’an.',
          'He is driven out and killed, but the great families of the capital are slaughtered and the city is left a ruin; it is never a capital again. The Tang lingers until 907, when one of Huang Chao’s former officers ends it.',
        ],
      },
      {
        id: 'thingvellir',
        hero: {
          file: 'thingvellir.webp',
          alt: 'Men on horseback and on foot gather beneath a great wall of rock beside a lake.',
          credit:
            'The Althing in session, by W. G. Collingwood, about 1897. Public domain.',
        },
        quote: {
          text: 'With law shall our land be built up, but with lawlessness laid waste.',
          by: 'Njál’s Saga',
          voice: 'thingvellir.mp3',
        },
        when: '930',
        title: 'Iceland’s assembly meets',
        place: 'Thingvellir, Iceland',
        lon: -21.12,
        lat: 64.26,
        text: [
          'Norse settlers, many leaving Norway to escape a king, have taken the habitable edges of an empty island in the North Atlantic. They have no king and want none. Each midsummer the free farmers ride to a rift valley of lava and water, where chieftains make law and settle disputes.',
          'A Lawspeaker recites a third of the laws from memory each year from a rock. The Althing has no means of enforcing its judgments, which is the matter of many sagas. It is the oldest parliament still in existence.',
        ],
      },
      {
        id: 'song-founding',
        hero: {
          file: 'song-founding.webp',
          alt: 'The head and shoulders of a heavy-faced man with a moustache, in a white robe and a black cap with long stiff wings.',
          credit:
            'Emperor Taizu of Song, anonymous court portrait. National Palace Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'How can I let another man snore beside my bed?',
          by: 'Zhao Kuangyin, Emperor Taizu of Song',
          voice: 'song-founding.mp3',
        },
        when: '960',
        title: 'A yellow robe at Chenqiao',
        place: 'Chenqiao, Henan, China',
        lon: 114.5,
        lat: 34.98,
        text: [
          'After the Tang, north China passes through five short dynasties in fifty-three years, each founded by a general. At a post station outside Kaifeng, officers wake their commander Zhao Kuangyin, throw a yellow imperial robe over him, and hail him emperor.',
          'He breaks the pattern. Over wine he talks his own generals into retiring with rich estates, and puts armies under civil officials chosen by examination. His Song dynasty is weak in war, but its three centuries are among the most inventive in history.',
        ],
      },
      {
        id: 'cordoba',
        hero: {
          file: 'cordoba.webp',
          alt: 'A forest of columns and double arches stretches away inside the mosque of Córdoba.',
          credit:
            'Inside the mosque-cathedral of Córdoba, 1860s. Photo: J. Laurent, public domain.',
        },
        quote: {
          text: 'The brilliant ornament of the world shone in the west. Córdoba was its name, and it was wealthy and famous and known for its pleasures and resplendent in all things.',
          by: 'Hrotsvitha of Gandersheim, Saxon nun and poet',
          voice: 'cordoba.mp3',
        },
        when: 'c. 961',
        title: 'Córdoba, ornament of the world',
        place: 'Córdoba, al-Andalus (Spain)',
        lon: -4.779,
        lat: 37.879,
        text: [
          'An Umayyad prince who escaped the massacre of his family in Syria has made Muslim Spain an independent realm, and his descendants now call themselves caliphs. Their capital has perhaps a quarter of a million people, paved and lamplit streets, hundreds of baths, and a mosque whose forest of striped arches is enlarged by each ruler.',
          'The caliph’s library is said to hold four hundred thousand volumes. Muslims, Christians and Jews serve at court. Through Spain, paper, sugar, oranges, Arabic numerals and Greek philosophy pass to the rest of Europe.',
        ],
      },
      {
        id: 'al-azhar',
        hero: {
          file: 'al-azhar.webp',
          alt: 'The arcaded courtyard of al-Azhar, with minarets rising above it.',
          credit:
            'The courtyard of al-Azhar, Cairo, nineteenth-century photograph. Public domain.',
        },
        quote: {
          text: 'What one can imagine always surpasses what one sees, because of the scope of the imagination, except Cairo, because it surpasses anything one can imagine.',
          by: 'Ibn Khaldun, who came to teach there four centuries later',
          voice: 'al-azhar.mp3',
        },
        when: '970',
        title: 'Cairo and al-Azhar are founded',
        place: 'Cairo, Egypt',
        lon: 31.262,
        lat: 30.046,
        text: [
          'The Fatimids, a Shia dynasty from Tunisia, conquer Egypt and lay out a walled palace-city north of Fustat. They name it al-Qahira, the Victorious. Its chief mosque, al-Azhar, soon has paid teachers and students living in its courts.',
          'Cairo becomes the largest city west of China, the hinge of trade between the Mediterranean and the Indian Ocean. Al-Azhar, later Sunni, is still teaching after more than a thousand years.',
        ],
      },
      {
        id: 'kyiv-988',
        hero: {
          file: 'kyiv-988.webp',
          alt: 'Prince Volodymyr, arms raised beneath a great cross, as crowds are baptised under rays of light.',
          credit:
            'The baptism of Rus, by Viktor Vasnetsov. Photo: Pierre André Leclercq, public domain.',
        },
        quote: {
          text: 'We knew not whether we were in heaven or on earth. For on earth there is no such splendour or such beauty, and we are at a loss how to describe it.',
          by: 'Volodymyr’s envoys, on the worship in Hagia Sophia, in the Primary Chronicle',
          voice: 'kyiv-988.mp3',
        },
        when: '988',
        title: 'The baptism of Rus',
        place: 'Kyiv, Ukraine',
        lon: 30.52,
        lat: 50.45,
        text: [
          'Volodymyr, prince of Kyiv, rules the river road from the Baltic to the Black Sea and a mixed people of Slavs and Scandinavians. The chronicle tells that he sent envoys to examine the faiths of his neighbours: Islam, Judaism, Latin Christianity and the Greek church of Constantinople.',
          'He chooses the Greek, marries the emperor’s sister, has the idols thrown in the Dnieper and the people of Kyiv baptised in it. Ukraine, Belarus and Russia take from Byzantium their church, their alphabet and their art.',
        ],
      },
    ],
  },
  {
    id: 'horse-and-sail',
    name: 'Horse and sail',
    span: '1000 – 1450',
    summary:
      'Mongol riders join Eurasia into one network, and sailors cross the Indian Ocean, the Atlantic and the Pacific. Goods and ideas move along these routes, and so does plague.',
    events: [
      {
        id: 'vinland',
        hero: {
          file: 'vinland.webp',
          alt: 'A Norse chieftain in a yellow tunic stands at the prow of a ship in rough sea, pointing to land.',
          credit:
            'Leiv Eiriksson discovering America, by Christian Krohg, 1893. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'There was no lack of salmon in the river or the lake, bigger salmon than they had ever seen. The country seemed to them so kind that no winter fodder would be needed.',
          by: 'Saga of the Greenlanders',
          voice: 'vinland.mp3',
        },
        also: ['Greenland', 'Iceland', 'Norway'],
        when: 'c. 1000',
        title: 'Norse sailors reach North America',
        place: 'L’Anse aux Meadows, Newfoundland',
        lon: -55.53,
        lat: 51.6,
        text: [
          'Sailing west from Greenland, Norse voyagers build turf-walled halls on the northern tip of Newfoundland. Tree-ring evidence shows they were cutting wood there in the year 1021.',
          'The settlement lasts only a few years and leaves no lasting link between the continents. That would take another five centuries.',
        ],
      },
      {
        id: 'chichen-itza',
        hero: {
          file: 'chichen-itza.webp',
          alt: 'A stepped pyramid half hidden by trees, with a carved serpent head at its foot.',
          credit:
            'El Castillo, Chichen Itza, by Frederick Catherwood, 1843. Public domain.',
        },
        quote: {
          text: 'Into this well they had the custom of throwing men alive as a sacrifice to the gods in times of drought, and they believed that they did not die, though they never saw them again.',
          by: 'Diego de Landa, Spanish bishop of Yucatán, 1566',
          voice: 'chichen-itza.mp3',
        },
        when: 'c. 1000',
        title: 'Chichen Itza rules Yucatán',
        place: 'Chichen Itza, Yucatán, Mexico',
        lon: -88.568,
        lat: 20.683,
        text: [
          'The Maya cities of the southern forests have been abandoned after drought and war. In the dry north of the peninsula a new capital grows beside two great natural wells. Its pyramid has ninety-one steps on each of four sides; at the equinox the afternoon shadow runs down the stair like a serpent.',
          'A round tower is aligned on Venus, and the ball court is the largest in the Americas. Offerings of jade, gold and people are thrown into the sacred well, to which pilgrims still come when the Spanish arrive.',
        ],
      },
      {
        id: 'genji',
        hero: {
          file: 'genji.webp',
          alt: 'A painted scroll scene of a courtier and ladies in a palace room, seen from above through the roof.',
          credit:
            'From a Tale of Genji handscroll, thirteenth century. Public domain.',
        },
        quote: {
          text: 'Again and again something in one’s own life, or in that around one, will seem so important that one cannot bear to let it pass into oblivion.',
          by: 'Murasaki Shikibu, The Tale of Genji',
          voice: 'genji.mp3',
        },
        when: 'c. 1008',
        title: 'The Tale of Genji',
        place: 'Heian-kyo (Kyoto), Japan',
        lon: 135.76,
        lat: 35.02,
        text: [
          'The court at Kyoto has stopped sending embassies to China and turned inward. Its nobles judge one another by handwriting, the blending of incense and the layering of coloured robes. Men write in Chinese; women, in a new script that fits spoken Japanese, write diaries, poems and stories.',
          'A lady-in-waiting known as Murasaki Shikibu writes the life and loves of a prince, and of his descendants, in fifty-four chapters and some eight hundred poems. It is often called the first novel.',
        ],
      },
      {
        id: 'thanjavur',
        hero: {
          file: 'thanjavur.webp',
          alt: 'The carved gateway of the Brihadeeswara temple, lit up at night.',
          credit:
            'The Brihadeeswara temple, Thanjavur. Photo: RENUKANSIHQ, CC0.',
        },
        quote: {
          text: 'Let the gifts made by us, those made by our elder sister, those made by our wives, and those made by other donors be engraved on stone on the sacred shrine.',
          by: 'Rajaraja I, inscription on the temple base',
          voice: 'thanjavur.mp3',
        },
        when: '1010',
        title: 'The Cholas raise the great temple',
        place: 'Thanjavur, Tamil Nadu, India',
        lon: 79.13,
        lat: 10.78,
        text: [
          'Rajaraja Chola, whose fleets have taken Sri Lanka and the Maldives, builds a temple to Shiva at his capital. Its granite tower rises sixty-six metres, capped by a block of some eighty tonnes, and is the tallest building in India.',
          'The walls carry a record of every gift, lamp, dancer and accountant the temple supports. Under his son the Chola navy crosses the Bay of Bengal to raid the ports of Sumatra and Malaya, and Tamil merchants trade from Arabia to China.',
        ],
      },
      {
        id: 'ferdowsi',
        hero: {
          file: 'ferdowsi.webp',
          alt: 'A Persian miniature of a prince proving his archery before a court, framed by columns of verse.',
          credit:
            'From the Shahnama of Shah Tahmasp, about 1525. Metropolitan Museum of Art, CC0.',
        },
        quote: {
          text: 'I have suffered much in these thirty years; I have revived Persia with my Persian verse. I shall not die, for I have sown the seeds of speech.',
          by: 'Ferdowsi, Shahnameh',
          voice: 'ferdowsi.mp3',
        },
        when: '1010',
        title: 'Ferdowsi completes the Book of Kings',
        place: 'Tus, Khorasan, Iran',
        lon: 59.52,
        lat: 36.49,
        text: [
          'Three and a half centuries after Arab armies ended the Sasanian empire, Persians are Muslims and write in Arabic script. A landowner at Tus, Ferdowsi, spends thirty years turning the old legends and chronicles of Iran’s kings into fifty thousand rhymed couplets, using as few Arabic words as he can.',
          'The sultan he offers it to pays him poorly, the story goes, and he dies bitter. His poem fixes the Persian language, and is recited from Anatolia to India for a thousand years.',
        ],
      },
      {
        id: 'jiaozi',
        hero: {
          file: 'jiaozi.webp',
          alt: 'An upright sheet printed in black from a block: rows of round coins above, a panel of text, and a scene of men carrying sacks below.',
          credit:
            'Print from a Northern Song plate for paper money. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'All these pieces of paper are issued with as much solemnity and authority as if they were of pure gold or silver.',
          by: 'Marco Polo, on the paper money he saw in China',
          voice: 'jiaozi.mp3',
        },
        when: '1024',
        title: 'The state prints paper money',
        place: 'Chengdu, Sichuan, China',
        lon: 104.07,
        lat: 30.66,
        text: [
          'Sichuan’s coins are made of iron, and a bolt of silk costs more of them than a person can carry. Chengdu merchants have taken to leaving their coin on deposit and trading the receipts. When some of them fail, the government takes over and prints the notes itself.',
          'These jiaozi are the world’s first government paper money. Later dynasties learn how easy it is to print too much, and China knows inflation centuries before Europe has banknotes at all.',
        ],
      },
      {
        id: 'avicenna',
        hero: {
          file: 'avicenna.webp',
          alt: 'A page of Arabic script from Avicenna’s Canon, with a decorated heading.',
          credit:
            'A copy of Avicenna’s Canon of Medicine, made in 1597. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Medicine is the science by which we learn the various states of the human body, in health and when not in health, and the means by which health is likely to be lost and, when lost, is likely to be restored.',
          by: 'Ibn Sina, the Canon of Medicine, opening',
          voice: 'avicenna.mp3',
        },
        when: '1025',
        title: 'Avicenna’s Canon of Medicine',
        place: 'Hamadan, Iran',
        lon: 48.51,
        lat: 34.8,
        text: [
          'Ibn Sina, known in Europe as Avicenna, has been a court physician since his teens and a minister, prisoner and fugitive since. Moving between the cities of Iran he completes a medical encyclopaedia of a million words: anatomy, diagnosis, some seven hundred drugs, and rules for testing them.',
          'It orders all that the Greeks and Arabs knew of medicine into one system. Translated into Latin, it is the standard textbook in European universities until the seventeenth century.',
        ],
      },
      {
        id: 'bi-sheng',
        hero: {
          file: 'bi-sheng.webp',
          alt: 'Ink painting of a crowded arched bridge over a river, with boats, stalls and shops.',
          credit:
            'Zhang Zeduan, Along the River During the Qingming Festival (detail), early 12th century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'To print only two or three copies, this method is neither simple nor easy. But to print hundreds or thousands, it is marvellously fast.',
          by: 'Shen Kuo, Dream Pool Essays, c. 1088',
          voice: 'bi-sheng.mp3',
        },
        when: 'c. 1040',
        title: 'Bi Sheng invents movable type',
        place: 'Kaifeng, Song China',
        lon: 114.31,
        lat: 34.8,
        text: [
          'A craftsman named Bi Sheng makes individual characters of baked clay that can be set, printed and reused. Song China is also using paper money, the compass and gunpowder.',
          'Its capital Kaifeng is a commercial city of around a million people, with restaurants and markets open late into the night.',
        ],
      },
      {
        id: 'hastings',
        hero: {
          file: 'hastings.webp',
          alt: 'Embroidered Norman horsemen cut down English soldiers beneath the Latin words “Harold the king is killed”.',
          credit:
            'The death of Harold, Bayeux Tapestry, 1070s. Public domain.',
        },
        quote: {
          text: 'There was slain King Harold, and Leofwine his brother, and Earl Gyrth his brother, and many good men, and the French had possession of the place of slaughter.',
          by: 'The Anglo-Saxon Chronicle',
          voice: 'hastings.mp3',
        },
        when: '1066',
        title: 'The Norman conquest',
        place: 'Battle, Sussex, England',
        lon: 0.487,
        lat: 50.914,
        text: [
          'King Harold has just marched north and destroyed a Norwegian invasion when William, duke of Normandy, lands on the south coast. Harold marches back. His shield wall holds a ridge all day against archers and mounted knights, and breaks near dusk when he is killed.',
          'William is crowned at Christmas. Within twenty years almost every English lord and bishop has been replaced by a Frenchman; castles stand in every county, and French words pour into English. The kingdom is tied to the continent for four centuries.',
        ],
      },
      {
        id: 'khayyam',
        hero: {
          file: 'khayyam.webp',
          alt: 'A page of FitzGerald’s English quatrains in a decorated border.',
          credit:
            'FitzGerald’s Rubaiyat of Omar Khayyam, edition illustrated by Edmund Dulac, 1909. Public domain.',
        },
        quote: {
          text: 'The Moving Finger writes; and, having writ, moves on: nor all thy piety nor wit shall lure it back to cancel half a line, nor all thy tears wash out a word of it.',
          by: 'Omar Khayyam, in Edward FitzGerald’s free English version',
          voice: 'khayyam.mp3',
        },
        when: '1079',
        title: 'Omar Khayyam reforms the calendar',
        place: 'Isfahan, Iran',
        lon: 51.66,
        lat: 32.67,
        text: [
          'The Seljuk sultan gathers astronomers at an observatory in Isfahan to correct the calendar. Their leader, Omar Khayyam of Nishapur, measures the year at 365.2422 days and designs a calendar more accurate than the one Europe will adopt five centuries later. Iran still uses its descendant.',
          'Khayyam also classifies cubic equations and solves them with intersecting curves. The sceptical four-line poems that carry his name round the world in English are a sideline, and how many are his is uncertain.',
        ],
      },
      {
        id: 'su-shi',
        hero: {
          file: 'su-shi.webp',
          alt: 'A round fan painting: a small boat with a few figures drifts beneath a dark cliff and leaning pines.',
          credit:
            'Illustration of Su Shi’s Second Ode on the Red Cliff, anonymous fan painting. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Only the clear breeze on the river and the bright moon between the hills are ours to take without hindrance and to use without end.',
          by: 'Su Shi, ‘Ode on the Red Cliff’',
          voice: 'su-shi.mp3',
        },
        when: '1082',
        title: 'Su Shi at the Red Cliff',
        place: 'Huangzhou, Hubei, China',
        lon: 114.87,
        lat: 30.45,
        text: [
          'Su Shi, the most gifted writer of the Song, has mocked the government’s reforms in verse, been tried for it, and been banished to a small river town. He farms a plot on the eastern slope, takes its name, Dongpo, as his own, and goes boating with friends beneath a cliff he takes for the old battlefield.',
          'The two odes he writes there, on how brief a life is and how little that matters, are among the best-loved prose in Chinese. So are his poems, his calligraphy, and a dish of braised pork that bears his name.',
        ],
      },
      {
        id: 'compass',
        hero: {
          file: 'compass.webp',
          alt: 'A round black lacquer disc covered in rings of tiny gold characters, with a small magnetic needle under glass at its centre.',
          credit:
            'A Chinese geomancer’s compass, Whipple Museum, Cambridge. Photo: Marsupium, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Magicians rub the point of a needle with lodestone, and then it is able to point south. But it always inclines slightly to the east, and does not point directly south.',
          by: 'Shen Kuo, Dream Pool Essays',
          voice: 'compass.mp3',
        },
        when: '1088',
        title: 'Shen Kuo describes the compass',
        place: 'Runzhou (Zhenjiang), China',
        lon: 119.45,
        lat: 32.2,
        text: [
          'Retired to his garden at Dream Brook, the official Shen Kuo writes down what he has learned in a life of surveying, astronomy and war. Among some six hundred notes is the first clear account of a magnetised needle, and of the fact that it does not point quite true.',
          'Geomancers have used the needle to site graves and houses. Within a generation Chinese pilots are steering by it in fog, and before 1200 it is in use on Arab and European ships.',
        ],
      },
      {
        id: 'alamut',
        hero: {
          file: 'alamut.webp',
          alt: 'A rocky crag topped by ruined walls under scaffolding, against a clear sky.',
          credit:
            'The rock of Alamut today. Photo: ImanFakhri, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'He had caused a certain valley between two mountains to be enclosed, and had turned it into a garden, the largest and most beautiful that ever was seen.',
          by: 'Marco Polo, repeating the legend two centuries later',
          voice: 'alamut.mp3',
        },
        when: '1090',
        title: 'The Assassins take Alamut',
        place: 'Alamut, Alborz mountains, Iran',
        lon: 50.586,
        lat: 36.445,
        text: [
          'Hasan-i Sabbah, a missionary of the Ismaili branch of Shia Islam, gets possession of a castle on a rock in the mountains south of the Caspian. From it he builds a scattered state of fortresses that no army can afford to besiege.',
          'Too few to fight battles, his followers kill selected enemies instead: viziers, princes, two caliphs, in public and at the cost of their own lives. Their name passes into European languages as the word for a political killer. The Mongols take Alamut in 1256 and burn its library.',
        ],
      },
      {
        id: 'clermont',
        hero: {
          file: 'clermont.webp',
          alt: 'A medieval miniature of the pope arriving on horseback and preaching from a pulpit to churchmen.',
          credit:
            'Urban II at Clermont, from a fourteenth-century Roman de Godefroi de Bouillon. Public domain.',
        },
        quote: {
          text: 'Let those who have long been robbers now be soldiers of Christ. Let those who once fought against brothers and relatives now rightly fight against barbarians.',
          by: 'Pope Urban II, as Fulcher of Chartres heard him',
          voice: 'clermont.mp3',
        },
        when: '1095',
        title: 'The First Crusade is preached',
        place: 'Clermont, Auvergne, France',
        lon: 3.087,
        lat: 45.777,
        text: [
          'The Byzantine emperor, pressed by the Seljuk Turks, asks the pope for soldiers. In a field outside Clermont, Urban II goes much further: he calls on the knights of France to stop fighting each other, march east and take Jerusalem, and promises them remission of their sins.',
          'Perhaps a hundred thousand people set out. Three years later the survivors storm Jerusalem and massacre its people. Crusading remains part of European life for four centuries, and is turned on pagans, heretics and Jews as well as Muslims.',
        ],
      },
      {
        id: 'cahokia',
        hero: {
          file: 'cahokia.webp',
          alt: 'A broad grassy earthen mound with a long stair running up its face.',
          credit:
            'Monks Mound at Cahokia today. Photo: Ethajek, public domain.',
        },
        quote: {
          text: 'I was struck with a degree of astonishment, not unlike that which is experienced in contemplating the Egyptian pyramids. What a stupendous pile of earth!',
          by: 'Henry Brackenridge, visiting the abandoned mounds in 1811',
          voice: 'cahokia.mp3',
        },
        when: 'c. 1100',
        title: 'Cahokia, city of mounds',
        place: 'Cahokia, Illinois, United States',
        lon: -90.06,
        lat: 38.66,
        text: [
          'Where the Missouri joins the Mississippi, farmers who grow maize build a city of some fifteen thousand people, as large as London at the time. They raise more than a hundred earthen mounds, basket-load by basket-load. The greatest covers six hectares and stands thirty metres high, with a chief’s hall on its summit.',
          'A ring of tall posts marks the solstices. Shell from the Gulf and copper from the Great Lakes are traded here. By 1350 the city is empty, perhaps through flood, drought and exhausted woods, and the Europeans who come later doubt that Indians built it.',
        ],
      },
      {
        id: 'qingming',
        hero: {
          file: 'qingming.webp',
          alt: 'A crowded wooden arch bridge over a river, a barge passing beneath with its mast lowered, and streets of shops on both banks.',
          credit:
            'Along the River During the Qingming Festival (detail), by Zhang Zeduan, twelfth century. Palace Museum, Beijing. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Wherever one looked there were green pavilions and painted halls, embroidered doors and pearl blinds. Carved carriages vied for a place in the Heavenly Avenue.',
          by: 'Meng Yuanlao, Dreams of Splendour of the Eastern Capital',
          voice: 'qingming.mp3',
        },
        when: 'c. 1120',
        title: 'Kaifeng on a spring morning',
        place: 'Bianjing (Kaifeng), China',
        lon: 114.35,
        lat: 34.79,
        text: [
          'The court painter Zhang Zeduan unrolls the Song capital on five metres of silk: grain barges fighting the current under a wooden rainbow bridge, camel trains, wine shops, a fortune-teller, a wheelwright, more than eight hundred people going about their day.',
          'Kaifeng has over a million inhabitants, markets open through the night, and no curfew. A few years after the scroll is painted, Jurchen horsemen from the north take the city and carry off the emperor.',
        ],
      },
      {
        id: 'hangzhou',
        hero: {
          file: 'hangzhou.webp',
          alt: 'An ink painting of a wide misty lake with a pagoda on a wooded headland at the left.',
          credit:
            'West Lake with the Leifeng pagoda, by Li Song, Southern Song dynasty. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Hills beyond green hills, towers beyond towers; when will the song and dance on West Lake cease?',
          by: 'Lin Sheng, lines written on an inn wall in Lin’an',
          voice: 'hangzhou.mp3',
        },
        when: '1138',
        title: 'The Song court settles at Hangzhou',
        place: 'Lin’an (Hangzhou), China',
        lon: 120.15,
        lat: 30.24,
        text: [
          'Driven south of the Yangtze by the Jurchen, the Song court calls Hangzhou its ‘temporary lodging’ and stays for a hundred and forty years. General Yue Fei, who wants to fight his way back north, is recalled and put to death; peace is bought with silver and silk.',
          'The loss of the north turns China towards the sea. Hangzhou becomes the largest and richest city in the world, living on rice, tea, porcelain and ocean trade, and some of its poets cannot forgive it for being so pleasant.',
        ],
      },
      {
        id: 'saint-denis',
        hero: {
          file: 'saint-denis.webp',
          alt: 'Tall windows of jewel-coloured stained glass in the choir of a Gothic church.',
          credit:
            'The choir windows of the basilica of Saint-Denis. Photo: Romainbehar, CC0.',
        },
        quote: {
          text: 'Bright is the noble work; but, being nobly bright, the work should brighten the minds, so that they may travel, through the true lights, to the True Light.',
          by: 'Abbot Suger, verses on the doors of Saint-Denis',
          voice: 'saint-denis.mp3',
        },
        when: '1144',
        title: 'Gothic light at Saint-Denis',
        place: 'Saint-Denis, near Paris, France',
        lon: 2.36,
        lat: 48.936,
        text: [
          'Abbot Suger, minister to two kings, rebuilds the east end of the abbey church where the kings of France are buried. His masons carry the vault on pointed arches and slender ribs, so that the walls between can be opened into tall windows of coloured glass.',
          'The bishops at the consecration go home and begin their own. Within a century the new style has produced Chartres, Reims and Amiens, the tallest buildings yet made, and spreads across Europe. Paris, with its cathedral school growing into a university, becomes the capital of learning.',
        ],
      },
      {
        id: 'toledo',
        hero: {
          file: 'toledo.webp',
          alt: 'A hill city under a dark, stormy green sky, its cathedral and castle above the river.',
          credit:
            'View of Toledo, by El Greco, about 1600. Metropolitan Museum of Art, CC0.',
        },
        quote: {
          text: 'Seeing the abundance of books in Arabic on every subject, and regretting the poverty of the Latins in these things, he learned the Arabic language in order to be able to translate.',
          by: 'The pupils of Gerard of Cremona, on their master',
          voice: 'toledo.mp3',
        },
        when: 'c. 1150',
        title: 'The translators of Toledo',
        place: 'Toledo, Spain',
        lon: -4.024,
        lat: 39.857,
        text: [
          'Toledo, taken from the Muslims by Castile in 1085, keeps its Arabic libraries and its Arabic-speaking Christians and Jews. Scholars come from Italy, England and Germany and work in pairs with local interpreters to put into Latin what the Arabs know.',
          'Through them Europe receives Euclid, Ptolemy, Galen and most of Aristotle, with the commentaries of Avicenna and Averroes, and the algebra of al-Khwarizmi. The new universities at Paris, Oxford and Bologna are built on these books.',
        ],
      },
      {
        id: 'angkor',
        hero: {
          file: 'angkor.webp',
          alt: 'The towers and long galleries of Angkor Wat beyond a causeway, in an early photograph.',
          credit:
            'The north façade of Angkor Wat, 1866. Photo: Émile Gsell, Metropolitan Museum of Art, CC0.',
        },
        quote: {
          text: 'These are the monuments that have caused merchants from overseas to speak so often of “Cambodia the rich and noble”.',
          by: 'Zhou Daguan, Chinese envoy, 1296',
          voice: 'angkor.mp3',
        },
        when: 'c. 1150',
        title: 'Angkor Wat',
        place: 'Angkor, Cambodia',
        lon: 103.867,
        lat: 13.4125,
        text: [
          'The Khmer kings rule most of mainland south-east Asia from a capital of reservoirs and canals that store the monsoon rain for the dry season and feed perhaps three quarters of a million people: the largest city in the world before the industrial age.',
          'Suryavarman II builds a temple to Vishnu and to himself: five towers like lotus buds inside a moat two hundred metres wide, with nearly a kilometre of carved reliefs. It is the largest religious building ever made. Later Buddhist, it has never been abandoned, and stands on Cambodia’s flag.',
        ],
      },
      {
        id: 'zhu-xi',
        hero: {
          file: 'zhu-xi.webp',
          alt: 'A painted portrait of an elderly scholar with a grey beard, in a blue robe and soft cap.',
          credit:
            'Zhu Xi, from the album Portraits of Famous Men. Anonymous. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'How does the pond stay so clear? Because living water flows in from its source.',
          by: 'Zhu Xi, ‘Thoughts on Reading’',
          voice: 'zhu-xi.mp3',
        },
        when: '1180',
        title: 'Zhu Xi reopens the White Deer Grotto',
        place: 'Mount Lu, Jiangxi, China',
        lon: 116.03,
        lat: 29.51,
        text: [
          'Zhu Xi, a prefect with a low opinion of the examination system, rebuilds a ruined academy below Mount Lu and writes its rules himself. Study, he teaches, is not for passing tests but for understanding the pattern in things and in oneself.',
          'He picks four short books, among them the Analects and Mencius, as the door to learning, and writes commentaries on each. From 1313 until 1905 those commentaries are the syllabus of the civil service examinations, and they are studied as closely in Korea and Japan.',
        ],
      },
      {
        id: 'dan-no-ura',
        hero: {
          file: 'dan-no-ura.webp',
          alt: 'A woodblock print of a Taira warrior bound to an anchor, leaping into the waves amid the sea battle.',
          credit:
            'Tomomori casts himself into the sea at Dan-no-ura, Japanese woodblock print. Public domain.',
        },
        quote: {
          text: 'The sound of the Gion bells echoes the impermanence of all things. The proud do not endure; they are like a dream on a spring night.',
          by: 'The Tale of the Heike, opening lines',
          voice: 'dan-no-ura.mp3',
        },
        when: '1185',
        title: 'The samurai take power',
        place: 'Dan-no-ura, Shimonoseki strait, Japan',
        lon: 130.96,
        lat: 33.96,
        text: [
          'Two warrior clans, the Taira and the Minamoto, have fought for five years over who shall control the emperor. In the strait between Honshu and Kyushu the tide turns against the Taira fleet. The child emperor’s grandmother takes him in her arms and steps into the sea.',
          'The victor, Minamoto no Yoritomo, sets up a military government at Kamakura, far from the court, and takes the title shogun. Emperors reign in Kyoto, but for nearly seven centuries warriors rule Japan.',
        ],
      },
      {
        id: 'lalibela',
        hero: {
          file: 'lalibela.webp',
          alt: 'The cross-shaped roof and walls of a church carved out of solid red rock.',
          credit:
            'Bete Giyorgis, Lalibela. Photo: Bernard Gagnon, public domain.',
        },
        quote: {
          text: 'I am weary of writing more about these buildings, because it seems to me that I shall not be believed if I write more.',
          by: 'Francisco Álvares, Portuguese priest, who saw them in the 1520s',
          voice: 'lalibela.mp3',
        },
        when: 'c. 1200',
        title: 'Churches cut from the rock',
        place: 'Lalibela, Ethiopia',
        lon: 39.04,
        lat: 12.03,
        text: [
          'In the highlands of Ethiopia, Christian for nine centuries and cut off from other Christians by Muslim powers, King Lalibela sets out to build a new Jerusalem. His masons do not build upward. They cut trenches down into the red volcanic rock and hollow the blocks left standing into eleven churches, with columns, windows and roofs all of one piece.',
          'The largest is thirty-three metres long. A stream between them is named the Jordan. They have been in use for worship every day since.',
        ],
      },
      {
        id: 'rapa-nui',
        hero: {
          file: 'rapa-nui.webp',
          alt: 'Huge stone heads with long faces and heavy brows half buried in a grassy slope.',
          credit:
            'Moai on the slope of Rano Raraku. Photo: Aurbina, public domain.',
        },
        quote: {
          text: 'These stone figures caused us to be filled with wonder, for we could not understand how people destitute of heavy timber, and of stout cordage, had been able to erect them.',
          by: 'Jacob Roggeveen, Dutch captain, Easter Day 1722',
          voice: 'rapa-nui.mp3',
        },
        when: 'c. 1200',
        title: 'The statues of Rapa Nui',
        place: 'Rapa Nui (Easter Island), Chile',
        lon: -109.35,
        lat: -27.12,
        also: ['Chile'],
        text: [
          'Polynesian voyagers reach the most remote inhabited island on Earth, more than two thousand kilometres from the nearest neighbour. Over the next centuries their descendants carve nearly a thousand figures from the soft rock of one volcano, some of them ten metres tall, and move them to platforms round the coast, facing inland over the villages.',
          'The island’s palm forest is gone by the time Europeans arrive. In the 1860s slave raiders and smallpox reduce the islanders to barely a hundred, and the meaning of their wooden tablets of writing is lost.',
        ],
      },
      {
        id: 'genghis',
        hero: {
          file: 'genghis.webp',
          alt: 'A Persian miniature of Mongol horsemen with banners, painted beside columns of text.',
          credit:
            'Genghis Khan confronts Jalal al-Din across the Indus, from a Jami al-tawarikh of 1529. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'In the Year of the Tiger, having set in order the people of the felt-walled tents, they gathered at the source of the Onon, raised a white banner with nine tails, and gave him the title of Khan.',
          by: 'The Secret History of the Mongols',
          voice: 'genghis.mp3',
        },
        also: ['China', 'Russia', 'Kazakhstan', 'Iran'],
        when: '1206',
        title: 'Temüjin becomes Genghis Khan',
        place: 'Onon river, Mongolia',
        lon: 110.0,
        lat: 48.5,
        text: [
          'An assembly of steppe peoples proclaims Temüjin universal ruler. Under him and his heirs the Mongols build the largest connected land empire in history, from Korea to Hungary.',
          'The conquests kill millions. They also open safe routes across Eurasia along which travellers, technologies and diseases move faster than ever before.',
        ],
      },
      {
        id: 'delhi-sultanate',
        hero: {
          file: 'delhi-sultanate.webp',
          alt: 'The fluted sandstone tower of the Qutb Minar, ringed by carved balconies.',
          credit:
            'The Qutb Minar, Delhi, late 1860s. Photo: Samuel Bourne, LACMA, public domain.',
        },
        quote: {
          text: 'Delhi, the metropolis of India, is a vast and magnificent city, uniting beauty with strength. It is surrounded by a wall that has no equal in the world.',
          by: 'Ibn Battuta, who arrived in 1334',
          voice: 'delhi-sultanate.mp3',
        },
        when: '1206',
        title: 'Delhi becomes a sultan’s capital',
        place: 'Delhi, India',
        lon: 77.185,
        lat: 28.524,
        text: [
          'Qutb al-Din Aibak, a Turkic general born a slave, is left in command of northern India when his master is killed. He makes himself sultan at Delhi and begins a tower of red sandstone, seventy-three metres high when his successors finish it.',
          'Five dynasties of sultans rule from Delhi over the next three centuries. They hold off the Mongols, bring Persian as the language of court, and make the city one of the great capitals of the Muslim world.',
        ],
      },
      {
        id: 'magna-carta',
        hero: {
          file: 'magna-carta.webp',
          alt: 'A sheet of parchment densely written in medieval Latin.',
          credit:
            'One of the four surviving copies of Magna Carta, British Library. Public domain.',
        },
        quote: {
          text: 'To no one will we sell, to no one deny or delay right or justice.',
          by: 'Magna Carta, clause 40',
          voice: 'magna-carta.mp3',
        },
        when: '1215',
        title: 'Magna Carta',
        place: 'Runnymede, England',
        lon: -0.565,
        lat: 51.445,
        text: [
          'King John has lost Normandy, quarrelled with the pope and taxed his barons hard to pay for failed wars. They take London and make him seal a long list of promises in a meadow by the Thames. Most concern feudal dues and fish weirs.',
          'A few clauses say more: no free man is to be imprisoned except by lawful judgment, and the king himself is under the law. John repudiates it within weeks. But it is reissued again and again, and cited by every later opponent of arbitrary power.',
        ],
      },
      {
        id: 'bukhara',
        hero: {
          file: 'bukhara.webp',
          alt: 'The top of a tall round brick minaret, banded in carved brickwork, against a deep blue sky.',
          credit:
            'The Kalyan minaret, Bukhara, which Genghis Khan is said to have spared. Photo: Bgag, CC0.',
        },
        quote: {
          text: 'They came, they sapped, they burnt, they slew, they plundered and they departed.',
          by: 'A survivor from Bukhara, as the historian Juvayni recorded him',
          voice: 'bukhara.mp3',
        },
        when: '1220',
        title: 'Genghis Khan at Bukhara',
        place: 'Bukhara, Uzbekistan',
        lon: 64.42,
        lat: 39.775,
        text: [
          'The shah of Khwarazm, ruler of Central Asia and Iran, has had a Mongol trade caravan slaughtered and its ambassadors killed. Genghis Khan crosses the desert to appear before Bukhara where no army is expected. The city is emptied, looted and burnt; its people are driven ahead of the Mongols as shields at the next siege.',
          'Samarkand, Merv, Nishapur and Herat follow, some with nearly all their inhabitants killed. The irrigated cities of the east, among the most civilised places on Earth, take centuries to recover.',
        ],
      },
      {
        id: 'assisi',
        hero: {
          file: 'assisi.webp',
          alt: 'A friar in a brown habit preaches to birds gathered on the ground beneath tall trees.',
          credit:
            'Saint Francis preaching to the birds, after Giotto, copied by Johann Anton Ramboux. Public domain.',
        },
        quote: {
          text: 'Praised be you, my Lord, with all your creatures, especially Sir Brother Sun, who is the day, and through whom you give us light.',
          by: 'Francis of Assisi, Canticle of the Creatures',
          voice: 'assisi.mp3',
        },
        when: '1224',
        title: 'Francis of Assisi',
        place: 'Assisi, Umbria, Italy',
        lon: 12.61,
        lat: 43.07,
        text: [
          'The son of a rich cloth merchant gives away everything, down to his clothes, and takes to the roads to preach, beg and nurse lepers. Thousands follow him. The pope, wary of such movements, approves his order of friars, who own nothing and live among the poor of the growing towns.',
          'Near the end of his life, nearly blind, Francis composes a hymn of praise for sun, wind, water and death, in the speech of Umbria rather than Latin: one of the first poems in Italian.',
        ],
      },
      {
        id: 'karakorum',
        hero: {
          file: 'karakorum.webp',
          alt: 'An engraving of a tall silver tree fountain in a palace courtyard, an angel with a trumpet at its top.',
          credit:
            'The silver tree fountain of Karakorum, as described by William of Rubruck, from a Mongolian banknote. Public domain.',
        },
        quote: {
          text: 'Just as God gave different fingers to the hand, so has he given different ways to men.',
          by: 'Möngke Khan, as William of Rubruck reports him',
          voice: 'karakorum.mp3',
        },
        when: '1254',
        title: 'A debate before the Great Khan',
        place: 'Karakorum, Mongolia',
        lon: 102.84,
        lat: 47.2,
        text: [
          'The Mongol capital on the steppe is a small town with a silver fountain made by a captured Parisian goldsmith, twelve temples, two mosques and a church. Envoys and merchants from every country cross Asia to it in safety. A Flemish friar, William of Rubruck, arrives from the king of France.',
          'The Great Khan Möngke has Christians, Muslims and Buddhists debate their faiths in front of him, on condition that no one insults another. The Mongol empire, at its height, rules from Korea to Hungary and lets its subjects believe as they please.',
        ],
      },
      {
        id: 'saadi',
        hero: {
          file: 'saadi.webp',
          alt: 'A Persian miniature of a poet and a young man talking in a garden courtyard, with a flowering tree.',
          credit:
            'Saadi and the youth of Kashgar, from a Bukhara manuscript of 1547. Public domain.',
        },
        quote: {
          text: 'Human beings are members of a whole, in creation of one essence and soul. If one member is afflicted with pain, other members uneasy will remain.',
          by: 'Saadi, Gulistan',
          voice: 'saadi.mp3',
        },
        when: '1258',
        title: 'Saadi writes the Rose Garden',
        place: 'Shiraz, Iran',
        lon: 52.58,
        lat: 29.62,
        text: [
          'In the year the Mongols destroy Baghdad, a much-travelled poet comes home to Shiraz, which has bought its safety with tribute, and writes a small book of stories and verses about kings, dervishes, love, old age and how to behave.',
          'The Gulistan becomes the first book read by every student of Persian from Istanbul to Bengal, and one of the first Persian works translated in Europe. A century later Shiraz produces Hafez, whose lyrics Persians still open at random to tell their fortunes.',
        ],
      },
      {
        id: 'baghdad-1258',
        hero: {
          file: 'baghdad-1258.webp',
          alt: 'A Persian painting of Mongol troops besieging a walled city on a river.',
          credit:
            'The siege of Baghdad, from a fourteenth-century Jami al-tawarikh, Diez Albums, Berlin. Public domain.',
        },
        quote: {
          text: 'They swept through the city like hungry falcons attacking a flight of doves, or like raging wolves attacking sheep.',
          by: 'Wassaf, Persian historian',
          voice: 'baghdad-1258.mp3',
        },
        when: '1258',
        title: 'The Mongols destroy Baghdad',
        place: 'Baghdad, Iraq',
        lon: 44.42,
        lat: 33.32,
        text: [
          'Hulagu, grandson of Genghis Khan, comes west with an army that includes Chinese siege engineers. The caliph refuses to submit. The walls are breached in a week. The Mongols kill for seven days, by their own count two hundred thousand people; the caliph is rolled in a carpet and trampled by horses.',
          'The Abbasid caliphate, five centuries old, is ended, the libraries thrown in the Tigris, and the canals of Iraq left to silt up. Two years later the Mamluks of Egypt halt the Mongols in Palestine.',
        ],
      },
      {
        id: 'xanadu',
        also: ['Mongolia'],
        hero: {
          file: 'xanadu.webp',
          alt: 'Mongol riders on a yellow plain: a stout man in a white fur coat on a dark horse, an archer drawing his bow, hounds running.',
          credit:
            'Kublai Khan Hunting, by Liu Guandao, 1280. National Palace Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'There is at this place a very fine marble palace, the rooms of which are all gilt and painted with figures of men and beasts and birds.',
          by: 'Marco Polo, The Travels',
          voice: 'xanadu.mp3',
        },
        when: '1271',
        title: 'Kublai Khan founds the Yuan',
        place: 'Shangdu (Xanadu), China',
        lon: 116.18,
        lat: 42.36,
        text: [
          'Kublai, a grandson of Genghis Khan, wins the Mongol civil war and makes China his base. He keeps a summer capital on the grasslands at Shangdu, builds a new winter one where Beijing now stands, and gives his dynasty a Chinese name, Yuan, ‘the origin’.',
          'For the first time all China is ruled by a people from outside it. Mongols and Central Asians hold the high offices, and travellers from as far as Venice and Morocco come and go along roads the Mongols keep safe.',
        ],
      },
      {
        id: 'rumi',
        hero: {
          file: 'rumi.webp',
          alt: 'Dervishes in white robes whirl in a domed hall as musicians and onlookers watch from a gallery.',
          credit:
            'Whirling dervishes, by Jean-Baptiste Vanmour, 1720–37. Rijksmuseum, public domain.',
        },
        quote: {
          text: 'Listen to the reed, how it tells a tale, complaining of separations: ever since I was parted from the reed-bed, my lament has caused man and woman to moan.',
          by: 'Rumi, Masnavi, opening lines',
          voice: 'rumi.mp3',
        },
        when: '1273',
        title: 'Rumi dies at Konya',
        place: 'Konya, Turkey',
        lon: 32.5,
        lat: 37.87,
        text: [
          'Jalal al-Din, born near Balkh, fled west as a boy before the Mongols and became a teacher of law in Konya, capital of the Seljuk Turks of Anatolia. In middle age a wandering dervish, Shams of Tabriz, overturns his life, and he begins to pour out poetry in Persian.',
          'His great poem, twenty-five thousand couplets of stories and reflection on the soul’s longing for God, is called the Quran in Persian. His followers form the order of whirling dervishes. Christians and Jews walk in his funeral procession.',
        ],
      },
      {
        id: 'yamen',
        hero: {
          file: 'yamen.webp',
          alt: 'A painted portrait of Wen Tianxiang, a bearded man standing in a red patterned robe over blue, with an official’s cap.',
          credit:
            'Wen Tianxiang, by Ye Yanlan, nineteenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Since ancient times, what man has escaped death? Let me leave a loyal heart to shine in the pages of history.',
          by: 'Wen Tianxiang, ‘Crossing the Lingding Sea’',
          voice: 'yamen.mp3',
        },
        when: '1279',
        title: 'The Song ends in the sea at Yamen',
        place: 'Yamen, Guangdong, China',
        lon: 113.08,
        lat: 22.25,
        text: [
          'The last Song court, a child emperor and his ministers, lives on a thousand ships chained together in a river mouth on the south coast. The Mongol fleet cuts off their water and attacks. When all is lost, the minister Lu Xiufu takes the seven-year-old emperor on his back and jumps into the sea.',
          'The captured chancellor Wen Tianxiang is made to watch from a Mongol ship. He refuses for four years to serve the new dynasty, and is executed.',
        ],
      },
      {
        id: 'aotearoa',
        hero: {
          file: 'aotearoa.webp',
          alt: 'A long Māori war canoe with a carved prow and a tall sail, crowded with paddlers.',
          credit:
            'A New Zealand war canoe, drawn on Cook’s first voyage, 1769–71. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'He ao, he ao, he aotea, he aotearoa! A cloud, a cloud, a white cloud, a long white cloud!',
          by: 'Kuramārōtini, wife of the navigator Kupe, in Māori tradition',
          voice: 'aotearoa.mp3',
        },
        when: 'c. 1280',
        title: 'Polynesians settle Aotearoa',
        place: 'New Zealand',
        lon: 174.8,
        lat: -41.3,
        text: [
          'Voyagers in double-hulled canoes, navigating by stars, swells and birds, reach the last large habitable land on Earth to be settled by people. Their descendants are the Māori.',
          'It completes a migration across the Pacific that had taken some three thousand years and covered a third of the globe.',
        ],
      },
      {
        id: 'hakata',
        hero: {
          file: 'hakata.webp',
          alt: 'Mongol archers shoot as a mounted samurai charges and a bomb bursts between them.',
          credit:
            'The Mongol invasion scroll made for Takezaki Suenaga, about 1293. Public domain.',
        },
        quote: {
          text: 'We think all countries belong to one family. Nobody would wish to resort to arms.',
          by: 'Kublai Khan, letter to the “king of Japan”, 1266',
          voice: 'hakata.mp3',
        },
        when: '1281',
        title: 'The Mongol fleets are destroyed',
        place: 'Hakata Bay, Kyushu, Japan',
        lon: 130.4,
        lat: 33.6,
        text: [
          'Kublai Khan, master of China and Korea, demands Japan’s submission; the shogun’s regent has his envoys beheaded. A first landing in 1274 withdraws after a day. Seven years later Kublai sends two fleets with perhaps 140,000 men. A stone wall along the bay and night raids by samurai in small boats hold them on their ships for seven weeks.',
          'Then a typhoon wrecks them. The Japanese call it the divine wind, kamikaze. No foreign army lands on the main islands again until 1945.',
        ],
      },
      {
        id: 'yuan-drama',
        hero: {
          file: 'yuan-drama.webp',
          alt: 'A temple mural of a troupe of actors in costume and painted faces, standing in a row before a hanging curtain.',
          credit:
            'A company of actors, mural of 1324 in the Guangsheng temple, Shanxi. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I am a bronze bean that steaming will not soften, boiling will not cook, hammering will not flatten and frying will not pop.',
          by: 'Guan Hanqing, ‘Refusing to Grow Old’',
          voice: 'yuan-drama.mp3',
        },
        when: 'c. 1290',
        title: 'Plays fill the theatres of Dadu',
        place: 'Dadu (Beijing), China',
        lon: 116.39,
        lat: 39.93,
        text: [
          'The Mongols suspend the examinations for decades, and educated Chinese with no career in office turn to writing for the stage. In the new capital, four-act plays mixing song, speech and acrobatics draw crowds to the pleasure quarters.',
          'Guan Hanqing writes more than sixty. His heroines are prostitutes, maids and a widow wrongly executed, whose curse brings snow in midsummer. It is the beginning of Chinese opera, and of literature in the language people actually speak.',
        ],
      },
      {
        id: 'sukhothai',
        hero: {
          file: 'sukhothai.webp',
          alt: 'Brick pillars and a seated Buddha before a lotus-bud tower, among lawns and trees.',
          credit:
            'Wat Mahathat, Sukhothai. Photo: Gary Todd, public domain.',
        },
        quote: {
          text: 'In the time of King Ramkhamhaeng this land of Sukhothai is thriving. There is fish in the water and rice in the fields. The lord of the realm does not levy toll on his subjects.',
          by: 'The Ramkhamhaeng inscription',
          voice: 'sukhothai.mp3',
        },
        when: '1292',
        title: 'A Thai kingdom at Sukhothai',
        place: 'Sukhothai, Thailand',
        lon: 99.7,
        lat: 17.02,
        text: [
          'Thai-speaking peoples have been moving south from the borders of China into lands ruled by the Khmer. At Sukhothai one of their chiefs throws off Angkor. His son Ramkhamhaeng sets up a stone pillar describing a prosperous, lightly governed kingdom, and written in a new script devised for the Thai language.',
          'He hangs a bell at the palace gate for anyone with a grievance. Sukhothai adopts the Buddhism of Sri Lanka, and its walking Buddhas are among the loveliest in Asia. Thais count it their first kingdom.',
        ],
      },
      {
        id: 'marco-polo',
        hero: {
          file: 'marco-polo.webp',
          alt: 'A page of a medieval French manuscript of Marco Polo’s book, in two columns with a painted initial.',
          credit:
            'From a fifteenth-century copy of Marco Polo’s Description of the World, Burgerbibliothek, Bern. Public domain.',
        },
        quote: {
          text: 'Emperors and kings, dukes and marquises, counts, knights and townsfolk, and all people who wish to know the various races of men, take this book and have it read to you.',
          by: 'The Travels of Marco Polo, prologue',
          voice: 'marco-polo.mp3',
        },
        when: '1298',
        title: 'Marco Polo tells his travels',
        place: 'Venice, Italy',
        lon: 12.337,
        lat: 45.438,
        text: [
          'Venice lives by carrying the goods of Asia from the ports of the eastern Mediterranean to Europe. A Venetian merchant captured in a sea fight with Genoa passes his imprisonment dictating, to a writer of romances, what he saw in twenty-four years away: Persia, the Pamirs, the court of Kublai Khan, the ports of China and India.',
          'Many readers take it for invention. But the book puts paper money, coal, Japan and the Spice Islands into European minds, and two centuries later Columbus sails with an annotated copy.',
        ],
      },
      {
        id: 'dante',
        hero: {
          file: 'dante.webp',
          alt: 'Dante in a red gown holds open his poem, with Hell, the mountain of Purgatory and Florence around him.',
          credit:
            'Dante and the three kingdoms, by Domenico di Michelino, Florence Cathedral, 1465. CC0.',
        },
        quote: {
          text: 'Midway upon the journey of our life I found myself within a forest dark, for the straightforward pathway had been lost.',
          by: 'Dante, Inferno, the opening lines',
          voice: 'dante.mp3',
        },
        when: 'c. 1320',
        title: 'Dante completes the Comedy',
        place: 'Ravenna, Italy',
        lon: 12.2,
        lat: 44.416,
        text: [
          'Dante Alighieri, a poet and office-holder of Florence, is condemned to death in his absence when the opposing faction takes the city, and never sees it again. Wandering between courts, he writes a poem of a hundred cantos in which he walks through Hell, Purgatory and Paradise and meets the dead of all ages, his enemies among them.',
          'He writes it not in Latin but in the Tuscan that people speak, and so settles what Italian will be. He finishes shortly before he dies at Ravenna.',
        ],
      },
      {
        id: 'arbroath',
        hero: {
          file: 'arbroath.webp',
          alt: 'A stained parchment closely written in Latin, with a fringe of seal tags along the bottom.',
          credit:
            'The Declaration of Arbroath, 1320, National Records of Scotland. Public domain.',
        },
        quote: {
          text: 'It is in truth not for glory, nor riches, nor honours that we are fighting, but for freedom: for that alone, which no honest man gives up but with life itself.',
          by: 'The Declaration of Arbroath',
          voice: 'arbroath.mp3',
        },
        when: '1320',
        title: 'The Declaration of Arbroath',
        place: 'Arbroath, Scotland',
        lon: -2.58,
        lat: 56.56,
        text: [
          'Six years after Robert Bruce’s spearmen beat an English army at Bannockburn, the pope still refuses to recognise him as king of Scots. Some forty Scottish nobles put their seals to a letter to Rome, written at Arbroath abbey.',
          'It says that Scotland has always been free, and that if Robert himself were to give the kingdom up to England they would drive him out and choose another king. It is among the earliest statements that a nation exists apart from its ruler.',
        ],
      },
      {
        id: 'mansa-musa',
        hero: {
          file: 'mansa-musa.webp',
          alt: 'A crowned African king on a throne holds up a gold nugget, painted on a medieval map.',
          credit:
            'Mansa Musa on the Catalan Atlas, attributed to Abraham Cresques, 1375. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This man flooded Cairo with his benefactions. They exchanged gold until they depressed its value in Egypt and caused its price to fall.',
          by: 'Al-Umari, who visited Cairo twelve years later',
          voice: 'mansa-musa.mp3',
        },
        also: ['Egypt', 'Saudi Arabia'],
        when: '1324',
        title: 'Mansa Musa’s pilgrimage',
        place: 'Timbuktu, Mali empire',
        lon: -3.01,
        lat: 16.77,
        text: [
          'The ruler of Mali, whose lands supply much of the gold of the Old World, travels to Mecca with a caravan of thousands. He gives away so much gold in Cairo that its value there falls for years.',
          'On his return he funds mosques and schools. Timbuktu grows into a famous centre of Islamic scholarship and the book trade.',
        ],
      },
      {
        id: 'tenochtitlan-1325',
        hero: {
          file: 'tenochtitlan-1325.webp',
          alt: 'An eagle perched on a cactus at the centre of a painted page, surrounded by the founders of the city.',
          credit:
            'The founding of Tenochtitlan, from the Codex Mendoza, about 1541. Bodleian Library, public domain.',
        },
        quote: {
          text: 'As long as the world endures, the fame and glory of Mexico-Tenochtitlan will never perish.',
          by: 'Chimalpahin, Nahua chronicler',
          voice: 'tenochtitlan-1325.mp3',
        },
        when: '1325',
        title: 'The Mexica found Tenochtitlan',
        place: 'Lake Texcoco (Mexico City)',
        lon: -99.14,
        lat: 19.44,
        text: [
          'A poor wandering people, the Mexica, are pushed onto a marshy island in the lake by stronger neighbours. Their god has told them, they later say, to settle where an eagle perches on a cactus. They build up gardens of mud and reeds, and hire out as soldiers.',
          'In a century they are masters of the valley, and in two their city has some two hundred thousand people, causeways, aqueducts and a market that astonishes the Spaniards. The eagle on the cactus is on the flag of Mexico.',
        ],
      },
      {
        id: 'kilwa',
        hero: {
          file: 'kilwa.webp',
          alt: 'A bird’s-eye view of an island town of stone houses with ships offshore.',
          credit:
            'Kilwa, from Braun and Hogenberg’s Civitates Orbis Terrarum, 1572. Public domain.',
        },
        quote: {
          text: 'Kilwa is one of the most beautiful and well-constructed towns in the world. The whole of it is elegantly built.',
          by: 'Ibn Battuta, who visited in 1331',
          voice: 'kilwa.mp3',
        },
        when: '1331',
        title: 'Kilwa and the Swahili coast',
        place: 'Kilwa Kisiwani, Tanzania',
        lon: 39.52,
        lat: -8.96,
        text: [
          'Along three thousand kilometres of the East African coast stand some forty trading towns, built of coral stone by people who are African in language and Muslim in faith. The monsoon brings ships from Arabia, India and beyond; they leave with ivory, and with gold carried down from Great Zimbabwe.',
          'Kilwa, on an island, controls the gold. Its sultan mints his own coins and has a palace with a hundred rooms and an eight-sided bathing pool. Chinese porcelain is set into the walls of its tombs.',
        ],
      },
      {
        id: 'quanzhou',
        hero: {
          file: 'quanzhou.webp',
          alt: 'A large junk with ribbed golden sails and a high painted stern, on a grey-green sea with other ships beyond.',
          credit:
            'A Trading Junk, Chinese school, nineteenth century. Royal Museums Greenwich. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The harbour of Zaytun is one of the greatest in the world. I am wrong: it is the greatest.',
          by: 'Ibn Battuta, The Travels',
          voice: 'quanzhou.mp3',
        },
        when: 'c. 1345',
        title: 'Quanzhou, harbour of the world',
        place: 'Quanzhou, Fujian, China',
        lon: 118.68,
        lat: 24.87,
        text: [
          'The Moroccan traveller Ibn Battuta lands at the port that Arab sailors call Zaytun and counts about a hundred great junks in the roads, and small boats past numbering. Here silk, porcelain and tea are loaded for India, Persia and Africa, and pepper and incense come ashore.',
          'The city holds mosques, Hindu temples, Nestorian and Catholic churches and a Manichaean shrine beside its Buddhist pagodas. Many of their carved stones are still there.',
        ],
      },
      {
        id: 'black-death',
        hero: {
          file: 'black-death.webp',
          alt: 'An army of skeletons sweeps across a burning landscape, slaughtering the living.',
          credit:
            'The Triumph of Death, by Pieter Bruegel the Elder, about 1562. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'And I, Agnolo di Tura, called the Fat, buried my five children with my own hands. So many died that all believed it was the end of the world.',
          by: 'Agnolo di Tura, chronicler of Siena',
          voice: 'black-death.mp3',
        },
        also: ['France', 'United Kingdom', 'Egypt', 'Germany'],
        when: '1347',
        title: 'The Black Death reaches Europe',
        place: 'Messina, Sicily',
        lon: 15.55,
        lat: 38.19,
        text: [
          'Ships from the Black Sea bring plague to Sicily. In about five years it kills perhaps a third to a half of Europe’s people, and it ravages the Middle East and North Africa as well.',
          'With labour suddenly scarce, surviving workers can demand better wages and terms, and old social arrangements loosen.',
        ],
      },
      {
        id: 'great-zimbabwe',
        hero: {
          file: 'great-zimbabwe.webp',
          alt: 'Curving walls of fitted granite blocks among trees, in an old black-and-white photograph.',
          credit:
            'Ruins of Great Zimbabwe, between 1890 and 1925. Frank and Frances Carpenter Collection, Library of Congress, public domain.',
        },
        quote: {
          text: 'A square fortress of masonry within and without, built of stones of marvellous size, and there appears to be no mortar joining them.',
          by: 'João de Barros, from the reports of traders, 1552',
          voice: 'great-zimbabwe.mp3',
        },
        when: 'c. 1350',
        title: 'Great Zimbabwe at its height',
        place: 'Zimbabwe plateau',
        lon: 30.93,
        lat: -20.27,
        text: [
          'Shona-speaking people build a capital with curving granite walls up to 11 metres high, laid without mortar. It is the largest ancient stone structure in Africa south of the Sahara.',
          'Its wealth comes from cattle and from gold traded to the Swahili coast. Chinese porcelain and Persian glass have been found on the site.',
        ],
      },
      {
        id: 'majapahit',
        hero: {
          file: 'majapahit.webp',
          alt: 'A weathered terracotta relief of houses and trees from the Majapahit capital.',
          credit:
            'A relief from Trowulan, published in 1923. CC0.',
        },
        quote: {
          text: 'Not until I have united the archipelago will I taste the fruits of rest.',
          by: 'Gajah Mada, as the Javanese Book of Kings records his oath',
          voice: 'majapahit.mp3',
        },
        when: 'c. 1350',
        title: 'Majapahit and Gajah Mada’s oath',
        place: 'Trowulan, Java, Indonesia',
        lon: 112.38,
        lat: -7.56,
        text: [
          'The kingdom of Majapahit in eastern Java, founded after a Mongol fleet was tricked and driven off, grows rich on rice and on the spice trade that passes its ports. Its chief minister, Gajah Mada, swears to forgo his pleasures until the outer islands acknowledge his king.',
          'A court poem of 1365 lists dependencies from Sumatra to New Guinea. How real that empire was is debated, but modern Indonesia takes from it its claim to unity, its red and white flag and its motto, “unity in diversity”.',
        ],
      },
      {
        id: 'jingdezhen',
        hero: {
          file: 'jingdezhen.webp',
          alt: 'Two tall white porcelain vases painted in blue with dragons among clouds, with elephant-head handles.',
          credit:
            'The David Vases, dated 1351. British Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Zhang Wenjin is pleased to offer an incense burner and a pair of flower vases, praying for the protection and blessing of the whole family and the peace of his sons and daughters.',
          by: 'Inscription on the David Vases',
          voice: 'jingdezhen.mp3',
        },
        when: '1351',
        title: 'Blue-and-white porcelain from Jingdezhen',
        place: 'Jingdezhen, Jiangxi, China',
        lon: 117.18,
        lat: 29.27,
        text: [
          'A man of Xinzhou gives a temple two tall vases painted with dragons in deep blue under a clear glaze, and has the date written on their necks. The white clay is local; the blue is cobalt shipped from Persia, at first to suit the taste of Muslim buyers.',
          'The kilns of Jingdezhen go on to supply the Ming court and half the world. Europeans cannot make true porcelain until 1708, and in English the stuff is simply called china.',
        ],
      },
      {
        id: 'ming-founding',
        hero: {
          file: 'ming-founding.webp',
          alt: 'A court portrait of an elderly emperor with a white beard, in a yellow dragon robe and a black cap.',
          credit:
            'The Hongwu emperor, anonymous court portrait. National Palace Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Build your walls high, store up grain, and be slow to call yourself king.',
          by: 'Zhu Sheng, advice to Zhu Yuanzhang',
          voice: 'ming-founding.mp3',
        },
        when: '1368',
        title: 'A beggar monk founds the Ming',
        place: 'Fengyang, Anhui, China',
        lon: 117.56,
        lat: 32.87,
        text: [
          'Zhu Yuanzhang is sixteen when famine and plague kill his parents and brother in a single month. He begs his way as a novice monk, joins the Red Turban rebels, and after sixteen years of war drives the Mongols back to the steppe.',
          'As the Hongwu emperor he is the only peasant besides Liu Bang to found a great dynasty. He hates corruption and trusts no one: he abolishes the office of chancellor, has tens of thousands purged, and leaves his heirs a throne with no check on it.',
        ],
      },
      {
        id: 'jikji',
        hero: {
          file: 'jikji.webp',
          alt: 'Pages of Chinese characters printed in neat columns from metal type.',
          credit:
            'Pages of the Jikji, 1377. Bibliothèque nationale de France, public domain.',
        },
        quote: {
          text: 'Printed with cast metal type at Heungdeok temple, outside Cheongju, in the seventh month of 1377.',
          by: 'The last page of the book, known as Jikji',
          voice: 'jikji.mp3',
        },
        when: '1377',
        title: 'A book printed with metal type',
        place: 'Cheongju, South Korea',
        lon: 127.49,
        lat: 36.64,
        text: [
          'Korean printers have cut the whole Buddhist canon on more than eighty thousand wooden blocks, which still survive. For small editions they use something newer: single characters cast in bronze, set in a frame, inked and then reused. At a temple outside Cheongju monks print a two-volume collection of Zen teachings this way.',
          'One volume survives, in Paris: the oldest existing book printed with movable metal type, seventy-eight years before Gutenberg’s Bible. In the next century the Korean court casts hundreds of thousands of types.',
        ],
      },
      {
        id: 'zheng-he',
        hero: {
          file: 'zheng-he.webp',
          alt: 'Woodblock print of large many-masted ships with ribbed sails riding heavy waves.',
          credit:
            'Zheng He’s ships, Chinese woodblock print, early 17th century (detail, tinted). Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'We have traversed more than one hundred thousand li of immense water spaces, and have beheld in the ocean huge waves like mountains rising sky-high.',
          by: 'Zheng He and his companions, inscription at Changle, 1431',
          voice: 'zheng-he.mp3',
        },
        also: ['Sri Lanka', 'India', 'Kenya', 'Indonesia'],
        when: '1405',
        title: 'Zheng He’s fleets set sail',
        place: 'Nanjing, Ming China',
        lon: 118.8,
        lat: 32.06,
        text: [
          'Admiral Zheng He leads the first of seven expeditions across the Indian Ocean, with hundreds of ships and tens of thousands of crew, reaching Arabia and East Africa.',
          'After 1433 the Ming court ends the voyages as too costly. Within the century, far smaller Portuguese ships enter the same waters.',
        ],
      },
      {
        id: 'forbidden-city',
        hero: {
          file: 'forbidden-city.webp',
          alt: 'A painting of palace halls and gates with golden roofs rising through bands of cloud, an official in red standing before them.',
          credit:
            'The Forbidden City (detail), by Zhu Bang, about 1500. British Museum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The capital is a square of nine li, with three gates on each side. The ancestral temple is on the left, the altar of the soil on the right, the court in front and the market behind.',
          by: 'Rites of Zhou, ‘Record of Trades’, the ancient plan the builders follow',
          voice: 'forbidden-city.mp3',
        },
        when: '1420',
        title: 'The Forbidden City is finished',
        place: 'Beijing, China',
        lon: 116.397,
        lat: 39.917,
        text: [
          'The Yongle emperor, who took the throne from his nephew, moves the capital north to his own base and builds a palace to match. A million labourers work for fourteen years, with timber floated from the far south-west and marble dragged on roads of ice.',
          'Its halls stand in line on a north–south axis, within walls painted red, in a city laid out round them. Twenty-four emperors of two dynasties rule from here until 1912, and the axis still runs through the middle of Beijing.',
        ],
      },
      {
        id: 'orleans',
        hero: {
          file: 'orleans.webp',
          alt: 'Joan of Arc in armour leads an assault with her banner raised.',
          credit:
            'Joan of Arc at the siege of Orléans, by Eugène Lenepveu, Panthéon, Paris. Public domain.',
        },
        quote: {
          text: 'If I am not, may God put me there; and if I am, may God so keep me.',
          by: 'Joan of Arc, asked by her judges whether she was in God’s grace',
          voice: 'orleans.mp3',
        },
        when: '1429',
        title: 'Joan of Arc relieves Orléans',
        place: 'Orléans, France',
        lon: 1.909,
        lat: 47.902,
        text: [
          'The English and their Burgundian allies hold Paris and the north of France; the heir to the French throne is uncrowned and close to giving up. A farmer’s daughter of seventeen from Lorraine tells him that voices of saints have sent her to save the kingdom. He gives her armour and a place with the army.',
          'In nine days the siege of Orléans is broken, and she leads him to Reims to be crowned. Captured the next year, she is tried by a church court and burnt at Rouen. The English are out of France by 1453.',
        ],
      },
      {
        id: 'samarkand',
        hero: {
          file: 'samarkand.webp',
          alt: 'A tiled museum building with a tall arched portal, on the site of Ulugh Beg’s observatory.',
          credit:
            'The Ulugh Beg Observatory museum, Samarkand. Photo: Bgag, CC0.',
        },
        quote: {
          text: 'The pursuit of knowledge is the duty of every Muslim man and woman.',
          by: 'Saying of the Prophet, carved over the door of Ulugh Beg’s college at Bukhara',
          voice: 'samarkand.mp3',
        },
        when: 'c. 1429',
        title: 'Ulugh Beg’s observatory',
        place: 'Samarkand, Uzbekistan',
        lon: 66.975,
        lat: 39.654,
        text: [
          'Timur, the last of the great steppe conquerors, sacked Delhi, Baghdad and Damascus, and carried their craftsmen home to build Samarkand in blue tile. His grandson Ulugh Beg, who governs it, cares more for mathematics than for war.',
          'On a hill outside the city he builds a three-storey observatory round a stone arc forty metres in radius, and with his astronomers fixes the positions of more than a thousand stars: the most accurate catalogue between Ptolemy and Tycho Brahe. He is murdered on the orders of his own son.',
        ],
      },
      {
        id: 'sagres',
        hero: {
          file: 'sagres.webp',
          alt: 'Portuguese carracks with high castles and full sails off a rocky coast.',
          credit:
            'Portuguese carracks off a rocky coast, about 1540. National Maritime Museum, public domain.',
        },
        quote: {
          text: 'Through seas never before sailed.',
          by: 'Luís de Camões, The Lusiads, 1572',
          voice: 'sagres.mp3',
        },
        when: '1434',
        title: 'Portugal passes Cape Bojador',
        place: 'Sagres, Portugal',
        lon: -8.95,
        lat: 37.0,
        text: [
          'Prince Henry of Portugal, from the south-western corner of Europe, sends ship after ship down the coast of Africa in search of gold, allies and souls. For twelve years none will pass Cape Bojador, beyond which the sea is said to boil. In 1434 Gil Eanes rounds it and finds the water like any other.',
          'With the caravel, a small ship that can sail close to the wind, the Portuguese reach the Gold Coast, the Congo, and in 1488 the southern tip of Africa. They also begin, in 1444, to bring back slaves.',
        ],
      },
      {
        id: 'florence-dome',
        hero: {
          file: 'florence-dome.webp',
          alt: 'The ribbed brick dome of Florence cathedral rising above the city roofs.',
          credit:
            'Brunelleschi’s dome, Florence, 1949. Photo: Albertomos, public domain.',
        },
        quote: {
          text: 'Who could ever be hard or envious enough to fail to praise Pippo the architect on seeing here such a large structure, rising above the skies, ample to cover with its shadow all the Tuscan people?',
          by: 'Leon Battista Alberti, On Painting, 1436',
          voice: 'florence-dome.mp3',
        },
        when: '1436',
        title: 'Brunelleschi closes the dome',
        place: 'Florence, Italy',
        lon: 11.256,
        lat: 43.773,
        text: [
          'Florence has built a cathedral with a hole forty-two metres across, wider than anyone knows how to roof. Filippo Brunelleschi, a goldsmith, wins the commission with a plan for two brick shells laid in a herringbone, rising without scaffolding from the ground. It takes sixteen years and four million bricks.',
          'The city of bankers and wool merchants round it is, in the same decades, reinventing painting, sculpture and the study of the ancient world. Later ages call it the Renaissance.',
        ],
      },
      {
        id: 'hangul',
        hero: {
          file: 'hangul.webp',
          alt: 'An open book in a display case, printed in Chinese characters and the new Korean letters.',
          credit:
            'The Hunminjeongeum Haerye, 1446. Photo: Kbarends, public domain.',
        },
        quote: {
          text: 'The simple people, though they wish to express something, often cannot. Taking pity on them, I have newly made twenty-eight letters.',
          by: 'King Sejong, preface to the new script',
          voice: 'hangul.mp3',
        },
        when: '1446',
        title: 'King Sejong gives Korea an alphabet',
        place: 'Hanyang (Seoul), South Korea',
        lon: 126.977,
        lat: 37.579,
        text: [
          'Koreans write with Chinese characters, which fit their language badly and take years to learn. King Sejong, who has also sponsored rain gauges, star charts and farming manuals, works out with his scholars a script of twenty-eight letters. The consonants are shaped like the mouth and tongue that make them, and the letters stack into syllables.',
          'Officials despise it as writing for women and commoners. It survives in letters and novels, and in the twentieth century becomes the script of all Koreans. A clever person can learn it in a morning.',
        ],
      },
    ],
  },
  {
    id: 'one-world',
    name: 'One world',
    span: '1450 – 1750',
    summary:
      'Ocean voyages link every inhabited continent for the first time. The results include new knowledge and trade, and also conquest, epidemic disease and the transatlantic slave trade.',
    events: [
      {
        id: 'machu-picchu',
        hero: {
          file: 'machu-picchu.webp',
          alt: 'Stone terraces and ruins on a ridge below the sharp peak of Huayna Picchu.',
          credit:
            'Machu Picchu as Hiram Bingham photographed it in 1912. Public domain.',
        },
        quote: {
          text: 'It fairly took my breath away. What could this place be?',
          by: 'Hiram Bingham, led to the ruins in 1911',
          voice: 'machu-picchu.mp3',
        },
        when: 'c. 1450',
        title: 'Machu Picchu',
        place: 'Machu Picchu, Peru',
        lon: -72.545,
        lat: -13.163,
        text: [
          'Pachacuti, ruler of the small Inca kingdom of Cusco, defeats his neighbours and in thirty years he and his son conquer the Andes from Ecuador to Chile: the largest state in the Americas, held together by forty thousand kilometres of road, relay runners and records on knotted cords.',
          'On a ridge above the Urubamba gorge he builds an estate of fitted granite, terraces and fountains. It is abandoned at the Spanish conquest and never found by the conquerors. Local farmers lead a Yale lecturer to it in 1911.',
        ],
      },
      {
        id: 'gutenberg',
        hero: {
          file: 'gutenberg.webp',
          alt: 'An open copy of the Gutenberg Bible, two columns of black Latin type on each page with red initials.',
          credit:
            'Gutenberg Bible, Bibliothèque nationale de France. Photo: Zythème, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'The script is very neat and legible, not at all difficult to follow. Your grace would be able to read it without effort, and indeed without glasses.',
          by: 'Enea Silvio Piccolomini, later Pope Pius II, letter of 1455',
          voice: 'gutenberg.mp3',
        },
        when: 'c. 1455',
        title: 'Gutenberg prints the Bible',
        place: 'Mainz, Germany',
        lon: 8.27,
        lat: 50.0,
        text: [
          'Johannes Gutenberg combines cast metal type, oil-based ink and a screw press to print books in quantity. By 1500, European presses have produced millions of volumes.',
          'Cheap print spreads religious reform, science and news faster than authorities can control them.',
        ],
      },
      {
        id: 'constantinople',
        hero: {
          file: 'constantinople.webp',
          alt: 'The walled city of Constantinople ringed by Ottoman ships and tents, painted in bright medieval colours.',
          credit:
            'The siege of Constantinople, by Jean Le Tavernier, about 1455. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'O City, City, head of all cities! O City, City, centre of the four quarters of the world!',
          by: 'Doukas, Byzantine historian',
          voice: 'constantinople.mp3',
        },
        also: ['Greece'],
        when: '1453',
        title: 'Constantinople falls to the Ottomans',
        place: 'Constantinople (Istanbul)',
        lon: 28.98,
        lat: 41.01,
        text: [
          'Sultan Mehmed II breaks the city’s ancient walls with cannon, ending the Byzantine empire more than a thousand years after its founding.',
          'As Istanbul, the city becomes the capital of an Ottoman empire that will span three continents and last until 1922.',
        ],
      },
      {
        id: 'elmina',
        hero: {
          file: 'elmina.webp',
          alt: 'A walled fortress on a rocky shore with ships anchored offshore, in an old engraving.',
          credit:
            'Elmina Castle on the Gold Coast, 1668. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'There was nothing to be heard but rattling of chains, smacking of whips, and the groans and cries of our fellow-men.',
          by: 'Ottobah Cugoano, taken from the Gold Coast as a boy',
          voice: 'elmina.mp3',
        },
        also: ['Portugal', 'Brazil', 'United States of America', 'Haiti', 'Nigeria', 'Angola'],
        when: '1482',
        title: 'Elmina and the Atlantic slave trade',
        place: 'Elmina, Gold Coast (Ghana)',
        lon: -1.35,
        lat: 5.08,
        text: [
          'The Portuguese build a fort on the West African coast to trade for gold. It and dozens like it become holding places for enslaved people.',
          'Over nearly four centuries, about 12.5 million Africans are forced onto ships for the Americas, and close to two million die at sea. Their labour builds the plantation economies of the Atlantic world.',
        ],
      },
      {
        id: 'columbus',
        hero: {
          file: 'columbus.webp',
          alt: 'Columbus stands on a beach with a raised banner among kneeling sailors, as islanders look on.',
          credit:
            'The landing of Columbus, engraved after John Vanderlyn’s painting. Bureau of Engraving and Printing, public domain.',
        },
        quote: {
          text: 'They should be good servants and intelligent, for I observed that they quickly took in what was said to them, and I believe that they would easily be made Christians.',
          by: 'Christopher Columbus, journal, 12 October 1492',
          voice: 'columbus.mp3',
        },
        also: ['Spain', 'Cuba', 'Dominican Rep.'],
        when: '1492',
        title: 'Columbus crosses the Atlantic',
        place: 'The Bahamas',
        lon: -74.53,
        lat: 24.05,
        text: [
          'Seeking a western route to Asia for the Spanish crown, Christopher Columbus lands on an island in the Bahamas, home of the Taíno people.',
          'Crops, animals and people begin to move between the hemispheres. So do diseases: smallpox and other infections kill a large majority of the population of the Americas within about a century.',
        ],
      },
      {
        id: 'granada',
        hero: {
          file: 'granada.webp',
          alt: 'The last sultan of Granada on horseback hands over the keys to Ferdinand and Isabella.',
          credit:
            'The surrender of Granada, by Francisco Pradilla, 1882. Public domain.',
        },
        quote: {
          text: 'There is no victor but God.',
          by: 'Motto of the kings of Granada, repeated on the walls of the Alhambra',
          voice: 'granada.mp3',
        },
        when: '1492',
        title: 'Granada falls',
        place: 'Granada, Spain',
        lon: -3.588,
        lat: 37.176,
        text: [
          'The marriage of Isabella of Castile and Ferdinand of Aragon has joined Spain’s two largest kingdoms. After ten years of war they receive the keys of the Alhambra, the red palace of the last Muslim ruler in the peninsula, ending nearly eight centuries of Muslim rule somewhere in Spain.',
          'Within three months they order every Jew to convert or leave, and they agree to pay for a Genoese sailor’s voyage west. The Muslims of Granada, promised their religion, are forced to convert within a decade, and their descendants expelled in 1609.',
        ],
      },
      {
        id: 'tordesillas',
        hero: {
          file: 'tordesillas.webp',
          alt: 'A sixteenth-century world map with a straight line down the Atlantic dividing Spanish from Portuguese claims.',
          credit:
            'The Cantino planisphere, 1502, showing the Tordesillas line. Public domain.',
        },
        quote: {
          text: 'That a boundary or straight line be determined and drawn north and south, from pole to pole, on the said ocean sea, from the Arctic to the Antarctic pole.',
          by: 'Treaty of Tordesillas',
          voice: 'tordesillas.mp3',
        },
        when: '1494',
        title: 'Spain and Portugal divide the world',
        place: 'Tordesillas, Spain',
        lon: -5.0,
        lat: 41.5,
        text: [
          'Columbus has come back claiming to have reached Asia by sailing west; Portugal is close to reaching it by sailing east. To prevent a war the two crowns agree, with the pope’s blessing, on a line down the Atlantic. Lands found to the west of it shall be Spain’s, to the east Portugal’s.',
          'No one else is consulted. The line turns out to cut through South America, which is why Brazil speaks Portuguese. A second line in the Pacific follows in 1529. The French king asks to see the clause in Adam’s will that leaves him out.',
        ],
      },
      {
        id: 'calicut',
        hero: {
          file: 'calicut.webp',
          alt: 'Vasco da Gama in a red cloak stands before the seated ruler of Calicut, surrounded by courtiers.',
          credit:
            'Vasco da Gama before the Zamorin of Calicut, by José Veloso Salgado, 1898. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'We come in search of Christians and spices.',
          by: 'One of da Gama’s men, in the journal of the voyage',
          voice: 'calicut.mp3',
        },
        when: '1498',
        title: 'Vasco da Gama reaches Calicut',
        place: 'Calicut (Kozhikode), India',
        lon: 75.78,
        lat: 11.25,
        text: [
          'Four Portuguese ships, ten months out from Lisbon by way of the Cape of Good Hope, anchor off the pepper port of Calicut. A pilot taken on in East Africa has brought them across the Arabian Sea on the monsoon.',
          'The ruler of the city is unimpressed by their gifts of cloth, hats and honey. But the cargo of spices they carry home sells for many times the cost of the voyage, and the Portuguese come back with cannon. Europe now has a sea road to Asia.',
        ],
      },
      {
        id: 'last-supper',
        hero: {
          file: 'last-supper.webp',
          alt: 'Christ sits at the centre of a long table, his disciples reacting in groups of three on either side.',
          credit:
            'The Last Supper, by Leonardo da Vinci, 1495–98, Santa Maria delle Grazie, Milan. Public domain.',
        },
        quote: {
          text: 'I can carry out sculpture in marble, bronze, or clay, and also I can do in painting whatever may be done, as well as any other, be he who he may.',
          by: 'Leonardo da Vinci, letter to Ludovico Sforza',
          voice: 'last-supper.mp3',
        },
        when: '1498',
        title: 'Leonardo paints the Last Supper',
        place: 'Milan, Italy',
        lon: 9.171,
        lat: 45.466,
        text: [
          'Leonardo da Vinci has come to the duke of Milan offering himself chiefly as a military engineer. On the end wall of a monastery dining hall he paints Christ telling his followers that one of them will betray him, each face and pair of hands answering differently.',
          'He paints slowly in an oil mixture of his own that begins to flake within his lifetime. His notebooks, in mirror writing, hold anatomy from dissection, flying machines, the flow of water: the record of a mind that takes all knowledge as one subject.',
        ],
      },
      {
        id: 'porto-seguro',
        hero: {
          file: 'porto-seguro.webp',
          alt: 'Portuguese sailors row ashore to a beach where Tupi people gather beneath palms.',
          credit:
            'Cabral lands at Porto Seguro, by Oscar Pereira da Silva, 1922. Public domain.',
        },
        quote: {
          text: 'The land is so favoured that, if it were rightly cultivated, it would yield everything.',
          by: 'Pêro Vaz de Caminha, letter to the king of Portugal, 1 May 1500',
          voice: 'porto-seguro.mp3',
        },
        when: '1500',
        title: 'The Portuguese land in Brazil',
        place: 'Porto Seguro, Brazil',
        lon: -39.06,
        lat: -16.44,
        text: [
          'Pedro Álvares Cabral, taking the second Portuguese fleet to India, swings far out into the Atlantic for the winds and sights a mountain to the west. He stays ten days, raises a cross, and trades hats for parrots and feather headdresses with the Tupi people of the shore.',
          'A clerk writes to the king describing a land with no gold but great promise. It is named for its red dye-wood, then planted with sugar. Over three centuries nearly five million enslaved Africans are brought to it, more than to any other country.',
        ],
      },
      {
        id: 'safavid',
        hero: {
          file: 'safavid.webp',
          alt: 'A painted Shah Ismail on horseback cuts down an enemy with his sword.',
          credit:
            'Shah Ismail at the battle of Chaldiran, Qajar painting of the nineteenth century. Public domain.',
        },
        quote: {
          text: 'My name is Shah Ismail. I am God’s mystery. I am the leader of all these warriors.',
          by: 'Shah Ismail, from his own Turkish verse',
          voice: 'safavid.mp3',
        },
        when: '1501',
        title: 'Shah Ismail makes Iran Shia',
        place: 'Tabriz, Iran',
        lon: 46.29,
        lat: 38.08,
        text: [
          'Ismail, fourteen years old and head of a militant Sufi order whose Turkmen followers believe him more than human, takes Tabriz and has himself crowned shah. He orders that the Shia form of Islam be preached in every mosque of a largely Sunni country.',
          'Within a decade he rules from the Euphrates to Afghanistan. Ottoman cannon stop him at Chaldiran in 1514, but the state and the faith he imposed hold. Iran has been a Shia country, set apart from its neighbours, ever since.',
        ],
      },
      {
        id: 'wang-yangming',
        hero: {
          file: 'wang-yangming.webp',
          alt: 'A long sheet of fast, slanting brush-written characters in columns, with red seals.',
          credit:
            'A letter from Wang Yangming to his father, in his own hand. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Knowledge is the beginning of action; action is the completion of knowledge.',
          by: 'Wang Yangming, Instructions for Practical Living',
          voice: 'wang-yangming.mp3',
        },
        when: '1508',
        title: 'Wang Yangming’s night at Longchang',
        place: 'Longchang, Guizhou, China',
        lon: 106.59,
        lat: 26.84,
        text: [
          'Wang Yangming, an official flogged at court for defending a colleague and banished to a post station in the malarial hills of Guizhou, sits up one night and shouts aloud. The principle of things, he sees, is not out in the world to be hunted through books; it is already in the mind.',
          'Everyone, he teaches, has an inborn sense of right, and to know the good without doing it is not yet to know it. He goes on to be the Ming’s most successful general, and his thought later stirs the samurai who remake Japan.',
        ],
      },
      {
        id: 'santo-domingo',
        hero: {
          file: 'santo-domingo.webp',
          alt: 'An engraving of Spanish soldiers hanging and burning native islanders.',
          credit:
            'Spanish cruelty in the Indies, engraving by Theodor de Bry for Las Casas’s account, 1598. Public domain.',
        },
        quote: {
          text: 'Tell me, by what right or justice do you hold these Indians in such cruel and horrible servitude? Are they not men? Do they not have rational souls?',
          by: 'Antonio de Montesinos, as Las Casas recorded the sermon',
          voice: 'santo-domingo.mp3',
        },
        when: '1511',
        title: 'A sermon against the conquerors',
        place: 'Santo Domingo, Hispaniola',
        lon: -69.88,
        lat: 18.47,
        text: [
          'In the first Spanish city of the Americas, eighteen years after Columbus, the native Taíno have been shared out among the colonists to dig gold, and are dying in tens of thousands. On the Sunday before Christmas a Dominican friar, Antonio de Montesinos, tells the governor and settlers from the pulpit that they are all in mortal sin.',
          'One listener, Bartolomé de las Casas, later frees his own Indians and spends fifty years arguing their cause before the Spanish crown. The question of whether all peoples have the same rights has been asked aloud.',
        ],
      },
      {
        id: 'melaka',
        hero: {
          file: 'melaka.webp',
          alt: 'A drawing of a town of thatched houses on a hillside, with a Portuguese fortress by the water.',
          credit:
            'Melaka, drawn by Gaspar Correia, about 1550–63. CC0.',
        },
        quote: {
          text: 'Whoever is lord of Malacca has his hand on the throat of Venice.',
          by: 'Tomé Pires, Portuguese apothecary, who lived there from 1512',
          voice: 'melaka.mp3',
        },
        when: '1511',
        title: 'The Portuguese take Melaka',
        place: 'Melaka, Malaysia',
        lon: 102.25,
        lat: 2.19,
        text: [
          'Melaka, founded a century earlier by a Malay prince and favoured by the fleets of Zheng He, sits where the monsoons of the Indian Ocean and the China Sea meet. Eighty-four languages are spoken in its streets; its sultans have carried Islam through the islands.',
          'Afonso de Albuquerque storms it with eighteen ships and builds a fortress from the stones of its mosques. Portugal now holds the gate of the spice trade, though the Muslim merchants simply move elsewhere. The Dutch take the town in 1641 and the British in 1795.',
        ],
      },
      {
        id: 'sistine',
        hero: {
          file: 'sistine.webp',
          alt: 'God, borne by angels, stretches his finger towards the reclining Adam’s hand.',
          credit:
            'The Creation of Adam, by Michelangelo, Sistine Chapel ceiling, about 1511. Public domain.',
        },
        quote: {
          text: 'My brush, above me all the time, dribbles paint, so that my face makes a fine floor for droppings. I am not in the right place. I am not a painter.',
          by: 'Michelangelo, sonnet to a friend',
          voice: 'sistine.mp3',
        },
        when: '1512',
        title: 'Michelangelo finishes the Sistine ceiling',
        place: 'Vatican, Rome',
        lon: 12.4545,
        lat: 41.903,
        also: ['Italy'],
        text: [
          'Pope Julius II orders Michelangelo, who insists he is a sculptor, to paint the ceiling of his chapel. For four years he works on a scaffold twenty metres up, head back, and covers five hundred square metres with the story of Genesis and more than three hundred figures.',
          'The popes of these years are rebuilding Rome as the most splendid city in Europe, and paying for it partly by selling indulgences. Five years after the ceiling is unveiled, a German friar objects.',
        ],
      },
      {
        id: 'wittenberg',
        hero: {
          file: 'wittenberg.webp',
          alt: 'Luther in a black habit stands before the emperor and the princes of the empire in a crowded hall.',
          credit:
            'Luther at the Diet of Worms, by Anton von Werner, 1877. Public domain.',
        },
        quote: {
          text: 'My conscience is captive to the Word of God. I cannot and I will not recant anything, for to go against conscience is neither right nor safe.',
          by: 'Martin Luther, before the emperor at Worms, 1521',
          voice: 'wittenberg.mp3',
        },
        when: '1517',
        title: 'Luther’s ninety-five theses',
        place: 'Wittenberg, Germany',
        lon: 12.65,
        lat: 51.867,
        text: [
          'A preacher is selling certificates that promise the buyer’s dead relatives release from purgatory, to pay for the new St Peter’s in Rome. Martin Luther, a friar who teaches the Bible at a small university, writes ninety-five points against the practice. Printers spread them across Germany in weeks.',
          'Summoned before the emperor, he will not take them back. He translates the Bible into German. Half of Europe leaves the Roman church, princes choose their subjects’ religion, and a century of religious war follows.',
        ],
      },
      {
        id: 'vijayanagara',
        hero: {
          file: 'vijayanagara.webp',
          alt: 'A tall stone gateway and pillared pavilion stand among ruins, in an old photograph.',
          credit:
            'The King’s Balance near the Vitthala temple, Hampi, 1856. Photo: Alexander Greenlaw, public domain.',
        },
        quote: {
          text: 'The size of this city seemed to me as large as Rome, and very beautiful to the sight. This is the best provided city in the world.',
          by: 'Domingo Paes, Portuguese horse trader',
          voice: 'vijayanagara.mp3',
        },
        when: 'c. 1520',
        title: 'Vijayanagara, city of victory',
        place: 'Hampi, Karnataka, India',
        lon: 76.46,
        lat: 15.335,
        text: [
          'Among granite boulders on the Tungabhadra river stands the capital of an empire that rules all of southern India. Its king, Krishnadevaraya, commands a huge army, writes poetry in Telugu, and is lavish to temples.',
          'Its markets sell diamonds, horses from Arabia and silk from China. In 1565 the city is sacked by an alliance of its northern neighbours and never lived in again. Its ruins cover some forty square kilometres.',
        ],
      },
      {
        id: 'tenochtitlan',
        hero: {
          file: 'tenochtitlan.webp',
          alt: 'Spanish horsemen and native allies storm the causeways of a lake city crowded with temples.',
          credit:
            'The conquest of Tenochtitlan, Mexican painting of the later seventeenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Broken spears lie in the roads; we have torn our hair in our grief. The houses are roofless now, and their walls are red with blood.',
          by: 'A Nahuatl lament from Tlatelolco, written within a few years',
          voice: 'tenochtitlan.mp3',
        },
        also: ['Spain'],
        when: '1521',
        title: 'Tenochtitlan falls',
        place: 'Tenochtitlan (Mexico City)',
        lon: -99.13,
        lat: 19.43,
        text: [
          'The Aztec island capital, larger than any city in Spain, falls after a siege by Hernán Cortés and tens of thousands of Indigenous allies who had their own reasons to fight the Aztecs.',
          'A smallpox epidemic during the siege kills a great part of the defenders. Mexico City is built on the ruins.',
        ],
      },
      {
        id: 'mactan',
        hero: {
          file: 'mactan.webp',
          alt: 'An engraving of a calm bay with boats and a volcanic peak behind.',
          credit:
            'The bay of Mactan, from a life of Magellan published in 1891. Public domain.',
        },
        quote: {
          text: 'They killed our mirror, our light, our comfort, and our true guide.',
          by: 'Antonio Pigafetta, who was wounded beside him',
          voice: 'mactan.mp3',
        },
        when: '1521',
        title: 'Magellan dies at Mactan',
        place: 'Mactan, Philippines',
        lon: 123.96,
        lat: 10.31,
        text: [
          'After ninety-nine days crossing the Pacific without fresh food, Magellan’s ships reach islands no European has seen. The ruler of Cebu accepts baptism and Spanish friendship. To impress him Magellan wades ashore on the neighbouring island with forty-nine men to punish a chief, Lapulapu, who will not submit. He is cut down in the shallows.',
          'Spain returns in 1565, names the islands for its king, and rules them from Manila for 333 years. Filipinos honour Lapulapu as the first to resist.',
        ],
      },
      {
        id: 'seville-1522',
        hero: {
          file: 'seville-1522.webp',
          alt: 'An engraved galleon in full sail, with a Latin verse boasting it was the first to sail round the world.',
          credit:
            'Magellan’s ship Victoria, detail from a map by Abraham Ortelius, 1590. Public domain.',
        },
        quote: {
          text: 'We had sailed fourteen thousand four hundred and sixty leagues, and furthermore had completed the circumnavigation of the world from east to west.',
          by: 'Antonio Pigafetta, one of the eighteen',
          voice: 'seville-1522.mp3',
        },
        when: '1522',
        title: 'The first voyage round the world',
        place: 'Seville, Spain',
        lon: -5.99,
        lat: 37.38,
        text: [
          'Three years earlier Ferdinand Magellan, a Portuguese in Spanish service, left this river with five ships and some 240 men to reach the Spice Islands by the west. He found a strait at the tip of South America and crossed an ocean far wider than anyone had guessed, and was killed in the Philippines.',
          'One ship, the Victoria, comes home under the Basque Juan Sebastián Elcano with eighteen Europeans aboard and a cargo of cloves that pays for the whole voyage. The Earth has been measured by sailing round it.',
        ],
      },
      {
        id: 'panipat',
        hero: {
          file: 'panipat.webp',
          alt: 'A crowded Mughal painting of cavalry, elephants and cannon clashing on a battlefield.',
          credit:
            'The battle of Panipat, from a Baburnama of 1598. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'By the grace and mercy of Almighty God, this difficult affair was made easy to us, and that mighty army, in the space of half a day, was laid in the dust.',
          by: 'Babur, Baburnama',
          voice: 'panipat.mp3',
        },
        when: '1526',
        title: 'Babur founds the Mughal empire',
        place: 'Panipat, India',
        lon: 76.97,
        lat: 29.39,
        text: [
          'Babur, a prince from Central Asia, defeats the sultan of Delhi using field artillery. His descendants rule most of the Indian subcontinent.',
          'At its height the Mughal empire is one of the richest states in the world, producing roughly a quarter of global manufactures. The Taj Mahal is its best-known monument.',
        ],
      },
      {
        id: 'kongo',
        hero: {
          file: 'kongo.webp',
          alt: 'An engraving of a Central African king enthroned among his court.',
          credit:
            'An African royal court, from Olfert Dapper’s description of Africa, 1668. Public domain.',
        },
        quote: {
          text: 'Each day the traders are kidnapping our people: children of this country, sons of our nobles and vassals, even people of our own family.',
          by: 'Afonso I of Kongo, letter to João III of Portugal',
          voice: 'kongo.mp3',
        },
        when: '1526',
        title: 'The king of Kongo protests',
        place: 'Mbanza Kongo, Angola',
        lon: 14.25,
        lat: -6.27,
        text: [
          'The kingdom of Kongo, south of the great river, welcomed the Portuguese in the 1480s. Its king Afonso is a devout Christian who reads Portuguese, sends his sons to Lisbon to study, and asks for teachers, doctors and carpenters. What comes instead is a demand for slaves for the sugar islands and Brazil.',
          'He writes to the king of Portugal as one Christian monarch to another. The trade grows regardless. Over three and a half centuries some twelve and a half million Africans are shipped across the Atlantic, more from this region than from any other.',
        ],
      },
      {
        id: 'cajamarca',
        hero: {
          file: 'cajamarca.webp',
          alt: 'Spanish soldiers seize the Inca emperor from his litter amid a struggling crowd.',
          credit:
            'Pizarro seizing the Inca of Peru, by John Everett Millais, 1846. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'He said that he would give a room full of gold, twenty-two feet long and seventeen wide, filled to a white line halfway up the wall.',
          by: 'Francisco de Xerez, Pizarro’s secretary',
          voice: 'cajamarca.mp3',
        },
        also: ['Spain', 'Ecuador', 'Bolivia'],
        when: '1532',
        title: 'Pizarro captures the Inca emperor',
        place: 'Cajamarca, Peru',
        lon: -78.51,
        lat: -7.16,
        text: [
          'The Inca empire runs 4,000 kilometres along the Andes, bound together by roads, storehouses and knotted-cord records. It has just come through an epidemic and a civil war.',
          'Francisco Pizarro, with fewer than 200 men, seizes the emperor Atahualpa in an ambush, takes a room of gold as ransom, and kills him anyway.',
        ],
      },
      {
        id: 'tanegashima',
        hero: {
          file: 'tanegashima.webp',
          alt: 'A folding screen of a Portuguese ship in port and its crew parading ashore in baggy trousers.',
          credit:
            'Namban screen, by Kanō Naizen, about 1600. Public domain.',
        },
        quote: {
          text: 'They carried with them an object two or three feet long, straight on the outside with a passage inside. Its light was like lightning, and its sound like rolling thunder.',
          by: 'Nanpo Bunshi, Record of the Musket, 1606',
          voice: 'tanegashima.mp3',
        },
        when: '1543',
        title: 'Guns reach Japan',
        place: 'Tanegashima, Japan',
        lon: 130.97,
        lat: 30.55,
        text: [
          'A Chinese junk carrying three Portuguese traders is blown ashore on a small island south of Kyushu. The lord of the island buys two of their matchlock guns and sets his swordsmith to copy them. Within a few years Japanese workshops are turning them out by the thousand.',
          'Japan has been at war with itself for a century. Warlords who mass gunners behind palisades destroy armies of mounted samurai, and three of them in turn unify the country by 1600. Jesuit missionaries arrive by the same ships and for a time win many converts.',
        ],
      },
      {
        id: 'frombork',
        hero: {
          file: 'frombork.webp',
          alt: 'Copernicus kneels on a tower roof at night, gazing up at the stars, with instruments around him.',
          credit:
            'Astronomer Copernicus, or Conversation with God, by Jan Matejko, 1872. Public domain.',
        },
        quote: {
          text: 'In the middle of all sits the Sun enthroned. In this most beautiful temple, could we place this luminary in any better position from which he can illuminate the whole at once?',
          by: 'Nicolaus Copernicus, On the Revolutions of the Heavenly Spheres',
          voice: 'frombork.mp3',
        },
        when: '1543',
        title: 'Copernicus moves the Earth',
        place: 'Frombork, Poland',
        lon: 19.68,
        lat: 54.36,
        text: [
          'Nicolaus Copernicus, a cathedral administrator on the Baltic coast who has studied in Kraków and Italy, has worked for thirty years on a new account of the heavens. The Sun, not the Earth, is at the centre; the Earth is a planet that turns daily and circles the Sun yearly.',
          'He lets the book be printed only at the end of his life, and is said to have seen a copy on the day he died. Few accept it for two generations. Then Kepler and Galileo take it up, and the Earth is no longer the middle of everything.',
        ],
      },
      {
        id: 'potosi',
        hero: {
          file: 'potosi.webp',
          alt: 'A painted bird’s-eye view of a city laid out in a grid at the foot of a red conical mountain.',
          credit:
            'Potosí and the Cerro Rico, by Gaspar Miguel de Berrío, 1758. CC0.',
        },
        quote: {
          text: 'A mouth of hell, into which a great mass of people enter every year, and are sacrificed by the greed of the Spaniards to their god.',
          by: 'Domingo de Santo Tomás, Dominican friar, 1550',
          voice: 'potosi.mp3',
        },
        when: '1545',
        title: 'The silver mountain of Potosí',
        place: 'Potosí, Bolivia',
        lon: -65.75,
        lat: -19.62,
        text: [
          'At four thousand metres in the Andes, an Andean herdsman finds silver ore on a red conical hill. Within sixty years the camp at its foot is a city of a hundred and sixty thousand, larger than London or Paris. Villages hundreds of kilometres away must each send a seventh of their men to work the shafts.',
          'The hill yields perhaps half the world’s silver for a century. Stamped into pieces of eight, it pays Spain’s armies, raises prices across Europe, and ends up in China and India in exchange for silk and spices.',
        ],
      },
      {
        id: 'benin',
        hero: {
          file: 'benin.webp',
          alt: 'A cast brass plaque of a Benin warrior chief holding a spear and a shield.',
          credit:
            'Plaque of a warrior, Benin, sixteenth to seventeenth century. Metropolitan Museum of Art, CC0.',
        },
        quote: {
          text: 'Its galleries are as big as those on the Exchange at Amsterdam, resting on wooden pillars covered from top to bottom with cast copper, on which are engraved the pictures of their war exploits.',
          by: 'Olfert Dapper, from the reports of Dutch traders, 1668',
          voice: 'benin.mp3',
        },
        when: 'c. 1550',
        title: 'The bronzes of Benin',
        place: 'Benin City, Nigeria',
        lon: 5.62,
        lat: 6.34,
        text: [
          'In the forest west of the Niger, the oba of Benin rules from a city of broad straight streets inside earth ramparts that run for thousands of kilometres. His guild of brass-casters, working by the lost-wax method, covers the wooden pillars of his palace with plaques showing kings, courtiers, leopards and Portuguese soldiers.',
          'Benin trades pepper, ivory and cloth with Europeans for four centuries on its own terms. In 1897 a British force burns the city and carries off some three thousand of the brasses, whose return is still being argued.',
        ],
      },
      {
        id: 'suleymaniye',
        hero: {
          file: 'suleymaniye.webp',
          alt: 'An engraving of a great domed mosque with four minarets rising over the city.',
          credit:
            'The Süleymaniye mosque, drawn by Melchior Lorck, 1570. Public domain.',
        },
        quote: {
          text: 'The people think of wealth and power as the greatest fate, but in this world a spell of health is the best state.',
          by: 'Suleiman, from his own verse',
          voice: 'suleymaniye.mp3',
        },
        when: '1557',
        title: 'Suleiman’s mosque',
        place: 'Constantinople (Istanbul)',
        lon: 28.964,
        lat: 41.016,
        text: [
          'Under Suleiman, whom Europeans call the Magnificent and his subjects the Lawgiver, the Ottoman empire runs from Hungary to Yemen and from Algiers to Baghdad. His armies have besieged Vienna; his fleets command the Mediterranean.',
          'His architect Sinan, a Christian-born conscript who rose through the army engineers, crowns a hill of the capital with a mosque whose dome answers Hagia Sophia, surrounded by colleges, a hospital, kitchens for the poor and baths. Sinan builds more than three hundred works in fifty years.',
        ],
      },
      {
        id: 'qi-jiguang',
        hero: {
          file: 'qi-jiguang.webp',
          alt: 'A painting of a sea fight: junks with ribbed sails crowd together, with small figures fighting on deck and in the water.',
          credit:
            'A battle between Chinese forces and Japanese pirates, anonymous Chinese painting. Rijksmuseum. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A title is not what I wish for. I wish only that the seas be calm.',
          by: 'Qi Jiguang',
          voice: 'qi-jiguang.mp3',
        },
        when: '1561',
        title: 'Qi Jiguang clears the coast of pirates',
        place: 'Taizhou, Zhejiang, China',
        lon: 121.42,
        lat: 28.66,
        text: [
          'The Ming forbids private sea trade, and trade turns to smuggling and raiding. Bands called Japanese pirates, most of them in fact Chinese, burn towns along the coast. The young commander Qi Jiguang recruits miners and farmers, drills them in teams of twelve, and wins nine battles at Taizhou in a month.',
          'In 1567 the court at last opens a legal port, and the raids die away. Through it pours silver from Japan and from Spanish America by way of Manila, drawn by Chinese silk and porcelain; it is the first trade to circle the globe.',
        ],
      },
      {
        id: 'st-basil',
        hero: {
          file: 'st-basil.webp',
          alt: 'A watercolour of St Basil’s cathedral with its many coloured onion domes.',
          credit:
            'St Basil’s, Moscow, nineteenth-century watercolour. Metropolitan Museum of Art, CC0.',
        },
        quote: {
          text: 'The Russian autocrats have from the beginning ruled their own realms themselves, and not the boyars and grandees.',
          by: 'Ivan IV, letter to Prince Kurbsky',
          voice: 'st-basil.mp3',
        },
        when: '1561',
        title: 'Ivan the Terrible’s cathedral',
        place: 'Moscow, Russia',
        lon: 37.623,
        lat: 55.7525,
        text: [
          'The princes of Moscow, once tax collectors for the Mongol khans, have gathered the Russian lands and call themselves tsar, Caesar. Ivan IV takes the Tatar capital of Kazan in 1552 and opens the Volga and Siberia to Russian expansion. To mark it he builds, beside the Kremlin, a cluster of nine chapels under striped and twisted domes.',
          'His later reign is a terror of executions carried out by black-clad horsemen. Russia emerges as a vast autocracy in which noble and peasant alike are the ruler’s servants.',
        ],
      },
      {
        id: 'acapulco',
        hero: {
          file: 'acapulco.webp',
          alt: 'A bird’s-eye view of a sheltered bay with a fort and ships at anchor.',
          credit:
            'The port of Acapulco, after Adrian Boot, 1628. Public domain.',
        },
        quote: {
          text: 'The voyage from the Philippine islands to America may be called the longest and most dreadful of any in the world.',
          by: 'Gemelli Careri, Italian traveller who made the crossing in 1697',
          voice: 'acapulco.mp3',
        },
        when: '1565',
        title: 'The Manila galleon',
        place: 'Acapulco, Mexico',
        lon: -99.9,
        lat: 16.85,
        text: [
          'The friar and navigator Andrés de Urdaneta finds the way back across the Pacific from the Philippines, by sailing far north to catch the westerly winds. For two hundred and fifty years, one or two great ships a year make the crossing each way between Manila and Acapulco.',
          'American silver goes west to buy Chinese silk and porcelain; mule trains carry the goods across Mexico to ships for Spain. Asia, the Americas and Europe are joined in a single circuit of trade for the first time. A third of the New World’s silver ends in China.',
        ],
      },
      {
        id: 'fatehpur-sikri',
        hero: {
          file: 'fatehpur-sikri.webp',
          alt: 'Akbar, seated under a canopy, listens to two black-robed Jesuits and other scholars debate.',
          credit:
            'Akbar holding a religious debate, from an Akbarnama, about 1605. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Jesus, son of Mary, said: The world is a bridge. Pass over it, but build no houses upon it.',
          by: 'Inscription on Akbar’s gate at Fatehpur Sikri',
          voice: 'fatehpur-sikri.mp3',
        },
        when: '1575',
        title: 'Akbar opens a house of debate',
        place: 'Fatehpur Sikri, India',
        lon: 77.66,
        lat: 27.09,
        text: [
          'Akbar, grandson of Babur, rules most of northern India from a new city of red sandstone. He cannot read, and has books read to him every day. On Thursday nights he gathers Muslim scholars, then Hindus, Jains, Parsis and Jesuits from Goa, to argue about religion in front of him.',
          'He abolishes the tax on non-Muslims, marries Rajput princesses and gives their kinsmen high command. The empire he organises, with its ranked officials and measured land revenue, lasts a century and a half.',
        ],
      },
      {
        id: 'ricci',
        also: ['China', 'Italy'],
        hero: {
          file: 'ricci.webp',
          alt: 'A very large old map of the world in Chinese, the continents tinted, with the Pacific in the middle and China near the centre.',
          credit:
            'Map of the Ten Thousand Countries of the Earth, by Matteo Ricci, first printed in Beijing in 1602 (later coloured copy). Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Of all the pagan sects known to Europe, I know of no people who fell into fewer errors in the early ages of their antiquity than did the Chinese.',
          by: 'Matteo Ricci, journals',
          voice: 'ricci.mp3',
        },
        when: '1582',
        title: 'Matteo Ricci lands at Macau',
        place: 'Macau, China',
        lon: 113.54,
        lat: 22.2,
        text: [
          'The Portuguese have held a trading post at Macau since 1557. An Italian Jesuit arrives there, learns to read and write classical Chinese, puts on a scholar’s robe, and works his way north over eighteen years to Beijing, where the emperor lets him stay.',
          'Ricci brings clocks, prisms and a map of the world with China near the middle, and wins friends by his memory and his mathematics. His letters home give Europe its first informed picture of China, and a flattering one.',
        ],
      },
      {
        id: 'armada',
        hero: {
          file: 'armada.webp',
          alt: 'Burning ships and billowing sails in a smoke-filled battle at sea.',
          credit:
            'The defeat of the Spanish Armada, by Philip James de Loutherbourg, 1796. National Maritime Museum, public domain.',
        },
        quote: {
          text: 'I know I have the body of a weak and feeble woman; but I have the heart and stomach of a king, and of a king of England too.',
          by: 'Elizabeth I, to her army at Tilbury',
          voice: 'armada.mp3',
        },
        when: '1588',
        title: 'The Spanish Armada',
        place: 'Tilbury, England',
        lon: 0.375,
        lat: 51.45,
        text: [
          'Philip II of Spain, the richest king in Europe, sends a hundred and thirty ships to carry an army across the Channel and put a Catholic on the English throne. Faster English ships harry them up the Channel and scatter them with fireships. Storms wreck a third of the fleet on the coasts of Scotland and Ireland.',
          'Elizabeth rides out to her troops at the mouth of the Thames. England stays Protestant, and learns to think of itself as a power at sea.',
        ],
      },
      {
        id: 'journey-west',
        hero: {
          file: 'journey-west.webp',
          alt: 'An open woodblock-printed book with two pictures: a monkey with a staff before a seated figure, and ladies among clouds.',
          credit:
            'Journey to the West, the Shidetang edition printed at Nanjing in 1592. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Emperors take it in turns; next year it will be my turn.',
          by: 'The Monkey King, in Journey to the West',
          voice: 'journey-west.mp3',
        },
        when: '1592',
        title: 'Journey to the West is printed',
        place: 'Huai’an, Jiangsu, China',
        lon: 119.02,
        lat: 33.6,
        text: [
          'A Nanjing publisher issues a novel of a hundred chapters, thought to be by Wu Cheng’en of Huai’an. A monkey born from a stone learns magic, makes havoc in Heaven, and is set to guard a timid monk on the road to India, with a greedy pig and a river ogre for company.',
          'Cheap printing and a growing reading public make this the age of the great Chinese novels, written in everyday speech: Three Kingdoms, Water Margin, and this one. Monkey has never since been out of the theatre, or more lately off the screen.',
        ],
      },
      {
        id: 'myeongnyang',
        hero: {
          file: 'myeongnyang.webp',
          alt: 'A full-size model of a turtle ship with a dragon-head prow and a spiked roof.',
          credit:
            'A replica of a Korean turtle ship, Cartagena, Colombia. Photo: Anfecaro, CC0.',
        },
        quote: {
          text: 'Your Majesty, I still have twelve warships. Those who seek death shall live; those who seek life shall die.',
          by: 'Admiral Yi Sun-sin',
          voice: 'myeongnyang.mp3',
        },
        when: '1597',
        title: 'Yi Sun-sin holds the strait',
        place: 'Myeongnyang strait, South Korea',
        lon: 126.31,
        lat: 34.57,
        text: [
          'Japan’s new ruler, Hideyoshi, invades Korea with 150,000 men as a road to China. On land they sweep north; at sea Admiral Yi Sun-sin, with cannon and iron-roofed turtle ships, sinks their supply fleets again and again. Dismissed through court intrigue, he is recalled after his successor loses almost the whole navy.',
          'With thirteen ships he meets more than a hundred and thirty in a narrow tide-race and wins without losing one. The invasion ends the next year, leaving Korea devastated and Ming China fatally weakened.',
        ],
      },
      {
        id: 'peony-pavilion',
        hero: {
          file: 'peony-pavilion.webp',
          alt: 'A page of large, bold printed Chinese characters in columns, with a red seal at the corner.',
          credit:
            'The author’s preface to The Peony Pavilion, from an early printed edition. Library of Congress, World Digital Library. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Love comes from no one knows where, and goes ever deeper. The living may die of it, and by it the dead may live again.',
          by: 'Tang Xianzu, preface to The Peony Pavilion',
          voice: 'peony-pavilion.mp3',
        },
        when: '1598',
        title: 'Tang Xianzu writes The Peony Pavilion',
        place: 'Linchuan, Jiangxi, China',
        lon: 116.36,
        lat: 27.95,
        text: [
          'Tang Xianzu, who has left office after criticising the government, writes a play in fifty-five scenes. A governor’s daughter falls asleep in a garden, dreams of a young scholar, and dies of longing; three years later he finds her portrait, and love brings her back from the grave.',
          'Sung in the soft kunqu style, it is the most loved of all Chinese operas, and young women are said to have died of reading it. Its author dies in 1616, the same year as Shakespeare.',
        ],
      },
      {
        id: 'isfahan',
        hero: {
          file: 'isfahan.webp',
          alt: 'A vast sandy square lined with arcades, a blue-tiled mosque and minarets at its far end.',
          credit:
            'The great square of Isfahan, by Pascal Coste, published 1867. Public domain.',
        },
        quote: {
          text: 'Isfahan is half the world.',
          by: 'Persian saying of the time',
          voice: 'isfahan.mp3',
        },
        when: '1598',
        title: 'Shah Abbas builds Isfahan',
        place: 'Isfahan, Iran',
        lon: 51.677,
        lat: 32.657,
        text: [
          'Shah Abbas moves his capital to the centre of the plateau and lays out a new city beside the old: a square half a kilometre long for polo and markets, with a blue-tiled mosque at one end, a palace on one side, and a covered bazaar leading off.',
          'He settles Armenian silk merchants in their own suburb and welcomes English and Dutch traders, monks and envoys. With some half a million people, gardens and bridges, Isfahan is among the largest and handsomest cities in the world.',
        ],
      },
      {
        id: 'globe',
        hero: {
          file: 'globe.webp',
          alt: 'An engraved panorama of London from across the Thames, with spires, the bridge and Bankside’s playhouses.',
          credit:
            'Panorama of London by Claes Visscher, 1616. Public domain.',
        },
        quote: {
          text: 'All the world’s a stage, and all the men and women merely players.',
          by: 'William Shakespeare, As You Like It, 1599',
          voice: 'globe.mp3',
        },
        when: '1599',
        title: 'The Globe opens',
        place: 'Bankside, London, England',
        lon: -0.097,
        lat: 51.508,
        text: [
          'A company of actors pulls down its old theatre and carries the timbers across the Thames to build a new one, round and open to the sky, with room for three thousand. One of the sharers, William Shakespeare, writes about two plays a year for it.',
          'Apprentices pay a penny to stand; lords sit in the galleries. In the next decade this stage sees Hamlet, Othello, King Lear and Macbeth for the first time. No other writer has so marked a language, or been played in so many others.',
        ],
      },
      {
        id: 'amsterdam',
        hero: {
          file: 'amsterdam.webp',
          alt: 'The great new town hall on the Dam, a broad classical building with a domed tower.',
          credit:
            'The town hall on the Dam, Amsterdam, by Gerrit Berckheyde, 1672. Rijksmuseum, public domain.',
        },
        quote: {
          text: 'In this great city, everyone but myself being engaged in trade, each is so attentive to his own profit that I could live here all my life without ever being noticed by anyone.',
          by: 'René Descartes, letter from Amsterdam, 1631',
          voice: 'amsterdam.mp3',
        },
        when: '1602',
        title: 'Amsterdam’s golden age',
        place: 'Amsterdam, Netherlands',
        lon: 4.9,
        lat: 52.37,
        text: [
          'Seven small provinces in rebellion against Spain have made themselves a republic of merchants. In 1602 they found the Dutch East India Company, whose shares anyone may buy and sell; a stock exchange and a public bank follow. Dutch ships carry half the trade of Europe.',
          'There is no court and little persecution. Jews expelled from Spain, French Protestants and banned books all find room. Rembrandt and Vermeer paint for ordinary buyers, and Amsterdam builds its rings of canals.',
        ],
      },
      {
        id: 'edo',
        hero: {
          file: 'edo.webp',
          alt: 'A folding screen crowded with armies of mounted samurai and banners on a battlefield among hills.',
          credit:
            'The battle of Sekigahara, which won Ieyasu the country, on a folding screen of 1854. Public domain.',
        },
        quote: {
          text: 'The people of this island of Japan are good of nature, courteous above measure, and valiant in war. I mean, not a land better governed in the world by civil policy.',
          by: 'William Adams, English pilot in Ieyasu’s service, letter of 1611',
          voice: 'edo.mp3',
        },
        when: '1603',
        title: 'The Tokugawa shogunate begins',
        place: 'Edo (Tokyo), Japan',
        lon: 139.77,
        lat: 35.68,
        text: [
          'Tokugawa Ieyasu ends more than a century of civil war and governs from Edo. His successors tightly restrict foreign contact.',
          'Japan has over 250 years of internal peace. Edo grows past a million people, with a lively culture of theatre, publishing and woodblock prints.',
        ],
      },
      {
        id: 'golden-temple',
        hero: {
          file: 'golden-temple.webp',
          alt: 'The gilded temple in the middle of its pool at Amritsar, painted in soft watercolour.',
          credit:
            'The Golden Temple, Amritsar, watercolour by Charlotte Canning, 1860. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'There is one God. Truth is his name. He is the creator, without fear, without hate, timeless and without form.',
          by: 'Guru Nanak, the opening words of the Sikh scripture',
          voice: 'golden-temple.mp3',
        },
        when: '1604',
        title: 'The Sikh scripture is installed',
        place: 'Amritsar, Punjab, India',
        lon: 74.876,
        lat: 31.62,
        text: [
          'A century after Guru Nanak began to teach that there is one God and no caste before him, the fifth Sikh Guru, Arjan, gathers the hymns of his predecessors, and of Hindu and Muslim saints, into one book. He places it in a temple set in a pool at Amritsar, with a door on each side.',
          'Two years later Arjan dies in Mughal custody. The Sikhs become a people in arms, and the tenth Guru declares that after him the book itself will be their Guru.',
        ],
      },
      {
        id: 'quixote',
        hero: {
          file: 'quixote.webp',
          alt: 'A lanky knight on a thin horse and his squire on a donkey ride through a rocky landscape.',
          credit:
            'Don Quixote and Sancho Panza, by Honoré Daumier, 1866–68. Public domain.',
        },
        quote: {
          text: 'In a village of La Mancha, the name of which I have no desire to call to mind, there lived not long since one of those gentlemen that keep a lance in the lance-rack, an old buckler, a lean hack, and a greyhound for coursing.',
          by: 'Miguel de Cervantes, Don Quixote, opening',
          voice: 'quixote.mp3',
        },
        when: '1605',
        title: 'Don Quixote',
        place: 'La Mancha, Spain',
        lon: -3.12,
        lat: 39.4,
        text: [
          'Spain is the greatest power in Europe, paid for by the silver of Mexico and Peru, and already living beyond its means. Miguel de Cervantes, an old soldier who has lost the use of a hand in battle, been a slave in Algiers and a prisoner for debt, publishes the story of a poor gentleman driven mad by reading romances of chivalry.',
          'The knight who takes windmills for giants and his shrewd squire Sancho Panza are read across Europe within a decade. The book is often called the first modern novel.',
        ],
      },
      {
        id: 'xu-guangqi',
        hero: {
          file: 'xu-guangqi.webp',
          alt: 'An engraving of two men in long robes standing either side of an altar: a bearded Jesuit in a tall hat and a Chinese official.',
          credit:
            'Matteo Ricci and Xu Guangqi, from Athanasius Kircher’s China Illustrata, 1667. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This book has four things it has no need of: no need to doubt, no need to guess, no need to test, no need to change.',
          by: 'Xu Guangqi, on Euclid’s Elements',
          voice: 'xu-guangqi.mp3',
        },
        when: '1607',
        title: 'Euclid in Chinese',
        place: 'Shanghai, China',
        lon: 121.44,
        lat: 31.19,
        text: [
          'Xu Guangqi, a scholar from Shanghai, sits with Matteo Ricci every afternoon for a year. Ricci explains Euclid aloud and Xu writes it down in Chinese, inventing as he goes the words for point, line, plane and angle that are still in use.',
          'Xu is baptised, rises to be a grand secretary, reforms the calendar with Jesuit astronomy, and writes a great book on farming that urges the planting of the sweet potato, newly come from America. The district where he is buried, Xujiahui, is named after his family.',
        ],
      },
      {
        id: 'quebec',
        hero: {
          file: 'quebec.webp',
          alt: 'An engraving of Champlain’s fortified wooden storehouse and dwellings, with a moat and lettered parts.',
          credit:
            'The Habitation at Quebec, from Champlain’s Voyages, 1613. Public domain.',
        },
        quote: {
          text: 'I searched for a place suitable for our settlement, but I could find none more convenient or better situated than the point of Quebec, which was covered with nut trees.',
          by: 'Samuel de Champlain, Voyages',
          voice: 'quebec.mp3',
        },
        when: '1608',
        title: 'Champlain founds Quebec',
        place: 'Quebec, Canada',
        lon: -71.2,
        lat: 46.81,
        text: [
          'Where the St Lawrence narrows beneath a cliff, Samuel de Champlain builds a wooden fort and storehouse for the fur trade. Twenty of his twenty-eight men die the first winter. He survives by alliance with the Algonquin and Huron, joining their wars and sending young Frenchmen to live in their villages.',
          'New France reaches down the Great Lakes and the Mississippi to the Gulf, but has few settlers. Britain takes it in 1763. Its people keep their language and law, and Canada becomes a country of two founding European peoples and many first nations.',
        ],
      },
      {
        id: 'galileo',
        hero: {
          file: 'galileo.webp',
          alt: 'Galileo shows his telescope to the Doge of Venice and his senators by a window over the lagoon.',
          credit:
            'Galileo and the Doge of Venice, fresco by Giuseppe Bertini, 1858. Public domain.',
        },
        quote: {
          text: 'Philosophy is written in this grand book, the universe, which stands continually open to our gaze. It is written in the language of mathematics.',
          by: 'Galileo Galilei, The Assayer, 1623',
          voice: 'galileo.mp3',
        },
        when: '1610',
        title: 'Galileo turns a telescope on the sky',
        place: 'Padua, Italy',
        lon: 11.877,
        lat: 45.407,
        text: [
          'Galileo Galilei, professor of mathematics at Padua, hears of a Dutch spyglass, builds a better one and points it upward. He sees mountains on the Moon, countless stars in the Milky Way, and four moons circling Jupiter: proof that not everything goes round the Earth.',
          'He argues ever more openly that the Earth goes round the Sun. In 1633 the Inquisition makes him deny it and confines him to his house for life. He has by then shown that nature is to be questioned by measurement and experiment.',
        ],
      },
      {
        id: 'guaman-poma',
        hero: {
          file: 'guaman-poma.webp',
          alt: 'A pen drawing of Andeans carrying a seated mummy of the Inca in a procession.',
          credit:
            'A drawing from Guaman Poma’s letter to the king, about 1615. Public domain.',
        },
        quote: {
          text: 'And there is no remedy.',
          by: 'Felipe Guaman Poma, the refrain of his letter',
          voice: 'guaman-poma.mp3',
        },
        when: '1615',
        title: 'An Andean writes to the king',
        place: 'Lima, Peru',
        lon: -77.03,
        lat: -12.05,
        text: [
          'Felipe Guaman Poma, an Andean nobleman of about eighty who has worked as an interpreter for Spanish officials, finishes a letter to Philip III of nearly twelve hundred pages, with four hundred drawings of his own. It describes the Inca past, and the present cruelty of priests, magistrates and mine-owners.',
          'He proposes that Peru be governed by Andeans under the king. The letter never has an answer, and lies unread in the royal library of Denmark until 1908. It is the fullest picture we have of the conquest seen from below.',
        ],
      },
      {
        id: 'plymouth',
        hero: {
          file: 'plymouth.webp',
          alt: 'A small sailing ship rides at anchor in a quiet harbour at dusk.',
          credit:
            'The Mayflower in Plymouth Harbor, by William Halsall, 1882. Public domain.',
        },
        quote: {
          text: 'We covenant and combine ourselves together into a civil body politic, for our better ordering and preservation.',
          by: 'The Mayflower Compact',
          voice: 'plymouth.mp3',
        },
        when: '1620',
        title: 'The Mayflower lands',
        place: 'Plymouth, Massachusetts, United States',
        lon: -70.66,
        lat: 41.96,
        text: [
          'A hundred and two English passengers, about half of them religious separatists who have already tried exile in Holland, reach Cape Cod in November, far north of where they are licensed to settle. Before going ashore the men sign an agreement to make their own laws and obey them.',
          'Half die in the first winter. The rest survive on the stored corn and cleared fields of a Wampanoag village that an epidemic has just emptied, and with the help of its neighbours. Twenty thousand more Puritans follow within a generation.',
        ],
      },
      {
        id: 'banda',
        hero: {
          file: 'banda.webp',
          alt: 'A moated stone fort with a second fort on the hill behind.',
          credit:
            'Fort Nassau and Fort Belgica on Banda Neira, about 1875–80. Rijksmuseum, CC0.',
        },
        quote: {
          text: 'We cannot carry on trade without war, nor war without trade.',
          by: 'Jan Pieterszoon Coen, letter to the company’s directors, 1614',
          voice: 'banda.mp3',
        },
        when: '1621',
        title: 'The Dutch seize the nutmeg islands',
        place: 'Banda Islands, Indonesia',
        lon: 129.9,
        lat: -4.52,
        text: [
          'Nutmeg and mace grow on six tiny islands and nowhere else, and in Europe are worth more than their weight in silver. The Dutch East India Company, the first company to sell shares to the public, wants every nut. Its governor, Jan Pieterszoon Coen, lands with two thousand men.',
          'Of some fifteen thousand Bandanese, about a thousand are left when he has finished; the rest are killed, starved or sold. The islands are replanted with slaves. For a century and a half the company, ruling from Batavia on Java, pays dividends of around eighteen per cent.',
        ],
      },
      {
        id: 'dejima',
        hero: {
          file: 'dejima.webp',
          alt: 'A Dutchman in a blue coat and cocked hat stands with a companion and a servant.',
          credit:
            'A Dutchman at Dejima with his servant, by Kawahara Keiga. Public domain.',
        },
        quote: {
          text: 'Japanese ships are strictly forbidden to leave for foreign countries. No Japanese is permitted to go abroad.',
          by: 'Edict of the shogunate, 1635',
          voice: 'dejima.mp3',
        },
        when: '1641',
        title: 'Japan closes its doors',
        place: 'Dejima, Nagasaki, Japan',
        lon: 129.873,
        lat: 32.743,
        text: [
          'The Tokugawa shoguns come to fear that Christianity is the advance guard of Spanish conquest. They ban the faith, crush a rising of Christian peasants, expel the Portuguese and forbid Japanese to travel abroad. The only Europeans allowed to stay are the Dutch, confined to an artificial island a hundred and twenty metres long in Nagasaki harbour.',
          'For two centuries one or two Dutch ships a year bring news, clocks and books on medicine. Japan trades with China and Korea, stays at peace, and its cities and arts flourish.',
        ],
      },
      {
        id: 'ming-falls',
        hero: {
          file: 'ming-falls.webp',
          alt: 'A watercolour of a walled fort on a low headland by the sea, with pink mountains behind.',
          credit:
            'Shanhaiguan, where the Great Wall meets the sea. Watercolour by J. R. Harding. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Open the gates and welcome the Dashing King; when the Dashing King comes, no one pays tax.',
          by: 'Rhyme sung by the followers of Li Zicheng',
          voice: 'ming-falls.mp3',
        },
        when: '1644',
        title: 'The Ming falls and the Manchus enter Beijing',
        place: 'Beijing, China',
        lon: 116.39,
        lat: 39.925,
        text: [
          'Years of cold, drought and unpaid soldiers have filled north China with rebels. Their leader Li Zicheng, once a postal courier, takes Beijing in April, and the last Ming emperor hangs himself from a tree on the hill behind his palace.',
          'The general holding the pass at Shanhaiguan lets in the Manchu army from the north-east rather than submit to the rebels. Li holds the capital for forty-two days. The Manchus’ Qing dynasty holds it for 268 years.',
        ],
      },
      {
        id: 'queue-order',
        hero: {
          file: 'queue-order.webp',
          alt: 'An old photograph of a street barber shaving the forehead of a seated man whose hair hangs in a long plait.',
          credit:
            'A street barber at Hankou, late nineteenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Keep your hair and lose your head; keep your head and lose your hair.',
          by: 'Saying at the time of the Qing haircutting order',
          voice: 'queue-order.mp3',
        },
        when: '1645',
        title: 'Hair or head',
        place: 'Jiangyin, Jiangsu, China',
        lon: 120.28,
        lat: 31.92,
        text: [
          'The new rulers order every Chinese man to shave the front of his head and wear the rest in a plait, as Manchus do, within ten days. To men raised to think their hair a gift from their parents, it is an outrage, and towns that had surrendered quietly now take up arms.',
          'The small walled city of Jiangyin holds out for eighty-one days against cannon; almost no one inside is left alive. The queue is worn for the next two and a half centuries, and cutting it off becomes the mark of a revolutionary.',
        ],
      },
      {
        id: 'taj-mahal',
        hero: {
          file: 'taj-mahal.webp',
          alt: 'The white dome and minarets of the Taj Mahal seen above dark cypress trees.',
          credit:
            'The Taj Mahal, 1860s. Photo: Samuel Bourne, Cleveland Museum of Art, CC0.',
        },
        quote: {
          text: 'I decidedly think that this monument deserves much more to be numbered among the wonders of the world than the pyramids of Egypt.',
          by: 'François Bernier, French physician at the Mughal court',
          voice: 'taj-mahal.mp3',
        },
        when: 'c. 1648',
        title: 'The Taj Mahal is completed',
        place: 'Agra, India',
        lon: 78.042,
        lat: 27.175,
        text: [
          'Mumtaz Mahal, wife of the Mughal emperor Shah Jahan, dies giving birth to their fourteenth child. He has a tomb built for her on the bank of the Yamuna: white marble from Rajasthan, inlaid with jasper, jade and carnelian, set at the end of a garden laid out as paradise.',
          'Some twenty thousand people work on it for about seventeen years. Shah Jahan is deposed by his son and spends his last years in Agra fort, within sight of it, and is buried there beside her.',
        ],
      },
      {
        id: 'westphalia',
        hero: {
          file: 'westphalia.webp',
          alt: 'Dozens of envoys in black crowd a council chamber, hands raised to swear to the treaty.',
          credit:
            'The ratification of the treaty of Münster, by Gerard ter Borch, 1648. Public domain.',
        },
        quote: {
          text: 'That there shall be a Christian and universal peace, and a perpetual, true, and sincere amity.',
          by: 'Treaty of Westphalia, article 1',
          voice: 'westphalia.mp3',
        },
        when: '1648',
        title: 'The Peace of Westphalia',
        place: 'Münster, Germany',
        lon: 7.628,
        lat: 51.962,
        text: [
          'A war begun in 1618 over the religion of Bohemia has drawn in Denmark, Sweden, France and Spain, and been fought mostly on German soil by armies that live off the country. Perhaps a third of Germany’s people are dead. After four years of talks in two Westphalian towns, a hundred and nine delegations sign.',
          'Each ruler is to be master in his own territory, in religion as in everything, and the pope’s protest is ignored. The idea of a Europe of sovereign states that do not interfere within each other’s borders dates from here.',
        ],
      },
      {
        id: 'regicide',
        hero: {
          file: 'regicide.webp',
          alt: 'A crowd watches the execution of Charles I on a scaffold outside the Banqueting House; portraits frame the scene.',
          credit:
            'The execution of Charles I, contemporary painting formerly attributed to Jan Weesop. Public domain.',
        },
        quote: {
          text: 'The poorest he that is in England hath a life to live, as the greatest he.',
          by: 'Colonel Thomas Rainsborough, in the army’s debates at Putney, 1647',
          voice: 'regicide.mp3',
        },
        when: '1649',
        title: 'England tries and beheads its king',
        place: 'Whitehall, London, England',
        lon: -0.126,
        lat: 51.504,
        text: [
          'Charles I has tried to rule and tax without Parliament, and lost a civil war against it. The army that beat him, full of men who read the Bible for themselves and debate who should have the vote, puts him on trial for making war on his own people. He is beheaded outside his banqueting house.',
          'England is a republic for eleven years, then takes back a king. But in 1689 Parliament sets down that no king may suspend laws or tax without its consent.',
        ],
      },
      {
        id: 'sacred-edict',
        hero: {
          file: 'sacred-edict.webp',
          alt: 'A young emperor in a plain grey robe and red cap sits at a writing table, brush in hand, before a painted dragon screen.',
          credit:
            'The Kangxi emperor at his writing table, anonymous court painting. Palace Museum, Beijing. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Esteem most highly filial piety and brotherly submission, in order to give due weight to human relationships.',
          by: 'The Kangxi emperor, first maxim of the Sacred Edict',
          voice: 'sacred-edict.mp3',
        },
        when: '1670',
        title: 'The Kangxi emperor’s Sacred Edict',
        place: 'Beijing, China',
        lon: 116.4,
        lat: 39.91,
        text: [
          'Kangxi comes to the throne at seven, and at sixteen issues sixteen maxims on family duty, thrift, schooling and paying taxes on time, to be read aloud in every village twice a month. A Manchu emperor is presenting himself as a Confucian sage.',
          'He reigns for sixty-one years, longer than any other emperor. He puts down a great rebellion in the south, takes Taiwan, fixes the border with Russia by treaty, studies geometry with Jesuits, and has them map his whole empire.',
        ],
      },
      {
        id: 'versailles',
        hero: {
          file: 'versailles.webp',
          alt: 'A bird’s-eye view of the palace of Versailles, its avenues and gardens stretching to the horizon.',
          credit:
            'Versailles, by Pierre Patel, about 1668. Public domain.',
        },
        quote: {
          text: 'With an almanac and a watch, one could, three hundred leagues away, say with accuracy what he was doing.',
          by: 'The duc de Saint-Simon, Memoirs',
          voice: 'versailles.mp3',
        },
        when: '1682',
        title: 'Louis XIV moves to Versailles',
        place: 'Versailles, France',
        lon: 2.12,
        lat: 48.805,
        text: [
          'Louis XIV, who as a boy was driven from Paris by rebellious nobles, moves court and government to a palace built on a marsh twenty kilometres away. Ten thousand people live in and around it. Great nobles compete to hand the king his shirt.',
          'Kept there, they cannot plot in their provinces. France has the largest army in Europe and its language becomes that of every court. Rulers from Vienna to St Petersburg build their own Versailles. Its wars and splendour leave the crown deep in debt.',
        ],
      },
      {
        id: 'vienna-1683',
        hero: {
          file: 'vienna-1683.webp',
          alt: 'A panorama of the relief army sweeping down from the hills towards Vienna and the Ottoman camp.',
          credit:
            'The battle of Vienna, by Frans Geffels. Public domain.',
        },
        quote: {
          text: 'We came, we saw, God conquered.',
          by: 'John III Sobieski, king of Poland, to the pope',
          voice: 'vienna-1683.mp3',
        },
        when: '1683',
        title: 'The siege of Vienna is broken',
        place: 'Vienna, Austria',
        lon: 16.37,
        lat: 48.21,
        text: [
          'An Ottoman army of more than a hundred thousand surrounds the capital of the Habsburg emperors and mines its walls for two months. The city is days from falling when a relief force of Germans and Poles comes down from the hills behind it. The king of Poland, John Sobieski, leads the largest cavalry charge in history.',
          'The Ottomans never threaten central Europe again, and within sixteen years have lost Hungary. The captured stores of coffee, it is said, supply Vienna’s first coffee house.',
        ],
      },
      {
        id: 'principia',
        hero: {
          file: 'principia.webp',
          alt: 'The printed title page of Newton’s Principia Mathematica, 1687.',
          credit:
            'Title page of the first edition of the Principia. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Every body perseveres in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed thereon.',
          by: 'Isaac Newton, Principia, the first law of motion',
          voice: 'principia.mp3',
        },
        when: '1687',
        title: 'Newton publishes the Principia',
        place: 'Cambridge, England',
        lon: 0.12,
        lat: 52.2,
        text: [
          'Isaac Newton shows that the same laws of motion and gravity govern a falling apple and the orbit of the Moon, and expresses them in mathematics.',
          'The book builds on work by scholars from many cultures and caps what is called the Scientific Revolution: the conviction that nature can be understood through experiment and calculation.',
        ],
      },
      {
        id: 'basho',
        hero: {
          file: 'basho.webp',
          alt: 'A handscroll of Japanese calligraphy beside a sketch of travellers on the road.',
          credit:
            'The Narrow Road to the Deep North, copied and illustrated by Yosa Buson, 1779. Public domain.',
        },
        quote: {
          text: 'The months and days are the travellers of eternity. The years that come and go are also voyagers.',
          by: 'Matsuo Basho, The Narrow Road to the Deep North',
          voice: 'basho.mp3',
        },
        when: '1689',
        title: 'Basho walks the narrow road north',
        place: 'Hiraizumi, Japan',
        lon: 141.1,
        lat: 39.0,
        text: [
          'Matsuo Basho, the most admired poet in Edo, sells his house and sets out on foot with one companion for the remote north. In five months he walks some 2,400 kilometres, visiting places made famous by older poets, and writes a short account in prose and seventeen-syllable verse.',
          'Among the grass-grown ruins of Hiraizumi, once a splendid capital, he writes of summer grasses, all that remains of warriors’ dreams. He makes the haiku a serious art, read and imitated today in every language.',
        ],
      },
      {
        id: 'sor-juana',
        hero: {
          file: 'sor-juana.webp',
          alt: 'Sor Juana in a nun’s habit, with the large painted badge worn by her order on her breast.',
          credit:
            'Sor Juana Inés de la Cruz, by Fray Miguel de Herrera, 1732. Public domain.',
        },
        quote: {
          text: 'I do not study in order to write, nor far less in order to teach, but simply to see whether by studying I may become less ignorant.',
          by: 'Sor Juana Inés de la Cruz, Reply to Sor Filotea',
          voice: 'sor-juana.mp3',
        },
        when: '1691',
        title: 'Sor Juana defends a woman’s right to learn',
        place: 'Mexico City, Mexico',
        lon: -99.128,
        lat: 19.428,
        text: [
          'Juana Inés de la Cruz taught herself Latin as a child and astonished the viceroy’s court with her learning. Since a woman cannot attend the university, she becomes a nun, and in her cell gathers a library, scientific instruments and a reputation as the finest poet in the Spanish world.',
          'Rebuked by a bishop for meddling in theology, she replies with an account of her own mind and a defence of women’s education. Two years later she gives up her books. She dies nursing her sisters in an epidemic.',
        ],
      },
      {
        id: 'st-petersburg',
        hero: {
          file: 'st-petersburg.webp',
          alt: 'Peter the Great strides into a gale along the new waterfront, courtiers struggling behind.',
          credit:
            'Peter the Great, by Valentin Serov, 1907. Public domain.',
        },
        quote: {
          text: 'Here we are destined by nature to cut a window through to Europe.',
          by: 'Alexander Pushkin, The Bronze Horseman, giving Peter’s thought',
          voice: 'st-petersburg.mp3',
        },
        when: '1703',
        title: 'Peter the Great founds St Petersburg',
        place: 'St Petersburg, Russia',
        lon: 30.317,
        lat: 59.95,
        text: [
          'Peter, two metres tall and restless, has worked in a Dutch shipyard and come home determined to make Russia a European power. On marshland just taken from Sweden he begins a fortress, then a capital. Tens of thousands of conscripted labourers die building it.',
          'He makes nobles shave their beards, serve the state and send their sons to school; founds a navy, an academy of sciences and a newspaper; and puts the church under a government office. Russia becomes one of the great powers, with a ruling class cut off from its peasants.',
        ],
      },
    ],
  },
  {
    id: 'revolutions',
    name: 'Revolutions',
    span: '1750 – 1914',
    summary:
      'Steam power and factories remake work, and revolutions make new claims about rights and nations. Industrial states go on to carve much of the world into empires.',
    events: [
      {
        id: 'encyclopedie',
        hero: {
          file: 'encyclopedie.webp',
          alt: 'An allegorical engraving of Truth unveiled by Reason and Philosophy, surrounded by the sciences and arts.',
          credit:
            'Frontispiece of the Encyclopédie, after Charles-Nicolas Cochin, 1772. Public domain.',
        },
        quote: {
          text: 'The aim of an encyclopedia is to collect the knowledge scattered over the face of the earth, so that the work of past centuries may not be useless to the centuries to come.',
          by: 'Denis Diderot, article “Encyclopédie”',
          voice: 'encyclopedie.mp3',
        },
        when: '1751',
        title: 'The Encyclopédie begins',
        place: 'Paris, France',
        lon: 2.336,
        lat: 48.853,
        text: [
          'Denis Diderot, lately in prison for his opinions, and the mathematician d’Alembert bring out the first volume of a dictionary of all the sciences, arts and trades. Over twenty years it grows to twenty-eight volumes, with engraved plates showing how pins, glass and cannon are made.',
          'Voltaire, Rousseau and Montesquieu write for it. It is banned twice and finished in secret. Its premise, that everything may be examined by reason and that knowledge should be useful and open to all, is what the age means by enlightenment.',
        ],
      },
      {
        id: 'lisbon-1755',
        hero: {
          file: 'lisbon-1755.webp',
          alt: 'The roofless walls of a great Lisbon church and palace after the earthquake.',
          credit:
            'Ruins of the Patriarchal square after the earthquake, engraving by Jacques Philippe Le Bas, 1757. Public domain.',
        },
        quote: {
          text: 'Come, ye philosophers, who cry, “All’s well,” and contemplate this ruin of a world.',
          by: 'Voltaire, Poem on the Lisbon Disaster',
          voice: 'lisbon-1755.mp3',
        },
        when: '1755',
        title: 'The Lisbon earthquake',
        place: 'Lisbon, Portugal',
        lon: -9.14,
        lat: 38.71,
        text: [
          'On the morning of All Saints’ Day, with the churches full, an earthquake wrecks one of the richest cities in Europe. A wave from the sea follows, then fire for five days. Perhaps forty thousand people die.',
          'The king’s minister, Pombal, buries the dead, hangs looters, surveys the damage by questionnaire and rebuilds the centre on a grid with the first buildings designed to resist tremors. Across Europe the disaster shakes the belief that this is the best of possible worlds; Voltaire writes Candide.',
        ],
      },
      {
        id: 'plassey',
        hero: {
          file: 'plassey.webp',
          alt: 'Robert Clive in a red coat greets an Indian prince before an elephant and soldiers.',
          credit:
            'Clive meeting Mir Jafar after Plassey, by Francis Hayman, about 1760. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'So large a sovereignty may possibly be an object too extensive for a mercantile company.',
          by: 'Robert Clive, letter to William Pitt, 1759',
          voice: 'plassey.mp3',
        },
        when: '1757',
        title: 'A trading company takes Bengal',
        place: 'Plassey (Palashi), Bengal, India',
        lon: 88.25,
        lat: 23.8,
        text: [
          'In a mango grove beside the Hooghly, three thousand soldiers of the English East India Company face the fifty thousand of the Nawab of Bengal. Robert Clive has already bought the Nawab’s chief general, who stands aside. The battle lasts a few hours.',
          'The Company installs the general as ruler and soon collects the taxes of India’s richest province for itself. Over the next century a business with shareholders in London conquers the subcontinent.',
        ],
      },
      {
        id: 'red-chamber',
        hero: {
          file: 'red-chamber.webp',
          alt: 'A bird’s-eye painting of a great garden: halls, pavilions, rockeries and trees within a red wall with a gate.',
          credit:
            'Prospect Garden, from Sun Wen’s painted album of Dream of the Red Chamber, nineteenth century. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Pages full of foolish words, penned with bitter tears. All call the author mad; who can tell what he means?',
          by: 'Cao Xueqin, Dream of the Red Chamber',
          voice: 'red-chamber.mp3',
        },
        when: 'c. 1760',
        title: 'Dream of the Red Chamber',
        place: 'Western Hills, Beijing, China',
        lon: 116.2,
        lat: 39.99,
        text: [
          'Cao Xueqin grew up in a rich family that managed the emperor’s silk works, until its property was seized. Now poor, selling paintings and living on gruel in the hills outside Beijing, he writes the story of a great household and its slow ruin, as seen by a boy who prefers the company of his girl cousins.',
          'He dies with it unfinished, and it passes from hand to hand in manuscript. With some four hundred characters, each speaking in a voice of their own, it is generally held the greatest novel in Chinese.',
        ],
      },
      {
        id: 'watt',
        hero: {
          file: 'watt.webp',
          alt: 'A long three-storey factory with a central pediment, set among lawns and trees.',
          credit:
            'The Soho Manufactory, Birmingham, where Boulton and Watt built their engines. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I sell here, sir, what all the world desires to have: power.',
          by: 'Matthew Boulton, Watt’s partner, to James Boswell, 1776',
          voice: 'watt.mp3',
        },
        when: '1776',
        title: 'Watt’s steam engines go to work',
        place: 'Birmingham, England',
        lon: -1.9,
        lat: 52.48,
        text: [
          'James Watt’s improved engine, built with the manufacturer Matthew Boulton, uses far less coal than earlier designs. Steam soon drives mills, mines, railways and ships.',
          'For the first time, production no longer depends on muscle, wind and water. Output and population begin a climb that has not stopped, and so does the burning of fossil fuels.',
        ],
      },
      {
        id: 'philadelphia',
        hero: {
          file: 'philadelphia.webp',
          alt: 'The members of Congress gathered in a panelled room as the draft declaration is presented.',
          credit:
            'The Declaration of Independence, engraved after John Trumbull’s painting. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable rights.',
          by: 'The Declaration of Independence',
          voice: 'philadelphia.mp3',
        },
        also: ['United Kingdom'],
        when: '1776',
        title: 'The American colonies declare independence',
        place: 'Philadelphia, United States',
        lon: -75.15,
        lat: 39.95,
        text: [
          'Thirteen British colonies announce that governments draw their powers from the consent of the governed, and that people may replace one that fails them.',
          'The new republic keeps slavery and excludes women and Native peoples from its promises. The words nonetheless become a standard that later movements hold it to.',
        ],
      },
      {
        id: 'wealth-of-nations',
        hero: {
          file: 'wealth-of-nations.webp',
          alt: 'A portrait of Adam Smith in profile, in a dark coat.',
          credit:
            'Adam Smith, the Muir portrait, about 1800. Public domain.',
        },
        quote: {
          text: 'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.',
          by: 'Adam Smith, The Wealth of Nations',
          voice: 'wealth-of-nations.mp3',
        },
        when: '1776',
        title: 'Adam Smith’s Wealth of Nations',
        place: 'Kirkcaldy, Scotland',
        lon: -3.16,
        lat: 56.11,
        text: [
          'A retired professor of moral philosophy spends ten years in his mother’s house on the Fife coast writing a book about why some countries are rich. The answer is not gold or colonies, he argues, but the division of labour, free exchange and competition.',
          'Scotland in his lifetime, poor and lately rebellious, is producing thinkers out of all proportion: Hume in philosophy, Hutton in geology, Black in chemistry. Smith’s book founds economics and is used to argue for free trade ever after.',
        ],
      },
      {
        id: 'tupac-amaru',
        hero: {
          file: 'tupac-amaru.webp',
          alt: 'A watercolour of a rider in Andean dress on a white horse, holding a staff.',
          credit:
            'Túpac Amaru II, watercolour of about 1784–1806. Public domain.',
        },
        quote: {
          text: 'There are no accomplices here but you and I: you as the oppressor, and I as the liberator. Both of us deserve to die.',
          by: 'Túpac Amaru II, to the Spanish judge who questioned him',
          voice: 'tupac-amaru.mp3',
        },
        when: '1780',
        title: 'Túpac Amaru’s rebellion',
        place: 'Cusco, Peru',
        lon: -71.97,
        lat: -13.52,
        text: [
          'José Gabriel Condorcanqui, a muleteer and village chief descended from the last Inca, takes the name Túpac Amaru, hangs a hated Spanish magistrate, and raises the southern Andes against forced labour in the mines and forced purchases of goods. Tens of thousands join; perhaps a hundred thousand die.',
          'He is captured and made to watch his wife and son killed, then torn apart in the square of Cusco. Spain bans the Quechua language and Inca dress. Forty years later Spanish rule in Peru is over.',
        ],
      },
      {
        id: 'constitution',
        hero: {
          file: 'constitution.webp',
          alt: 'Delegates in eighteenth-century dress crowd round Washington on a dais as the Constitution is signed.',
          credit:
            'Scene at the signing of the Constitution, by Howard Chandler Christy, 1940. Public domain.',
        },
        quote: {
          text: 'We the People of the United States, in order to form a more perfect Union, establish justice, insure domestic tranquillity, and secure the blessings of liberty to ourselves and our posterity.',
          by: 'Constitution of the United States, preamble',
          voice: 'constitution.mp3',
        },
        when: '1787',
        title: 'A constitution is written',
        place: 'Philadelphia, United States',
        lon: -75.149,
        lat: 39.95,
        text: [
          'The thirteen states that won independence are loosely leagued, indebted and quarrelling. Fifty-five delegates meet behind closed windows through a hot summer and, instead of amending the league, design a new government: an elected president, two houses, independent judges, each able to check the others.',
          'It leaves slavery in place and counts a slave as three fifths of a person. Ten amendments guaranteeing rights are added to win ratification. It is the oldest written national constitution still in force.',
        ],
      },
      {
        id: 'sydney',
        hero: {
          file: 'sydney.webp',
          alt: 'Marines raise the Union flag by Sydney Cove as officers toast the king beneath tall gum trees.',
          credit:
            'The founding of Australia, by Algernon Talmage, 1937. Public domain.',
        },
        quote: {
          text: 'The finest harbour in the world, in which a thousand sail of the line may ride in the most perfect security.',
          by: 'Captain Arthur Phillip, the first governor',
          voice: 'sydney.mp3',
        },
        when: '1788',
        title: 'A convict fleet reaches Sydney Cove',
        place: 'Sydney, Australia',
        lon: 151.21,
        lat: -33.86,
        text: [
          'People have lived in Australia for some sixty thousand years, in several hundred nations with their own languages, law and songs that map the country. Eleven British ships now land about a thousand people, three quarters of them convicts, on the shore of the Eora.',
          'Britain treats the continent as belonging to no one. Smallpox kills perhaps half the people round the harbour within a year. Over the next century settlers and their sheep take the land, by purchase nowhere and by violence often, and six colonies become a nation in 1901.',
        ],
      },
      {
        id: 'paris',
        hero: {
          file: 'paris.webp',
          alt: 'Smoke pours from the round towers of the Bastille as crowds attack it.',
          credit:
            'The storming of the Bastille, by Jean-Pierre Houël, 1789. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Men are born and remain free and equal in rights. Social distinctions may be founded only upon the general good.',
          by: 'Declaration of the Rights of Man and of the Citizen, 1789',
          voice: 'paris.mp3',
        },
        when: '1789',
        title: 'The French Revolution',
        place: 'Paris, France',
        lon: 2.35,
        lat: 48.85,
        text: [
          'Parisians storm the Bastille fortress, and a national assembly abolishes feudal privilege and issues the Declaration of the Rights of Man and of the Citizen.',
          'The revolution passes through republic, terror and Napoleon’s empire. Its ideas of citizenship, equality before the law and the nation spread across Europe and beyond.',
        ],
      },
      {
        id: 'macartney',
        also: ['United Kingdom'],
        hero: {
          file: 'macartney.webp',
          alt: 'A watercolour of a long procession carrying an emperor in a chair towards a great round tent, with hills behind.',
          credit:
            'The Approach of the Emperor of China to His Tent in Tartary to Receive the British Ambassador, by William Alexander, 1793. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Our Celestial Empire possesses all things in prolific abundance and lacks no product within its own borders.',
          by: 'The Qianlong emperor, letter to George III',
          voice: 'macartney.mp3',
        },
        when: '1793',
        title: 'Qianlong receives a British embassy',
        place: 'Jehol (Chengde), China',
        lon: 117.94,
        lat: 40.99,
        text: [
          'Lord Macartney brings clocks, telescopes, a planetarium and a request: more ports open to trade, and a British ambassador in Beijing. The emperor, aged eighty-two, receives him kindly in a tent at his summer retreat and refuses everything.',
          'Qianlong’s China is the largest and richest state on Earth, its population doubled in a century. But its treasury is being drained by corruption and its army is not what it was, as Macartney notes in his diary. The British come back in 1839 with warships.',
        ],
      },
      {
        id: 'terror',
        hero: {
          file: 'terror.webp',
          alt: 'A cart carries Robespierre through a crowd towards the guillotine.',
          credit:
            'Robespierre led to execution, by Pierre-Antoine Demachy, 1794. Public domain.',
        },
        quote: {
          text: 'Terror is nothing other than justice, prompt, severe, inflexible; it is therefore an emanation of virtue.',
          by: 'Maximilien Robespierre, February 1794',
          voice: 'terror.mp3',
        },
        when: '1794',
        title: 'The Terror',
        place: 'Place de la Révolution, Paris, France',
        lon: 2.321,
        lat: 48.8655,
        text: [
          'The Revolution has executed the king and is at war with most of Europe and with rebels at home. A committee of twelve governs by emergency decree. Suspects are tried in batches; in Paris the guillotine takes some 2,600 heads in little over a year, and tens of thousands die in the provinces.',
          'In July 1794 the committee’s leading voice, Maximilien Robespierre, is himself outlawed by frightened colleagues and guillotined. The republic has saved itself, and has shown how a revolution can devour its own.',
        ],
      },
      {
        id: 'pyramids-1798',
        hero: {
          file: 'pyramids-1798.webp',
          alt: 'French squares fire through smoke across a palm-lined plain, the pyramids faint on the horizon.',
          credit:
            'The battle of the Pyramids, by Louis-François Lejeune, 1808. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Soldiers, from the height of these pyramids, forty centuries look down upon you.',
          by: 'Napoleon Bonaparte, before the battle',
          voice: 'pyramids-1798.mp3',
        },
        when: '1798',
        title: 'Napoleon in Egypt',
        place: 'Embabeh, near Cairo, Egypt',
        lon: 31.2,
        lat: 30.08,
        text: [
          'A French army of thirty-five thousand lands at Alexandria and, in sight of the pyramids, shatters the cavalry of the Mamluks who have ruled Egypt for five centuries. Ten days later a British fleet destroys the French ships, and the army is stranded.',
          'With the soldiers come a hundred and sixty scholars, who measure, draw and collect everything from temples to fish. Their great illustrated Description of Egypt starts Europe’s fascination with the country, and the shock of the invasion starts Egypt’s own modernisers.',
        ],
      },
      {
        id: 'haiti',
        hero: {
          file: 'haiti.webp',
          alt: 'Soldiers rest beneath palms before a volcanic peak at sunset.',
          credit:
            'Legionaries at Saint-Domingue, by January Suchodolski; Polish soldiers sent by Napoleon to put down the revolution. Public domain.',
        },
        quote: {
          text: 'We have dared to be free. Let us dare to be so by ourselves and for ourselves.',
          by: 'Jean-Jacques Dessalines, proclamation of independence, 1 January 1804',
          voice: 'haiti.mp3',
        },
        also: ['France'],
        when: '1804',
        title: 'Haiti wins its freedom',
        place: 'Port-au-Prince, Haiti',
        lon: -72.34,
        lat: 18.54,
        text: [
          'After thirteen years of war, people who had been enslaved in France’s richest colony defeat the armies of Napoleon and declare independence.',
          'Haiti is the first state founded by a successful slave revolt and the first Black republic. It is punished for it: France later forces it to pay a crushing indemnity to former slaveholders.',
        ],
      },
      {
        id: 'napoleon',
        hero: {
          file: 'napoleon.webp',
          alt: 'Napoleon, in robes, raises a crown above his kneeling empress before the altar of Notre-Dame.',
          credit:
            'The coronation of Napoleon, by Jacques-Louis David, 1805–07. Louvre, public domain.',
        },
        quote: {
          text: 'My true glory is not to have won forty battles; Waterloo will erase the memory of so many victories. What nothing will destroy, what will live for ever, is my Civil Code.',
          by: 'Napoleon, in exile on St Helena',
          voice: 'napoleon.mp3',
        },
        when: '1804',
        title: 'Napoleon crowns himself',
        place: 'Notre-Dame, Paris, France',
        lon: 2.35,
        lat: 48.853,
        text: [
          'A Corsican artillery officer who was a general at twenty-four and master of France at thirty has the pope brought to Paris, then places the crown on his own head. The year before, his lawyers finished a single code of civil law for the whole country.',
          'His armies, raised by conscription and officered by talent, beat Austria, Prussia and Russia and redraw the map of Europe. They carry the code, the metric system and the end of serfdom with them. Russia’s winter and a coalition of all the powers bring him down by 1815.',
        ],
      },
      {
        id: 'lewis-clark',
        hero: {
          file: 'lewis-clark.webp',
          alt: 'The expedition’s canoes meet Chinook boatmen on a wide river below wooded mountains.',
          credit:
            'Lewis and Clark on the lower Columbia, by Charles Marion Russell, 1905. Public domain.',
        },
        quote: {
          text: 'Ocean in view! O! the joy.',
          by: 'William Clark, journal, 7 November 1805',
          voice: 'lewis-clark.mp3',
        },
        when: '1805',
        title: 'Lewis and Clark reach the Pacific',
        place: 'Mouth of the Columbia, Oregon, United States',
        lon: -123.9,
        lat: 46.2,
        text: [
          'In 1803 the United States buys from Napoleon the whole western basin of the Mississippi, doubling its size for fifteen million dollars. President Jefferson sends some forty men up the Missouri to see what he has bought and find a way to the western ocean.',
          'Guided across the Rockies by a Shoshone woman, Sacagawea, and fed and horsed by the peoples they meet, they reach the Pacific after eighteen months. The maps they bring back open the way for trappers, then wagons, then a nation that spans the continent at the cost of those who live there.',
        ],
      },
      {
        id: 'abolition',
        hero: {
          file: 'abolition.webp',
          alt: 'A white cameo of a kneeling African man in chains, ringed by the words “Am I not a man and a brother”.',
          credit:
            'The anti-slavery medallion made by Josiah Wedgwood, 1787. Walters Art Museum, public domain.',
        },
        quote: {
          text: 'Am I not a man and a brother?',
          by: 'Motto of the campaign’s medallion, made by Josiah Wedgwood',
          voice: 'abolition.mp3',
        },
        when: '1807',
        title: 'Britain outlaws the slave trade',
        place: 'Westminster, London, England',
        lon: -0.125,
        lat: 51.4995,
        text: [
          'British ships have carried more than three million Africans across the Atlantic. For twenty years a campaign of a new kind has attacked the trade: petitions signed by hundreds of thousands, a boycott of sugar, the memoirs of freed slaves such as Olaudah Equiano, and a diagram of a packed slave deck hung in parlours.',
          'Parliament bans the trade in 1807 and the navy is sent to stop the ships of other nations. Slavery itself is abolished in the British colonies in 1833, with compensation paid to the owners.',
        ],
      },
      {
        id: 'madrid-1808',
        hero: {
          file: 'madrid-1808.webp',
          alt: 'A man in a white shirt flings up his arms before a line of French soldiers aiming their muskets.',
          credit:
            'The Third of May 1808, by Francisco Goya, 1814. Prado, public domain.',
        },
        quote: {
          text: 'I saw it. And this too. One cannot look at this.',
          by: 'Francisco Goya, captions to The Disasters of War',
          voice: 'madrid-1808.mp3',
        },
        when: '1808',
        title: 'Madrid rises against Napoleon',
        place: 'Madrid, Spain',
        lon: -3.71,
        lat: 40.42,
        text: [
          'Napoleon, his troops already in Spain as allies, removes the Spanish royal family and gives the throne to his brother. On the second of May the people of Madrid attack the French garrison with knives and tiles. That night and the next morning hundreds are shot in batches.',
          'All Spain rises. Small bands harass the occupiers for six years: the word guerrilla, little war, is coined here. With the king absent, Spain’s American colonies begin to govern themselves, and never return.',
        ],
      },
      {
        id: 'dolores',
        hero: {
          file: 'dolores.webp',
          alt: 'A portrait of the white-haired priest Miguel Hidalgo at a desk with a quill.',
          credit:
            'Miguel Hidalgo, by Joaquín Ramírez, 1865. Public domain.',
        },
        quote: {
          text: 'Long live Our Lady of Guadalupe! Death to bad government!',
          by: 'Miguel Hidalgo, as his cry is remembered',
          voice: 'dolores.mp3',
        },
        when: '1810',
        title: 'The cry of Dolores',
        place: 'Dolores, Guanajuato, Mexico',
        lon: -100.93,
        lat: 21.156,
        text: [
          'Before dawn on 16 September a parish priest, Miguel Hidalgo, rings his church bell and calls his congregation of Indian and mixed-race farmers to rise against the Spanish-born who rule them. Tens of thousands follow him with machetes and slings, under a banner of the Virgin of Guadalupe.',
          'He is caught and shot within a year. The war he started goes on for eleven, and ends when the colony’s own conservatives break with Spain. Each year the president of Mexico rings the same bell and repeats the cry.',
        ],
      },
      {
        id: 'borodino',
        hero: {
          file: 'borodino.webp',
          alt: 'Massed armies clash across rolling fields under clouds of gunsmoke.',
          credit:
            'The battle of Borodino, by Louis-François Lejeune, 1822. Public domain.',
        },
        quote: {
          text: 'With the loss of Moscow, Russia is not yet lost. But if the army is destroyed, both Moscow and Russia are lost.',
          by: 'Marshal Mikhail Kutuzov, at the council of Fili',
          voice: 'borodino.mp3',
        },
        when: '1812',
        title: 'Napoleon in Russia',
        place: 'Borodino, Russia',
        lon: 35.82,
        lat: 55.52,
        text: [
          'Napoleon crosses the Russian border with more than half a million men from all over Europe. The Russians retreat, burning what they leave. A hundred kilometres short of Moscow they turn and fight: seventy thousand men fall in a day. Napoleon enters a Moscow abandoned and soon in flames.',
          'The tsar does not answer his offers of peace. After five weeks he turns back, into the winter. Fewer than one in ten of the army recross the frontier. Within eighteen months Russian troops are in Paris.',
        ],
      },
      {
        id: 'waterloo',
        hero: {
          file: 'waterloo.webp',
          alt: 'Grey horses of the Scots Greys charge straight at the viewer.',
          credit:
            'Scotland Forever!, by Elizabeth Thompson, Lady Butler, 1881. Public domain.',
        },
        quote: {
          text: 'It has been a damned nice thing: the nearest run thing you ever saw in your life.',
          by: 'The Duke of Wellington, the next day',
          voice: 'waterloo.mp3',
        },
        when: '1815',
        title: 'Waterloo',
        place: 'Waterloo, Belgium',
        lon: 4.41,
        lat: 50.68,
        text: [
          'Napoleon, exiled to Elba, slips back to France and is emperor again within three weeks. The powers that beat him put their armies back in the field. South of Brussels he attacks a mixed British, Dutch and German force under Wellington, which holds a ridge all day until the Prussians arrive on his flank.',
          'He is sent to an island in the South Atlantic. At Vienna the victors redraw Europe and agree to act together against revolution. There is no general European war for ninety-nine years.',
        ],
      },
      {
        id: 'missolonghi',
        hero: {
          file: 'missolonghi.webp',
          alt: 'A woman in white, standing for Greece, kneels with open arms on rubble from which a dead hand protrudes.',
          credit:
            'Greece on the ruins of Missolonghi, by Eugène Delacroix, 1826. Public domain.',
        },
        quote: {
          text: 'The mountains look on Marathon, and Marathon looks on the sea; and musing there an hour alone, I dreamed that Greece might still be free.',
          by: 'Lord Byron, Don Juan',
          voice: 'missolonghi.mp3',
        },
        when: '1821',
        title: 'Greece rises for independence',
        place: 'Missolonghi, Greece',
        lon: 21.43,
        lat: 38.37,
        text: [
          'After nearly four centuries under the Ottoman sultan, Greeks rise in the Peloponnese. The war is savage on both sides. Europeans raised on Homer and Pericles send money and volunteers; the poet Byron, the most famous man in Europe, dies of fever in the besieged town of Missolonghi.',
          'In 1827 British, French and Russian ships destroy the Ottoman fleet at Navarino, and a small Greek kingdom is recognised. It is the first new nation-state carved from an old empire in Europe, and others take note.',
        ],
      },
      {
        id: 'ipiranga',
        hero: {
          file: 'ipiranga.webp',
          alt: 'Pedro on horseback raises his sword to his escort on a hilltop, as cavalry cheer around him.',
          credit:
            'Independence or Death, by Pedro Américo, 1888. Public domain.',
        },
        quote: {
          text: 'Independence or death!',
          by: 'Pedro I, 7 September 1822',
          voice: 'ipiranga.mp3',
        },
        when: '1822',
        title: 'Brazil’s independence',
        place: 'Ipiranga, São Paulo, Brazil',
        lon: -46.61,
        lat: -23.58,
        text: [
          'When Napoleon invaded Portugal the royal court sailed to Rio de Janeiro, the only time a European empire has been ruled from a colony. The king goes home in 1821 and leaves his son Pedro as regent. When Lisbon tries to reduce Brazil to a colony again, Pedro, on a roadside near São Paulo, draws his sword.',
          'He is crowned emperor. Brazil stays whole, unlike Spanish America, and keeps its monarchy until 1889 and slavery until 1888, the last country in the Americas to end it.',
        ],
      },
      {
        id: 'ayacucho',
        hero: {
          file: 'ayacucho.webp',
          alt: 'Generals on horseback ride across a sunlit plain below the mountains, with armies drawn up behind.',
          credit:
            'The battle of Ayacucho, by Martín Tovar y Tovar. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'More than anyone, I desire to see America fashioned into the greatest nation in the world, greatest not so much by virtue of her area and wealth as by her freedom and glory.',
          by: 'Simón Bolívar, the Jamaica Letter, 1815',
          voice: 'ayacucho.mp3',
        },
        also: ['Venezuela', 'Colombia', 'Bolivia', 'Spain'],
        when: '1824',
        title: 'Spanish rule ends in South America',
        place: 'Ayacucho, Peru',
        lon: -74.22,
        lat: -13.16,
        text: [
          'An army under Antonio José de Sucre, lieutenant of Simón Bolívar, defeats the last major Spanish force on the continent.',
          'In about fifteen years, wars of independence turn Spain’s American empire into a set of new republics from Mexico to Chile.',
        ],
      },
      {
        id: 'railway',
        hero: {
          file: 'railway.webp',
          alt: 'A steam train with open carriages crosses a viaduct over a valley.',
          credit:
            'A coloured view of the Liverpool and Manchester Railway, after T. T. Bury, 1831. Public domain.',
        },
        quote: {
          text: 'You cannot conceive what that sensation of cutting the air was; the motion is as smooth as possible, too. I could either have read or written.',
          by: 'Fanny Kemble, actress, after a trial ride in 1830',
          voice: 'railway.mp3',
        },
        when: '1830',
        title: 'The first intercity railway',
        place: 'Liverpool, England',
        lon: -2.97,
        lat: 53.41,
        text: [
          'A double track fifty kilometres long opens between the port of Liverpool and the cotton mills of Manchester, worked entirely by steam locomotives to a timetable. George Stephenson’s Rocket has won the trials at fifty kilometres an hour.',
          'It carries half a million passengers in its first year. Within twenty years Britain has ten thousand kilometres of railway and the rest of the world is building. Towns set their clocks alike; fresh food, newspapers and ordinary people travel as they never could.',
        ],
      },
      {
        id: 'hokusai',
        hero: {
          file: 'hokusai.webp',
          alt: 'A towering wave with claw-like foam curls over three boats, Mount Fuji small in the distance.',
          credit:
            'The Great Wave off Kanagawa, by Katsushika Hokusai. Public domain.',
        },
        quote: {
          text: 'At seventy-three I partly understood the structure of animals, birds, insects and fishes. At a hundred and ten, everything I do, each dot and line, will be alive.',
          by: 'Katsushika Hokusai, 1834',
          voice: 'hokusai.mp3',
        },
        when: '1831',
        title: 'Hokusai’s Great Wave',
        place: 'Off Kanagawa, Japan',
        lon: 139.63,
        lat: 35.44,
        text: [
          'Edo, with a million people, is perhaps the largest city in the world, and its townspeople buy colour woodblock prints of actors, beauties and famous views for the price of a bowl of noodles. Katsushika Hokusai, past seventy, publishes a series of views of Mount Fuji using a new blue pigment from Europe.',
          'One shows three boats under a towering wave, the mountain small in its hollow. When Japan opens, such prints reach Paris and change how Monet, Degas and Van Gogh compose a picture.',
        ],
      },
      {
        id: 'galapagos',
        hero: {
          file: 'galapagos.webp',
          alt: 'The Beagle at anchor below mountains, with natives in canoes in the foreground.',
          credit:
            'HMS Beagle, watercolour by Conrad Martens, the ship’s artist, 1832–36. Public domain.',
        },
        quote: {
          text: 'Both in space and time, we seem to be brought somewhat near to that great fact, that mystery of mysteries, the first appearance of new beings on this earth.',
          by: 'Charles Darwin, Journal of Researches',
          voice: 'galapagos.mp3',
        },
        when: '1835',
        title: 'Darwin in the Galápagos',
        place: 'Galápagos Islands, Ecuador',
        lon: -90.5,
        lat: -0.6,
        also: ['Ecuador'],
        text: [
          'The survey ship Beagle, four years out from England, spends five weeks among volcanic islands a thousand kilometres off the coast of South America. Its naturalist, twenty-six years old, collects mockingbirds and finches and is told that the giant tortoises differ from island to island.',
          'Only on the voyage home does he begin to ask why each island should have its own kinds, so like and yet unlike those of the mainland. The question becomes, over twenty years, the theory of evolution by natural selection.',
        ],
      },
      {
        id: 'trail-of-tears',
        hero: {
          file: 'trail-of-tears.webp',
          alt: 'A portrait of John Ross, principal chief of the Cherokee, in a dark coat.',
          credit:
            'John Ross, lithograph after Charles Bird King, 1843. Public domain.',
        },
        quote: {
          text: 'We are stripped of every attribute of freedom and eligibility for legal self-defence. Our property may be plundered before our eyes. We are denationalised.',
          by: 'John Ross, principal chief of the Cherokee, 1836',
          voice: 'trail-of-tears.mp3',
        },
        when: '1838',
        title: 'The Trail of Tears',
        place: 'New Echota, Georgia, United States',
        lon: -84.9,
        lat: 34.54,
        text: [
          'The Cherokee of the southern Appalachians have a written constitution, a newspaper in their own script, farms and mills. Gold is found on their land. Though the Supreme Court upholds their rights, the president does not enforce the ruling, and a treaty signed by a small faction is used to expel them all.',
          'Soldiers round up some sixteen thousand people and march them more than a thousand kilometres west in winter. About a quarter die. Within a decade nearly every native nation east of the Mississippi has been removed.',
        ],
      },
      {
        id: 'opium-war',
        hero: {
          file: 'opium-war.webp',
          alt: 'Painting of a Chinese war junk exploding in a bay while a paddle steamer stands off to the right.',
          credit:
            'Edward Duncan, the steamship Nemesis destroying Chinese war junks in Anson’s Bay, 1843 (detail). Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Suppose there were people from another country who carried opium for sale to England and seduced your people into buying and smoking it; certainly your honourable ruler would deeply hate it.',
          by: 'Lin Zexu, letter to Queen Victoria, 1839',
          voice: 'opium-war.mp3',
        },
        also: ['United Kingdom'],
        when: '1839',
        title: 'The First Opium War',
        place: 'Guangzhou, China',
        lon: 113.26,
        lat: 23.13,
        text: [
          'When Qing officials destroy British opium stocks to stop an illegal drug trade, Britain answers with steam warships. China is forced to open ports and cede Hong Kong.',
          'In China the war marks the start of a “century of humiliation” at the hands of foreign powers, a memory that still shapes its politics.',
        ],
      },
      {
        id: 'waitangi',
        hero: {
          file: 'waitangi.webp',
          alt: 'A printed sheet of the treaty in Māori, with the chiefs’ marks and signatures below.',
          credit:
            'A printed sheet of the Treaty of Waitangi, 1840. Archives New Zealand, public domain.',
        },
        quote: {
          text: 'He iwi tahi tātou. We are now one people.',
          by: 'William Hobson, to each chief as he signed',
          voice: 'waitangi.mp3',
        },
        when: '1840',
        title: 'The Treaty of Waitangi',
        place: 'Waitangi, New Zealand',
        lon: 174.08,
        lat: -35.27,
        text: [
          'Whalers, traders, missionaries and muskets have been reaching the Māori for fifty years, and British settlers are on their way. On a lawn in the Bay of Islands a naval officer and some forty chiefs sign a treaty; five hundred more sign as copies travel the country.',
          'The English text gives the Queen sovereignty; the Māori text gives her governance and guarantees the chiefs their authority over their lands. Wars and confiscations follow. Since 1975 a tribunal has heard claims under the treaty, which is counted as the country’s founding document.',
        ],
      },
      {
        id: 'hong-kong',
        also: ['China', 'United Kingdom'],
        hero: {
          file: 'hong-kong.webp',
          alt: 'A painting of a blue mountain island with a line of low white buildings along its shore, and sailing ships and junks in the harbour.',
          credit:
            'Western ships in Victoria Harbour, Hong Kong, about 1845. Anonymous Chinese painter. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A barren island with hardly a house upon it.',
          by: 'Lord Palmerston, British foreign secretary',
          voice: 'hong-kong.mp3',
        },
        when: '1841',
        title: 'Britain takes Hong Kong',
        place: 'Hong Kong',
        lon: 114.16,
        lat: 22.28,
        text: [
          'In the middle of the Opium War a British naval party raises its flag on a rocky island at the mouth of the Pearl River. The foreign secretary is furious that his envoy asked for so little. The Treaty of Nanjing next year confirms it, opens five ports, and makes China pay for the war.',
          'It is the first of what the Chinese call the unequal treaties. The barren island has the best deep harbour on the coast, and within a lifetime is one of the great ports of the world.',
        ],
      },
      {
        id: 'wei-yuan',
        hero: {
          file: 'wei-yuan.webp',
          alt: 'A woodblock-printed outline map on a grid, its rivers and regions labelled in Chinese characters.',
          credit:
            'A map of part of South America from Wei Yuan’s Illustrated Treatise on the Maritime Kingdoms. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Learn the superior skills of the foreigners in order to control them.',
          by: 'Wei Yuan, Illustrated Treatise on the Maritime Kingdoms',
          voice: 'wei-yuan.mp3',
        },
        when: '1843',
        title: 'Wei Yuan maps the maritime nations',
        place: 'Yangzhou, China',
        lon: 119.44,
        lat: 32.4,
        text: [
          'Wei Yuan, a scholar who has watched the defeat at close hand, takes the translations that his friend Lin Zexu had made in Guangzhou and builds them into a book: the geography, history, ships and guns of every country that sails.',
          'It is the first serious Chinese study of the West, and its advice is to build shipyards and arsenals. Few at home take it up for twenty years. In Japan it is reprinted at once and read by the men who will make the Meiji restoration.',
        ],
      },
      {
        id: 'seneca-falls',
        hero: {
          file: 'seneca-falls.webp',
          alt: 'Two elderly women in dark dresses sit at a table reading papers together.',
          credit:
            'Susan B. Anthony and Elizabeth Cady Stanton, about 1891. Public domain.',
        },
        quote: {
          text: 'We hold these truths to be self-evident: that all men and women are created equal.',
          by: 'The Declaration of Sentiments',
          voice: 'seneca-falls.mp3',
        },
        when: '1848',
        title: 'Women claim their rights at Seneca Falls',
        place: 'Seneca Falls, New York, United States',
        lon: -76.8,
        lat: 42.91,
        text: [
          'Elizabeth Cady Stanton and Lucretia Mott, who met when both were refused seats at an anti-slavery congress because they were women, call a meeting in a chapel in a mill town. Some three hundred people come. They adopt a declaration modelled on that of 1776, listing the wrongs done by men to women.',
          'Its demand for the vote passes narrowly and is mocked in the press. New Zealand grants it first, in 1893; the United States in 1920. Only one signer lives to cast a ballot.',
        ],
      },
      {
        id: 'taiping',
        hero: {
          file: 'taiping.webp',
          alt: 'A brightly coloured battle painting: massed soldiers in blue under striped banners advance beneath billowing smoke.',
          credit:
            'A scene from the suppression of the Taiping, from a set of Qing court paintings. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Where there is land, all shall till it together; where there is food, all shall eat it together. Nowhere shall there be inequality, and no one shall go unfed or cold.',
          by: 'The Land System of the Heavenly Dynasty',
          voice: 'taiping.mp3',
        },
        when: '1851',
        title: 'The Taiping Heavenly Kingdom',
        place: 'Jintian, Guangxi, China',
        lon: 110.07,
        lat: 23.47,
        text: [
          'Hong Xiuquan, a village teacher who has failed the examinations four times, reads a Christian tract and understands a fever dream: he is the younger brother of Jesus, sent to drive the Manchu demons from China. Among the poor of the southern hills he gathers an army.',
          'It takes Nanjing and holds it for eleven years, banning opium, foot-binding and private property. The war that destroys the Heavenly Kingdom kills at least twenty million people, more than any other conflict of the nineteenth century.',
        ],
      },
      {
        id: 'perry',
        hero: {
          file: 'perry.webp',
          alt: 'Americans in naval uniforms painted by a Japanese artist, one in a red coat.',
          credit:
            'Perry’s mission to Japan, as recorded by a Japanese artist, 1854. British Museum, public domain.',
        },
        quote: {
          text: 'Roused from the sleep of a world at peace by strong tea: just four cups, and there is no sleeping at night.',
          by: 'Comic verse sung in Edo; the name of the tea also means “steamship”',
          voice: 'perry.mp3',
        },
        when: '1853',
        title: 'Perry’s black ships',
        place: 'Uraga, Edo Bay, Japan',
        lon: 139.72,
        lat: 35.25,
        text: [
          'Four American warships, two of them steamers trailing black smoke, anchor at the mouth of Edo Bay. Commodore Matthew Perry delivers a letter asking for ports where American ships may take on coal and shelter, and says he will return for the answer with a larger squadron.',
          'The shogunate, knowing what British guns did to China a decade earlier, signs. Treaties with the other powers follow, on unequal terms. The humiliation discredits the shoguns, and fifteen years later they are overthrown.',
        ],
      },
      {
        id: 'rebellion-1857',
        hero: {
          file: 'rebellion-1857.webp',
          alt: 'A carved house front with wooden balconies on a Delhi street.',
          credit:
            'Chandni Chowk, Delhi, months after the city was retaken, 1858. Photo: Felice Beato, public domain.',
        },
        quote: {
          text: 'Delhi is no more a city, but a camp, a cantonment. No fort, no city, no bazaars, no canals.',
          by: 'Ghalib, poet of Delhi, in a letter',
          voice: 'rebellion-1857.mp3',
        },
        when: '1857',
        title: 'The great rebellion',
        place: 'Delhi, India',
        lon: 77.241,
        lat: 28.656,
        text: [
          'Indian soldiers of the East India Company’s army mutiny at Meerut, ride to Delhi and proclaim the aged Mughal emperor their leader. Across the north, garrisons, princes and peasants rise. For a year the British fight to hold India, and both sides kill without mercy.',
          'Delhi is retaken and emptied of its people; the emperor is exiled to Burma. The Company is abolished and the British crown rules India directly, more warily and more apart.',
        ],
      },
      {
        id: 'darwin',
        hero: {
          file: 'darwin.webp',
          alt: 'Four finch heads drawn side by side, their beaks ranging from thick to fine.',
          credit:
            'Darwin’s finches, drawn by John Gould. Public domain.',
        },
        quote: {
          text: 'There is grandeur in this view of life. From so simple a beginning, endless forms most beautiful and most wonderful have been, and are being, evolved.',
          by: 'Charles Darwin, On the Origin of Species',
          voice: 'darwin.mp3',
        },
        when: '1859',
        title: 'Darwin publishes the Origin of Species',
        place: 'Down House, Kent, England',
        lon: 0.053,
        lat: 51.331,
        text: [
          'Charles Darwin came home from a five-year voyage round the world convinced that species change. For twenty years he has gathered evidence, breeding pigeons and dissecting barnacles, and kept quiet. A letter from Alfred Russel Wallace, who has reached the same idea in the Malay islands, forces him to publish.',
          'His argument is that living things vary, more are born than can survive, and those better fitted leave more offspring. The first printing sells out at once. Life, including human life, now has a history.',
        ],
      },
      {
        id: 'yuanmingyuan',
        also: ['United Kingdom', 'France'],
        hero: {
          file: 'yuanmingyuan.webp',
          alt: 'An old photograph of a roofless stone palace in European style, its staircases overgrown with weeds.',
          credit:
            'Ruins of the Xieqiqu in the Yuanmingyuan, photographed by Ernst Ohlmer about 1873. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'One day two bandits entered the Summer Palace. One plundered, the other burned. One of the two victors filled his pockets; the other, seeing this, filled his chests.',
          by: 'Victor Hugo, letter to Captain Butler',
          voice: 'yuanmingyuan.mp3',
        },
        when: '1860',
        title: 'The Summer Palace is burned',
        place: 'Yuanmingyuan, Beijing, China',
        lon: 116.3,
        lat: 40.01,
        text: [
          'In a second war over trade and opium, British and French troops march on Beijing, and the emperor flees. The soldiers loot the Garden of Perfect Brightness, a park of lakes, libraries and two hundred pavilions built over a century and a half. Then Lord Elgin orders it burned, and it burns for three days.',
          'The treaties that follow open the interior to foreign merchants and missionaries, and Russia takes the coast north of Korea. The broken columns are left standing, and Chinese schoolchildren are taken to see them.',
        ],
      },
      {
        id: 'garibaldi',
        hero: {
          file: 'garibaldi.webp',
          alt: 'Red-shirted volunteers charge up a terraced hill through smoke, under the Italian flag.',
          credit:
            'The battle of Calatafimi, by Remigio Legat. Public domain.',
        },
        quote: {
          text: 'Here we make Italy, or we die.',
          by: 'Giuseppe Garibaldi, on the hill at Calatafimi',
          voice: 'garibaldi.mp3',
        },
        when: '1860',
        title: 'Garibaldi and the Thousand',
        place: 'Calatafimi, Sicily, Italy',
        lon: 12.86,
        lat: 37.91,
        text: [
          'Italy is seven states, several under foreign rulers. Giuseppe Garibaldi, a sailor who learnt irregular war in South America, lands in Sicily with a thousand volunteers in red shirts. In four months he takes the island and Naples, a kingdom of nine million people.',
          'He hands it all to the king of Piedmont and goes home with a sack of seed corn. The kingdom of Italy is proclaimed in 1861, and gains Venice in 1866 and Rome in 1870.',
        ],
      },
      {
        id: 'gettysburg',
        hero: {
          file: 'gettysburg.webp',
          alt: 'Union lines meet a Confederate charge across smoky fields, with cannon and horsemen.',
          credit:
            'The battle of Gettysburg, by Thure de Thulstrup, 1887. Public domain.',
        },
        quote: {
          text: 'That government of the people, by the people, for the people, shall not perish from the earth.',
          by: 'Abraham Lincoln, the Gettysburg Address',
          voice: 'gettysburg.mp3',
        },
        when: '1863',
        title: 'Gettysburg',
        place: 'Gettysburg, Pennsylvania, United States',
        lon: -77.23,
        lat: 39.82,
        text: [
          'Eleven slave-holding states have left the Union rather than accept a president opposed to slavery’s spread. In the third summer of the war their best army invades the north and is beaten in three days of fighting that leave fifty thousand dead and wounded. That January Lincoln has declared the slaves of the rebel states free.',
          'In November he speaks for two minutes at the soldiers’ cemetery. The war ends in 1865 with some 700,000 dead, the Union whole, and four million people no longer property.',
        ],
      },
      {
        id: 'geneva-1864',
        hero: {
          file: 'geneva-1864.webp',
          alt: 'Men in frock coats gather round a table to sign the convention.',
          credit:
            'The signing of the first Geneva Convention, 1864, by Charles Édouard Armand-Dumaresq. Public domain.',
        },
        quote: {
          text: 'Would it not be possible, in time of peace and quiet, to form relief societies for the purpose of having care given to the wounded in wartime?',
          by: 'Henry Dunant, A Memory of Solferino',
          voice: 'geneva-1864.mp3',
        },
        when: '1864',
        title: 'The Red Cross and the Geneva Convention',
        place: 'Geneva, Switzerland',
        lon: 6.147,
        lat: 46.202,
        text: [
          'Henry Dunant, a Geneva businessman, happens on the field of Solferino the day after forty thousand men have been left dead and wounded there, with almost no one to tend them. He organises the local women to help, and writes a book that asks why this should not be prepared for.',
          'A committee of five in Geneva takes it up. In 1864 twelve states sign a convention protecting the wounded and those who care for them, under the sign of a red cross. It is the beginning of the laws of war.',
        ],
      },
      {
        id: 'meiji',
        hero: {
          file: 'meiji.webp',
          alt: 'A crowd kneels in the street as the emperor’s palanquin is carried past in procession.',
          credit:
            'The emperor Meiji arriving in Tokyo, engraving after Alfred Roussin, 1869. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Evil customs of the past shall be broken off. Knowledge shall be sought throughout the world, so as to strengthen the foundations of imperial rule.',
          by: 'The Charter Oath, 1868',
          voice: 'meiji.mp3',
        },
        when: '1868',
        title: 'The Meiji Restoration',
        place: 'Tokyo, Japan',
        lon: 139.77,
        lat: 35.68,
        text: [
          'Reforming samurai overthrow the shogunate in the name of the emperor and set out to match Western power: railways, conscription, factories, schools and a constitution within a generation.',
          'Japan becomes the first industrial power outside Europe and North America, and soon an empire-builder itself.',
        ],
      },
      {
        id: 'suez-1869',
        hero: {
          file: 'suez-1869.webp',
          alt: 'A procession of ships decked with flags moves along the canal past crowds on the banks.',
          credit:
            'The opening of the Suez Canal, 17 November 1869, by Édouard Riou. Public domain.',
        },
        quote: {
          text: 'My country is no longer in Africa; we are now part of Europe.',
          by: 'Ismail Pasha, khedive of Egypt',
          voice: 'suez-1869.mp3',
        },
        when: '1869',
        title: 'The Suez Canal opens',
        place: 'Ismailia, Egypt',
        lon: 32.27,
        lat: 30.6,
        text: [
          'After ten years of digging, at first by conscripted Egyptian peasants with baskets and later by steam dredgers, a canal a hundred and sixty kilometres long joins the Mediterranean to the Red Sea. The voyage from London to Bombay is shortened by more than seven thousand kilometres.',
          'The opening is celebrated with fireworks, an opera house and a procession of royal yachts. The cost helps to bankrupt Egypt. Britain buys the ruler’s shares in 1875 and occupies the country in 1882.',
        ],
      },
      {
        id: 'promontory',
        hero: {
          file: 'promontory.webp',
          alt: 'Crowds of workmen stand between two locomotives meeting nose to nose as the engineers shake hands.',
          credit:
            'East and West shaking hands at the laying of the last rail, 10 May 1869. Photo: Andrew J. Russell, public domain.',
        },
        quote: {
          text: 'The last rail is laid. The last spike is driven. The Pacific railroad is completed.',
          by: 'Telegram to President Grant, 10 May 1869',
          voice: 'promontory.mp3',
        },
        when: '1869',
        title: 'Rails join across a continent',
        place: 'Promontory Summit, Utah, United States',
        lon: -112.55,
        lat: 41.62,
        text: [
          'One company has built east from California, blasting through the Sierra Nevada with a workforce mostly of Chinese migrants; another west across the plains, largely with Irish labourers and war veterans. They meet in the Utah desert, where a last spike of gold is tapped into place and the blows sent by telegraph to every city.',
          'The journey from New York to San Francisco falls from months to a week. Settlers pour west. The bison herds are shot from the trains, and the peoples of the plains are confined to reservations within twenty years.',
        ],
      },
      {
        id: 'yasnaya-polyana',
        hero: {
          file: 'yasnaya-polyana.webp',
          alt: 'An old man in a peasant smock ploughs a field behind two white horses.',
          credit:
            'Tolstoy ploughing, by Ilya Repin, 1887. Public domain.',
        },
        quote: {
          text: 'The strongest of all warriors are these two: Time and Patience.',
          by: 'Leo Tolstoy, War and Peace',
          voice: 'yasnaya-polyana.mp3',
        },
        when: '1869',
        title: 'Tolstoy finishes War and Peace',
        place: 'Yasnaya Polyana, Russia',
        lon: 37.52,
        lat: 54.07,
        text: [
          'In 1861 the tsar frees twenty-three million serfs, peasants who could be bought and sold with the land. They get their freedom but not enough land, and must pay for what they get. On his estate south of Moscow, Count Leo Tolstoy, who has opened a school for peasant children, spends six years on a novel about Russia in the wars against Napoleon.',
          'In two generations Russia, the least free great country in Europe, produces Pushkin, Dostoevsky, Chekhov, Tchaikovsky and Mendeleev. Tolstoy’s later teaching of non-violence reaches the young Gandhi.',
        ],
      },
      {
        id: 'self-strengthening',
        hero: {
          file: 'self-strengthening.webp',
          alt: 'A photograph of Li Hongzhang, a tall man with a thin beard in a dark fur-trimmed robe and cap, seated.',
          credit:
            'Li Hongzhang, photographed by John Thomson, 1870s. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This is a great upheaval such as has not been seen in three thousand years.',
          by: 'Li Hongzhang, memorial to the throne',
          voice: 'self-strengthening.mp3',
        },
        when: '1872',
        title: 'Li Hongzhang and self-strengthening',
        place: 'Tianjin, China',
        lon: 117.2,
        lat: 39.13,
        text: [
          'Li Hongzhang, who rose by defeating the Taiping, governs north China from Tianjin for a quarter of a century. He founds a steamship company, coal mines, a telegraph line, cotton mills and a modern navy, and sends boys to school in America.',
          'The plan is Chinese learning for the foundation and Western learning for use: guns and ships without changing who rules, or how. Japan, starting at the same time, changes far more.',
        ],
      },
      {
        id: 'edison',
        hero: {
          file: 'edison.webp',
          alt: 'A group of men sit and stand in front of a wooden factory building.',
          credit:
            'The glass-blowing crew at Edison’s lamp factory, Menlo Park, about 1880. Public domain.',
        },
        quote: {
          text: 'We will make electricity so cheap that only the rich will burn candles.',
          by: 'Thomas Edison',
          voice: 'edison.mp3',
        },
        when: '1879',
        title: 'Edison’s electric light',
        place: 'Menlo Park, New Jersey, United States',
        lon: -74.34,
        lat: 40.565,
        text: [
          'Thomas Edison has set up something new: a laboratory with a staff, built to turn out inventions to order. After testing thousands of materials, his team gets a filament of carbonised thread to glow for more than thirteen hours in a glass bulb emptied of air.',
          'The lamp is the small part. Within three years he has designed generators, cables, fuses and meters, and lights a square mile of Manhattan from one station. Electricity goes on to drive motors, trams, lifts and factories, and to change the hours people keep.',
        ],
      },
      {
        id: 'isandlwana',
        hero: {
          file: 'isandlwana.webp',
          alt: 'Red-coated soldiers make a last stand as Zulu warriors close in below a rocky hill.',
          credit:
            'The battle of Isandlwana, by Charles Edwin Fripp, 1885. National Army Museum, public domain.',
        },
        quote: {
          text: 'An assegai has been thrust into the belly of the nation.',
          by: 'Cetshwayo, king of the Zulu, on his own losses that day',
          voice: 'isandlwana.mp3',
        },
        when: '1879',
        title: 'The Zulu defeat a British army',
        place: 'Isandlwana, South Africa',
        lon: 30.65,
        lat: -28.35,
        text: [
          'Sixty years earlier Shaka forged the Zulu clans into a kingdom with a drilled army of spearmen. Britain, wanting a single South Africa under its control, invades on a pretext. Beneath a sphinx-shaped hill, twenty thousand Zulu overrun a camp armed with breech-loading rifles and kill some thirteen hundred of its defenders.',
          'It is the worst defeat a modern European army has suffered from an African one. Six months later the Zulu capital is burnt and the king a prisoner. Gold is found on the Rand in 1886, and the whole region is under white rule by 1902.',
        ],
      },
      {
        id: 'krakatoa',
        hero: {
          file: 'krakatoa.webp',
          alt: 'A towering black cloud of ash billows from the volcano over the sea.',
          credit:
            'The eruption of Krakatoa, lithograph of 1888. Public domain.',
        },
        quote: {
          text: 'I am writing this blind in pitch darkness. We are under a continual rain of pumice-stone and dust. I am convinced that the Day of Judgement has come.',
          by: 'Captain Sampson of the British ship Norham Castle, in his log',
          voice: 'krakatoa.mp3',
        },
        when: '1883',
        title: 'Krakatoa explodes',
        place: 'Sunda Strait, Indonesia',
        lon: 105.9,
        lat: -6.05,
        text: [
          'An island volcano between Java and Sumatra blows itself apart. The loudest sound in recorded history is heard nearly five thousand kilometres away; waves thirty metres high sweep the coasts of the strait and drown some thirty-six thousand people.',
          'News of it reaches London within hours by undersea telegraph cable, the first disaster the whole world follows as it happens. Dust in the upper air cools the planet for several years and turns sunsets blood-red from Norway to New York.',
        ],
      },
      {
        id: 'berlin-conference',
        hero: {
          file: 'berlin-conference.webp',
          alt: 'A cartoon of crowned rulers carving up a cake labelled Africa with knives.',
          credit:
            'Cartoon of the Berlin Conference, by François Maréchal, 1884. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'We have been giving away mountains and rivers and lakes to each other, only hindered by the small impediment that we never knew exactly where the mountains and rivers and lakes were.',
          by: 'Lord Salisbury, British prime minister, 1890',
          voice: 'berlin-conference.mp3',
        },
        also: ['Dem. Rep. Congo', 'Nigeria', 'Kenya', 'Ethiopia'],
        when: '1884',
        title: 'Europe divides Africa on paper',
        place: 'Berlin, Germany',
        lon: 13.4,
        lat: 52.52,
        text: [
          'Diplomats from fourteen powers meet to set rules for claiming African territory. No African ruler is invited.',
          'By 1914, nearly the whole continent is under European control, with only Ethiopia and Liberia independent. Many borders drawn in these years, cutting across peoples and kingdoms, are still in place.',
        ],
      },
      {
        id: 'pasteur',
        hero: {
          file: 'pasteur.webp',
          alt: 'Louis Pasteur at his laboratory bench, studying a glass jar.',
          credit:
            'Louis Pasteur, by Albert Edelfelt, 1885. Public domain.',
        },
        quote: {
          text: 'In the fields of observation, chance favours only the prepared mind.',
          by: 'Louis Pasteur, lecture at Lille, 1854',
          voice: 'pasteur.mp3',
        },
        when: '1885',
        title: 'Pasteur’s rabies vaccine',
        place: 'Paris, France',
        lon: 2.311,
        lat: 48.84,
        text: [
          'Louis Pasteur, a chemist, has shown that fermentation and decay are the work of living microbes, and that diseases are too. He has made vaccines for animals by weakening the germ. A boy of nine, bitten fourteen times by a rabid dog, is brought to his laboratory; Pasteur, who is not a doctor, risks the untried treatment, and the boy lives.',
          'Germ theory transforms medicine within a generation: clean water, antiseptic surgery, vaccines. Life expectancy in rich countries nearly doubles over the following century.',
        ],
      },
      {
        id: 'benz',
        hero: {
          file: 'benz.webp',
          alt: 'A light three-wheeled carriage with a small engine at the back and wire-spoked wheels.',
          credit:
            'A replica of the 1886 Benz Patent-Motorwagen, Automobile Driving Museum, California. Photo: Daderot, CC0.',
        },
        quote: {
          text: 'The present construction is intended mainly for driving light carriages and small vessels, such as are used to carry one to four persons.',
          by: 'Karl Benz, patent no. 37435',
          voice: 'benz.mp3',
        },
        when: '1886',
        title: 'The first motor car',
        place: 'Mannheim, Germany',
        lon: 8.47,
        lat: 49.49,
        text: [
          'Karl Benz, an engineer, patents a three-wheeled carriage driven by a small engine that burns petrol vapour. Two years later his wife Bertha, without telling him, drives it a hundred kilometres to her mother’s, buying fuel at a chemist’s and mending it with a hatpin and a garter.',
          'Germany, united only in 1871, leads the world in chemicals, electrical goods and engineering by 1900. The car, mass-produced in America from 1908, reshapes cities, work and landscape, and makes oil the most contested commodity on Earth.',
        ],
      },
      {
        id: 'vladivostok',
        hero: {
          file: 'vladivostok.webp',
          alt: 'Workmen push loaded carts along a timber trestle over a marsh.',
          credit:
            'Building the Trans-Siberian railway. Photographer unknown, public domain.',
        },
        quote: {
          text: 'The Siberian highway is the longest and, I think, the ugliest road on earth.',
          by: 'Anton Chekhov, crossing Siberia by cart the year before',
          voice: 'vladivostok.mp3',
        },
        when: '1891',
        title: 'The Trans-Siberian railway is begun',
        place: 'Vladivostok, Russia',
        lon: 131.88,
        lat: 43.11,
        text: [
          'Russians reached the Pacific in the 1630s, trapping sable, but Siberia remains months away from Moscow by cart and river. The heir to the throne tips the first barrow of earth at Vladivostok. Convicts, soldiers and peasants lay more than nine thousand kilometres of track in twenty-five years: the longest railway in the world.',
          'Millions of peasants move east along it to farm. It also carries Russian ambitions into Manchuria and Korea, where they collide with Japan’s, and in 1905 an Asian power defeats a European one.',
        ],
      },
      {
        id: 'ellis-island',
        hero: {
          file: 'ellis-island.webp',
          alt: 'Immigrant women wait behind a railing as an inspector questions them at Ellis Island.',
          credit:
            'Immigrants at Ellis Island, between 1907 and 1917. Bain Collection, Library of Congress, public domain.',
        },
        quote: {
          text: 'Give me your tired, your poor, your huddled masses yearning to breathe free.',
          by: 'Emma Lazarus, “The New Colossus”, 1883',
          voice: 'ellis-island.mp3',
        },
        when: '1892',
        title: 'Ellis Island opens',
        place: 'Ellis Island, New York, United States',
        lon: -74.04,
        lat: 40.699,
        text: [
          'Steamships have made crossing the Atlantic a matter of a week and a few weeks’ wages. On an island in New York harbour, in sight of the new Statue of Liberty, the government opens a station to inspect those who arrive in steerage. Up to five thousand a day pass through its hall.',
          'Twelve million people enter here in sixty years: Italians, Jews from Russia, Poles, Greeks, Irish. In the century before 1914 some fifty million Europeans cross the oceans, the largest movement of people yet seen.',
        ],
      },
      {
        id: 'weihaiwei',
        also: ['Japan'],
        hero: {
          file: 'weihaiwei.webp',
          alt: 'A Japanese colour print: on the deck of a warship, Chinese officers in robes stand before Japanese naval officers in dark uniforms.',
          credit:
            'The surrender at Weihaiwei, woodblock print by Migita Toshihide, 1895. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Four hundred million people shed tears together. To the ends of the earth, where is our sacred land?',
          by: 'Tan Sitong, ‘Feelings’',
          voice: 'weihaiwei.mp3',
        },
        when: '1895',
        title: 'Defeat by Japan',
        place: 'Weihaiwei, Shandong, China',
        lon: 122.12,
        lat: 37.5,
        text: [
          'China and Japan go to war over Korea. Li Hongzhang’s fleet, the largest in Asia on paper, is beaten off the Yalu and then trapped in its own harbour at Weihaiwei, where its admiral takes poison. The peace gives Japan the island of Taiwan and a huge indemnity.',
          'To lose to Europeans was one thing; to lose to a small neighbour that had learned from China for a thousand years is a shock of another kind. The powers now scramble for leased ports and railway rights, and young Chinese begin to talk of reform, or revolution.',
        ],
      },
      {
        id: 'lumiere',
        hero: {
          file: 'lumiere.webp',
          alt: 'A still from the first film: workers streaming out of the gates of the Lumière factory.',
          credit:
            'Workers leaving the Lumière factory, 1895. Public domain.',
        },
        quote: {
          text: 'When anyone can photograph those dear to them, no longer motionless but in their movement, their action, with speech on their lips, death will cease to be absolute.',
          by: 'A Paris newspaper, La Poste, after the first show',
          voice: 'lumiere.mp3',
        },
        when: '1895',
        title: 'The first film show',
        place: 'Lyon, France',
        lon: 4.87,
        lat: 45.745,
        text: [
          'Auguste and Louis Lumière, who make photographic plates in Lyon, build a hand-cranked box that is camera, printer and projector in one. Their first film shows their own workers leaving the factory. In December they hire a basement in Paris and charge one franc to watch ten films of under a minute each.',
          'Within two years their operators have filmed and shown pictures on every inhabited continent. A new art, and the first mass entertainment shared by the whole world, grows from it.',
        ],
      },
      {
        id: 'olympics-1896',
        hero: {
          file: 'olympics-1896.webp',
          alt: 'Spyridon Louis in a traditional kilt, among a crowd at the first modern games.',
          credit:
            'Spyridon Louis, winner of the marathon, Athens, 1896. Public domain.',
        },
        quote: {
          text: 'The important thing in life is not the triumph but the struggle; the essential thing is not to have conquered but to have fought well.',
          by: 'Pierre de Coubertin, founder of the modern games',
          voice: 'olympics-1896.mp3',
        },
        when: '1896',
        title: 'The Olympic games are revived',
        place: 'Athens, Greece',
        lon: 23.741,
        lat: 37.968,
        text: [
          'A French baron, Pierre de Coubertin, who believes that sport builds character and friendship between nations, persuades delegates from a dozen countries to revive the ancient games. An old stadium in Athens is rebuilt in marble. Two hundred and forty-one athletes come, all men.',
          'A Greek water-carrier, Spyridon Louis, wins the new race from Marathon. The games grow into the largest regular gathering on Earth, watched by thousands of millions, and a stage on which nations measure themselves against each other.',
        ],
      },
      {
        id: 'adwa',
        hero: {
          file: 'adwa.webp',
          alt: 'An Ethiopian painting of the battle: the emperor and empress with their armies, Italian troops in disarray.',
          credit:
            'The battle of Adwa, Ethiopian painting. Photo: AralGuillaume, CC0.',
        },
        quote: {
          text: 'Enemies have now come upon us to ruin our country and to change our religion. With the help of God I will not deliver my country to them.',
          by: 'Menelik II, proclamation of mobilisation, 1895',
          voice: 'adwa.mp3',
        },
        when: '1896',
        title: 'Ethiopia defeats Italy at Adwa',
        place: 'Adwa, Ethiopia',
        lon: 38.9,
        lat: 14.17,
        text: [
          'By the 1890s European powers have claimed nearly all of Africa. Italy, which holds Eritrea, asserts a protectorate over Ethiopia on the strength of a treaty that says one thing in Italian and another in Amharic. Emperor Menelik calls up a hundred thousand men, many with modern rifles he has been buying for years.',
          'In the mountains near Adwa they destroy an Italian army of seventeen thousand. Italy recognises Ethiopia’s independence. It is the only African state to keep its freedom by force of arms, and a beacon to colonised peoples everywhere.',
        ],
      },
      {
        id: 'hundred-days',
        hero: {
          file: 'hundred-days.webp',
          alt: 'A court portrait of a slight young emperor in a yellow dragon robe and red-topped hat, seated on a throne.',
          credit:
            'The Guangxu emperor, by a Qing court painter. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'If the young are wise, the country is wise; if the young are strong, the country is strong.',
          by: 'Liang Qichao, ‘Young China’',
          voice: 'hundred-days.mp3',
        },
        when: '1898',
        title: 'A hundred days of reform',
        place: 'Beijing, China',
        lon: 116.38,
        lat: 39.92,
        text: [
          'The young Guangxu emperor, advised by the scholar Kang Youwei and his pupil Liang Qichao, issues some forty decrees in a summer: modern schools, a university, railways, a budget, an end to the old examination essay. After 103 days his aunt, the Empress Dowager Cixi, locks him up on an island in the palace lake.',
          'Six reformers are beheaded; Kang and Liang escape to Japan, where Liang’s journalism teaches a generation. The university survives and becomes Peking University. The last chance of change from the top has gone.',
        ],
      },
      {
        id: 'boxers',
        hero: {
          file: 'boxers.webp',
          alt: 'A colour print of a battle before the walls of Beijing: ranks of foreign soldiers firing, shells bursting over a gate tower.',
          credit:
            'The Fall of the Peking Castle, lithograph by Kasai Torajiro, 1900. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'No rain comes from heaven, the earth is parched and dry, and all because the churches have bottled up the sky.',
          by: 'Boxer placard',
          voice: 'boxers.mp3',
        },
        when: '1900',
        title: 'The Boxer rising',
        place: 'Legation Quarter, Beijing, China',
        lon: 116.41,
        lat: 39.9,
        text: [
          'In the drought-stricken villages of north China, young men who believe ritual boxing makes them proof against bullets begin killing missionaries and Chinese Christians and tearing up railway lines. The court sides with them and declares war on the foreign powers; the legations in Beijing are besieged for fifty-five days.',
          'An army of eight nations relieves them, loots the capital, and imposes an indemnity that takes thirty-nine years to pay. The dynasty at last begins real reforms, and in 1905 ends the examinations after thirteen centuries. It is too late.',
        ],
      },
      {
        id: 'kitty-hawk',
        hero: {
          file: 'kitty-hawk.webp',
          alt: 'A biplane lifts off a rail on flat sand as a man runs alongside.',
          credit:
            'The first flight, 17 December 1903. Photo: John T. Daniels, public domain.',
        },
        quote: {
          text: 'Success. Four flights Thursday morning, all against twenty-one mile wind. Started from level with engine power alone. Inform press. Home Christmas.',
          by: 'Orville Wright, telegram to his father',
          voice: 'kitty-hawk.mp3',
        },
        when: '1903',
        title: 'The Wright brothers fly',
        place: 'Kitty Hawk, North Carolina, United States',
        lon: -75.67,
        lat: 36.02,
        text: [
          'Two bicycle makers from Ohio have spent four years on the problem others have neglected: not lifting a machine into the air but steering it there. They build their own wind tunnel, propellers and engine. On a cold morning on the dunes, Orville flies thirty-seven metres in twelve seconds; later that day Wilbur covers 260.',
          'Few believe it for years. Yet aeroplanes are fighting within eleven years, crossing the Atlantic within sixteen, and carrying passengers round the world within fifty.',
        ],
      },
      {
        id: 'bern-1905',
        hero: {
          file: 'bern-1905.webp',
          alt: 'Albert Einstein at a desk in the patent office, in a light suit.',
          credit:
            'Einstein at the patent office in Bern, about 1904–05. Photo: Lucien Chavan, public domain.',
        },
        quote: {
          text: 'The distinction between past, present and future is only a stubbornly persistent illusion.',
          by: 'Albert Einstein, in a letter of 1955',
          voice: 'bern-1905.mp3',
        },
        when: '1905',
        title: 'Einstein’s miracle year',
        place: 'Bern, Switzerland',
        lon: 7.45,
        lat: 46.948,
        text: [
          'A clerk of twenty-six at the Swiss patent office, working in the evenings, sends four papers to a physics journal in one year. One shows that light comes in packets; one proves that atoms exist; one, that time and length depend on the motion of whoever measures them; the last, that mass is a form of energy.',
          'Ten years later he shows that gravity is the bending of space and time. With the quantum theory that grows from his first paper, this is the physics behind atomic power, lasers, electronics and satellite navigation.',
        ],
      },
      {
        id: 'persia-1906',
        hero: {
          file: 'persia-1906.webp',
          alt: 'Rows of men in robes and turbans fill the hall of the first Persian parliament.',
          credit:
            'The first Majlis in session, Tehran, 1906. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The National Consultative Assembly represents the whole of the people of Persia, who thus participate in the economic and political affairs of the country.',
          by: 'The Fundamental Law of Persia, 1906',
          voice: 'persia-1906.mp3',
        },
        when: '1906',
        title: 'Persia wins a constitution',
        place: 'Tehran, Iran',
        lon: 51.432,
        lat: 35.69,
        text: [
          'Merchants, clerics and reformers, angry at a shah who sells the country’s customs and tobacco to foreigners, close the bazaar; fourteen thousand people camp in the grounds of the British legation. The dying shah gives way and signs a law creating an elected assembly, the Majlis.',
          'His successor shells the building two years later, and Britain and Russia divide the country into zones. But the constitution survives on paper until 1979, and the argument it began, over who rules Iran and by what right, has not ended.',
        ],
      },
      {
        id: 'masjed-soleyman',
        hero: {
          file: 'masjed-soleyman.webp',
          alt: 'Workmen in rough clothes stand by the timbers of an early oil derrick.',
          credit:
            'The first oil drilling at Masjed Soleyman. National Iranian Oil Company, public domain.',
        },
        quote: {
          text: 'See Psalm 104, verse 15, third sentence.',
          by: 'Lieutenant Arnold Wilson, telegraphing the news in code: “oil to make his face to shine”',
          voice: 'masjed-soleyman.mp3',
        },
        when: '1908',
        title: 'Oil is struck in Persia',
        place: 'Masjed Soleyman, Khuzestan, Iran',
        lon: 49.3,
        lat: 31.94,
        text: [
          'After seven years of drilling in the foothills of the Zagros, with the money almost gone and a letter on its way ordering him to stop, the engineer George Reynolds strikes oil at 360 metres. It spouts fifteen metres above the rig.',
          'It is the first great oilfield found in the Middle East. The company formed to work it becomes BP; the British navy converts from coal to oil and the British government buys control. The politics of the region turn on oil from now on.',
        ],
      },
      {
        id: 'wuchang',
        hero: {
          file: 'wuchang.webp',
          alt: 'A photograph of soldiers lined up before a brick government building, with two large flags of eighteen stars crossed over the gate.',
          credit:
            'The Hubei military government at Wuchang, 1911. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The hearts of the majority of the people are in favour of a republic. From the preference of the people’s hearts, the will of Heaven can be discerned.',
          by: 'Abdication edict of the last emperor',
          voice: 'wuchang.mp3',
        },
        when: '1911',
        title: 'The Wuchang rising ends the empire',
        place: 'Wuchang (Wuhan), China',
        lon: 114.3,
        lat: 30.54,
        text: [
          'A bomb goes off by accident in a revolutionaries’ workshop, the police find their membership lists, and soldiers of the Wuchang garrison who are on them mutiny rather than wait to be arrested. Within two months most provinces have declared against the Qing.',
          'Sun Yat-sen, who has plotted this for sixteen years, reads the news in a newspaper in Colorado and comes home to be provisional president. In February 1912 the six-year-old emperor abdicates. More than two thousand years of rule by emperors is over; what replaces it is not yet clear.',
        ],
      },
      {
        id: 'zapata',
        hero: {
          file: 'zapata.webp',
          alt: 'Emiliano Zapata, with a broad sombrero and a sword, sits among his officers.',
          credit:
            'Emiliano Zapata and his staff, 1911. Bain Collection, Library of Congress, public domain.',
        },
        quote: {
          text: 'The land belongs to those who work it with their hands.',
          by: 'Emiliano Zapata, watchword of his movement',
          voice: 'zapata.mp3',
        },
        when: '1911',
        title: 'Land and liberty',
        place: 'Ayala, Morelos, Mexico',
        lon: -98.98,
        lat: 18.77,
        text: [
          'Porfirio Díaz has ruled Mexico for thirty-four years; railways and foreign capital have come, and the villages have lost their land to sugar estates. When he is overthrown in 1911 the new president puts off land reform. In Morelos a village leader, Emiliano Zapata, issues a plan to take the land back at once.',
          'Ten years of revolution kill perhaps a million Mexicans. Zapata is shot in an ambush in 1919, but the constitution of 1917 declares land and subsoil the property of the nation.',
        ],
      },
      {
        id: 'south-pole',
        hero: {
          file: 'south-pole.webp',
          alt: 'Scott’s party stand by Amundsen’s small tent at the pole, a Norwegian flag above it.',
          credit:
            'Scott’s party at Amundsen’s tent at the South Pole, 18 January 1912. Photo: Henry Bowers, public domain.',
        },
        quote: {
          text: 'Great God! This is an awful place, and terrible enough for us to have laboured to it without the reward of priority.',
          by: 'Robert Falcon Scott, diary, 17 January 1912',
          voice: 'south-pole.mp3',
        },
        when: '1911',
        title: 'The South Pole is reached',
        place: 'South Pole, Antarctica',
        lon: 0.0,
        lat: -89.9,
        text: [
          'The last continent has no people and was first sighted only in 1820. Roald Amundsen of Norway, with four companions, skis and fifty-two dogs, reaches its centre on 14 December 1911 and is back at his ship in six weeks.',
          'A British party under Robert Scott, hauling their own sledges, arrive thirty-four days later to find his tent and flag. All five die on the way back. In 1959 twelve countries agree to keep Antarctica for peace and science, with no weapons and no new claims: the only continent never to have had a war.',
        ],
      },
    ],
  },
  {
    id: 'world-wars',
    name: 'World wars',
    span: '1914 – 1945',
    summary:
      'Two industrial wars kill tens of millions and bring down empires. Revolution, economic collapse and genocide come with them.',
    events: [
      {
        id: 'sarajevo',
        hero: {
          file: 'sarajevo.webp',
          alt: 'A young man fires a pistol into an open car carrying the archduke and his wife.',
          credit:
            'The assassination at Sarajevo, by Achille Beltrame, Domenica del Corriere, July 1914. Public domain.',
        },
        quote: {
          text: 'Sopherl! Sopherl! Don’t die! Stay alive for our children!',
          by: 'Archduke Franz Ferdinand to his wife, as Count Harrach heard him',
          voice: 'sarajevo.mp3',
        },
        also: ['Austria', 'Serbia', 'Germany', 'France', 'Russia', 'United Kingdom', 'Turkey'],
        when: '1914',
        title: 'Shots in Sarajevo',
        place: 'Sarajevo, Bosnia',
        lon: 18.41,
        lat: 43.86,
        text: [
          'A Bosnian Serb nationalist kills the heir to the Austro-Hungarian throne. Within six weeks, a chain of alliances pulls the great powers of Europe, and their empires, into war.',
          'The First World War kills around 20 million people and destroys four empires: the German, Austro-Hungarian, Russian and Ottoman.',
        ],
      },
      {
        id: 'panama',
        hero: {
          file: 'panama.webp',
          alt: 'Labourers work among rubble at the foot of a cutting through a hillside.',
          credit:
            'Workers at the Culebra Cut, 1904. Public domain.',
        },
        quote: {
          text: 'I took the Canal Zone and let Congress debate; and while the debate goes on, the canal does also.',
          by: 'Theodore Roosevelt, 1911',
          voice: 'panama.mp3',
        },
        when: '1914',
        title: 'The Panama Canal opens',
        place: 'Panama Canal, Panama',
        lon: -79.6,
        lat: 9.1,
        text: [
          'A French company spent nine years and twenty thousand lives trying to cut a canal through the isthmus, and went bankrupt. The United States encourages Panama to break away from Colombia, takes a strip across it, and first sets about the mosquitoes that carry yellow fever and malaria.',
          'Then forty thousand labourers, most from the West Indies, dig for ten years and build locks that lift ships twenty-six metres over the hills. The voyage from New York to San Francisco is shortened by thirteen thousand kilometres. The canal is handed to Panama in 1999.',
        ],
      },
      {
        id: 'verdun',
        hero: {
          file: 'verdun.webp',
          alt: 'A street in Verdun with a statue and an abandoned cart, during the battle.',
          credit:
            'Verdun, 1916. Agence Rol, Bibliothèque nationale de France, public domain.',
        },
        quote: {
          text: 'Humanity is mad. It must be mad to do what it is doing. What a massacre! What scenes of horror and carnage! Hell cannot be so terrible.',
          by: 'Lieutenant Alfred Joubaire, diary, days before he was killed',
          voice: 'verdun.mp3',
        },
        when: '1916',
        title: 'Verdun',
        place: 'Verdun, France',
        lon: 5.42,
        lat: 49.2,
        text: [
          'The Western Front is two lines of trenches from the Channel to Switzerland. The German command attacks the fortress town of Verdun, meaning to make France bleed in its defence. The battle lasts three hundred days. Some forty million shells fall on a few square kilometres of hills.',
          'About three hundred thousand men are killed, almost equally French and German, and the line ends roughly where it began. Villages there are never rebuilt. The memory shapes France’s dread of another war.',
        ],
      },
      {
        id: 'petrograd',
        hero: {
          file: 'petrograd.webp',
          alt: 'A giant figure with a red banner strides over the snowy streets of a city, crowds flowing beneath him.',
          credit:
            'The Bolshevik, by Boris Kustodiev, 1920. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'We shall now proceed to construct the socialist order.',
          by: 'Lenin to the Congress of Soviets, as John Reed heard him',
          voice: 'petrograd.mp3',
        },
        when: '1917',
        title: 'The Russian Revolution',
        place: 'Petrograd (St Petersburg), Russia',
        lon: 30.31,
        lat: 59.94,
        text: [
          'War-weary workers and soldiers topple the tsar in March. In November the Bolsheviks under Lenin seize power, promising peace, land and bread.',
          'The Soviet Union that follows is the first state to call itself communist. Its rivalry with capitalist powers shapes much of the century.',
        ],
      },
      {
        id: 'lu-xun',
        hero: {
          file: 'lu-xun.webp',
          alt: 'A photograph of Lu Xun, a man with cropped hair and a thick moustache, in a plain white jacket.',
          credit:
            'Lu Xun in 1930. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Hope cannot be said to exist, nor can it be said not to exist. It is like the roads across the earth: at first there were none, but when many people pass one way, a road is made.',
          by: 'Lu Xun, ‘My Old Home’',
          voice: 'lu-xun.mp3',
        },
        when: '1918',
        title: 'Lu Xun writes in plain speech',
        place: 'Shaoxing, Zhejiang, China',
        lon: 120.58,
        lat: 30.0,
        text: [
          'Zhou Shuren of Shaoxing studied medicine in Japan, then decided that what ailed China was not in its body. Under the pen name Lu Xun he publishes ‘A Madman’s Diary’, in which a man looks into the classics and finds between the lines two words: eat people.',
          'It is written in the spoken language, not the classical one that only the schooled can read. The magazine New Youth is urging exactly this, with science and democracy besides. Within a few years newspapers, textbooks and novels have all gone over to plain speech.',
        ],
      },
      {
        id: 'may-fourth',
        hero: {
          file: 'may-fourth.webp',
          alt: 'A photograph of a dense crowd of students with banners in front of the Gate of Heavenly Peace.',
          credit:
            'Students gathered before Tiananmen in the protests of 1919. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'China’s territory may be conquered, but it cannot be given away. The Chinese people may be massacred, but they will not surrender.',
          by: 'Manifesto of the Beijing students',
          voice: 'may-fourth.mp3',
        },
        when: '1919',
        title: 'The Fourth of May',
        place: 'Tiananmen, Beijing, China',
        lon: 116.397,
        lat: 39.907,
        text: [
          'China sent 140,000 labourers to the Western Front and expects the peace conference to return the German-held ports of Shandong. Instead the powers at Versailles hand them to Japan. Three thousand students march to the Gate of Heavenly Peace and burn the house of a minister.',
          'Strikes and boycotts spread to two hundred cities, and China refuses to sign the treaty. The day gives its name to a whole movement of new thought, and many of those who march will lead the country’s parties and universities for the next fifty years.',
        ],
      },
      {
        id: 'amritsar-1919',
        hero: {
          file: 'amritsar-1919.webp',
          alt: 'A narrow walled passage between buildings, the only way into the garden.',
          credit:
            'The lane into Jallianwala Bagh, through which Dyer’s soldiers entered. Photo: P. P. Yoonus, 2010, public domain.',
        },
        quote: {
          text: 'The time has come when badges of honour make our shame glaring in their incongruous context of humiliation.',
          by: 'Rabindranath Tagore, giving up his knighthood',
          voice: 'amritsar-1919.mp3',
        },
        when: '1919',
        title: 'Massacre at Amritsar',
        place: 'Jallianwala Bagh, Amritsar, India',
        lon: 74.88,
        lat: 31.6206,
        text: [
          'On the day of the spring festival, several thousand people gather in a walled garden in Amritsar, some to protest at new emergency laws and many simply on holiday. General Reginald Dyer marches in fifty riflemen and, without warning, has them fire until their ammunition is nearly gone. Hundreds die.',
          'Dyer is praised by many in Britain. In India the killing ends the belief that British rule can be reformed into fairness. Gandhi launches his first nationwide campaign of non-cooperation the next year.',
        ],
      },
      {
        id: 'versailles-1919',
        hero: {
          file: 'versailles-1919.webp',
          alt: 'Statesmen gather round a table in the Hall of Mirrors as the German delegate signs.',
          credit:
            'The signing of peace in the Hall of Mirrors, 28 June 1919, by William Orpen. Public domain.',
        },
        quote: {
          text: 'This is not peace. It is an armistice for twenty years.',
          by: 'Marshal Ferdinand Foch',
          voice: 'versailles-1919.mp3',
        },
        when: '1919',
        title: 'The Treaty of Versailles',
        place: 'Versailles, France',
        lon: 2.123,
        lat: 48.8,
        text: [
          'Four empires have fallen, and some ten million soldiers are dead. In the Hall of Mirrors, where the German empire was proclaimed in 1871, German delegates sign a treaty they were not allowed to negotiate. Germany loses territory and its colonies, must disarm, accept blame for the war and pay reparations.',
          'New states appear from Finland to Yugoslavia, and a League of Nations is to keep the peace. The United States does not join. Germans of every party call the treaty a dictation, and one of them builds a career on it.',
        ],
      },
      {
        id: 'march-first',
        hero: {
          file: 'march-first.webp',
          alt: 'A crowd of Koreans in white clothing gathered in the street, in a 1919 photograph.',
          credit:
            'From a Korean independence pamphlet of 1919. Public domain.',
        },
        quote: {
          text: 'We hereby declare that Korea is an independent state and that Koreans are a self-governing people.',
          by: 'The Declaration of Independence of 1 March 1919',
          voice: 'march-first.mp3',
        },
        when: '1919',
        title: 'Korea’s March First movement',
        place: 'Seoul, Korea',
        lon: 126.988,
        lat: 37.571,
        text: [
          'Japan annexed Korea in 1910 and rules it through military police. Encouraged by the American president’s talk of self-determination, thirty-three religious leaders sign a declaration of independence, and it is read aloud in a Seoul park. Over the next weeks some two million people march, unarmed, shouting “Long live Korea”.',
          'Thousands are killed and tens of thousands arrested. Independence comes only with Japan’s defeat in 1945. But the first of March is where modern Korean nationhood begins, and China’s students rise on the fourth of May.',
        ],
      },
      {
        id: 'ccp-founding',
        hero: {
          file: 'ccp-founding.webp',
          alt: 'A photograph looking along the Shanghai waterfront in the 1920s: tall stone banks, motor cars, and boats on the river.',
          credit:
            'The Bund looking north, from the album Shanghai of Today, 1920s. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Look ahead to the world of the future: it will surely be a world of the red flag.',
          by: 'Li Dazhao, ‘The Victory of Bolshevism’',
          voice: 'ccp-founding.mp3',
        },
        when: '1921',
        title: 'A party is founded in Shanghai',
        place: 'French Concession, Shanghai, China',
        lon: 121.475,
        lat: 31.222,
        text: [
          'Thirteen delegates, speaking for some fifty members, meet in a brick house in the French Concession with two envoys from Moscow. When a stranger looks in, they scatter, and finish the congress on a hired pleasure boat on a lake a hundred kilometres away.',
          'One of them is a 27-year-old schoolteacher from Hunan named Mao Zedong. Shanghai, with its factories, foreign-run districts, gangsters and printing presses, is where modern China is being made; the Communist Party of China begins as one small society among many.',
        ],
      },
      {
        id: 'tutankhamun',
        hero: {
          file: 'tutankhamun.webp',
          alt: 'Workmen haul crated objects from the tomb along the floor of the Valley of the Kings.',
          credit:
            'Clearing Tutankhamun’s tomb. Photo: Harry Burton, public domain.',
        },
        quote: {
          text: 'Details of the room within emerged slowly from the mist: strange animals, statues, and gold. Everywhere the glint of gold.',
          by: 'Howard Carter',
          voice: 'tutankhamun.mp3',
        },
        when: '1922',
        title: 'Tutankhamun’s tomb is opened',
        place: 'Valley of the Kings, Egypt',
        lon: 32.601,
        lat: 25.74,
        text: [
          'After six seasons of finding almost nothing, Howard Carter’s workmen uncover a step cut in the rock. Sixteen steps lead to a sealed door, a corridor, and a second door, through which Carter pushes a candle.',
          'The four small rooms hold more than five thousand objects, among them a coffin of solid gold: the burial of a minor king who died at about nineteen. Egypt, newly independent, insists that every piece stays in the country, a turning point in who owns the past.',
        ],
      },
      {
        id: 'rome-1922',
        hero: {
          file: 'rome-1922.webp',
          alt: 'A large crowd fills a square before a palace, in an old news photograph.',
          credit:
            'Crowds before the Quirinal palace during the March on Rome, 28 October 1922. Public domain.',
        },
        quote: {
          text: 'Either the government will be given to us, or we shall seize it by marching on Rome.',
          by: 'Benito Mussolini, Naples, four days earlier',
          voice: 'rome-1922.mp3',
        },
        when: '1922',
        title: 'Mussolini marches on Rome',
        place: 'Rome, Italy',
        lon: 12.48,
        lat: 41.9,
        text: [
          'Italy has come out of the Great War on the winning side but indebted, strike-ridden and afraid of revolution. Benito Mussolini’s black-shirted squads have spent two years beating up socialists and burning union halls. Now some thirty thousand converge on the capital. The king declines to use the army and invites Mussolini to form a government.',
          'Within four years Italy is a one-party state with a leader who is always right. The method, and the word fascism, are copied across Europe.',
        ],
      },
      {
        id: 'ankara',
        hero: {
          file: 'ankara.webp',
          alt: 'A broad tree-lined boulevard of new public buildings, with a bus and a few cars.',
          credit:
            'Atatürk Boulevard, Ankara, in the 1930s. Turkish Directorate General of Press, public domain.',
        },
        quote: {
          text: 'Sovereignty belongs unconditionally to the nation.',
          by: 'Mustafa Kemal Atatürk',
          voice: 'ankara.mp3',
        },
        when: '1923',
        title: 'The Turkish republic',
        place: 'Ankara, Turkey',
        lon: 32.85,
        lat: 39.93,
        text: [
          'The Ottoman empire has lost the Great War and its Arab provinces, and the victors plan to divide Anatolia. Mustafa Kemal, a general, rallies resistance from a small town in the interior, drives out the Greek army and forces a new treaty. More than a million Greeks and Turks are exchanged across the Aegean.',
          'He abolishes the sultanate and the caliphate, and as president replaces Islamic law with a Swiss civil code and Arabic script with Latin letters, and gives women the vote. Parliament names him Atatürk, father of the Turks.',
        ],
      },
      {
        id: 'whampoa',
        hero: {
          file: 'whampoa.webp',
          alt: 'A photograph of two men in uniform walking past a rank of saluting soldiers.',
          credit:
            'Sun Yat-sen and Chiang Kai-shek reviewing cadets at Whampoa, 1924. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The work of the revolution is not yet done. Let all our comrades strive on.',
          by: 'Sun Yat-sen, last testament',
          voice: 'whampoa.mp3',
        },
        when: '1924',
        title: 'Sun Yat-sen builds an army',
        place: 'Whampoa, Guangzhou, China',
        lon: 113.42,
        lat: 23.09,
        text: [
          'The republic has fallen apart into the domains of rival generals. Sun Yat-sen, holding only Guangzhou, takes Soviet advice and money, allies his Nationalist Party with the Communists, and opens a military academy on an island in the Pearl River. Its commandant is Chiang Kai-shek; its political instructor is Zhou Enlai.',
          'Sun dies of cancer the next year. In 1926 the academy’s officers lead an army north and reunite most of the country; in 1927 Chiang turns on his Communist allies, and the two parties fight, on and off, for twenty-two years.',
        ],
      },
      {
        id: 'jinggangshan',
        hero: {
          file: 'jinggangshan.webp',
          alt: 'A hand-coloured photograph of a young Mao Zedong in a grey cap with a red star and a plain uniform.',
          credit:
            'Mao Zedong in Red Army uniform, photographed by Edgar Snow in 1936. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A single spark can start a prairie fire.',
          by: 'Mao Zedong, letter of January 1930',
          voice: 'jinggangshan.mp3',
        },
        when: '1927',
        title: 'Mao takes to the mountains',
        place: 'Jinggang Mountains, Jiangxi, China',
        lon: 114.17,
        lat: 26.57,
        text: [
          'In April 1927 Chiang Kai-shek’s men and the Shanghai gangs kill Communists and union organisers by the thousand. Mao Zedong leads the survivors of a failed rising in Hunan, about a thousand men, up into a remote range on the provincial border.',
          'Marx expected revolution from factory workers in cities. Mao, among bandits and poor farmers, works out another way: win the villages by sharing out the land, fight only when sure of winning, and surround the cities from the countryside.',
        ],
      },
      {
        id: 'wall-street',
        hero: {
          file: 'wall-street.webp',
          alt: 'A crowd of men in hats fills a narrow street of tall stone buildings.',
          credit:
            'Crowds outside the New York Stock Exchange, October 1929. Associated Press, public domain.',
        },
        quote: {
          text: 'Stock prices have reached what looks like a permanently high plateau.',
          by: 'Irving Fisher, economist, days before the crash',
          voice: 'wall-street.mp3',
        },
        when: '1929',
        title: 'The Wall Street crash',
        place: 'New York, United States',
        lon: -74.01,
        lat: 40.71,
        text: [
          'Share prices collapse in October, and bank failures and falling trade turn a downturn into the Great Depression. At its worst, a quarter of American workers have no job.',
          'The slump spreads around the world. In Germany and elsewhere it feeds extremist movements that promise order and revenge.',
        ],
      },
      {
        id: 'peking-man',
        hero: {
          file: 'peking-man.webp',
          alt: 'A brown fossil skullcap, low and long, mounted on a stand in a museum case.',
          credit:
            'Cast of a Peking Man skullcap. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Found skullcap. Perfect. Looks like man’s.',
          by: 'Pei Wenzhong, telegram from the dig',
          voice: 'peking-man.mp3',
        },
        when: '1929',
        title: 'A skull at Zhoukoudian',
        place: 'Zhoukoudian, Beijing, China',
        lon: 115.93,
        lat: 39.69,
        text: [
          'On a cold December afternoon, by candlelight at the bottom of a cave filled with ancient debris, a 25-year-old geologist frees a rounded bone from the clay. He wraps it in his quilt and takes it to Beijing himself.',
          'Peking Man lived here perhaps 700,000 years ago, made stone tools and, most think, used fire. The find helps to show that humans have a long past in Asia. The original fossils are packed for safety in 1941, as war approaches, and are never seen again.',
        ],
      },
      {
        id: 'salt-march',
        hero: {
          file: 'salt-march.webp',
          alt: 'Gandhi, staff in hand, walks at the head of a column of marchers in white homespun.',
          credit:
            'Gandhi on the Salt March, March 1930. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I want world sympathy in this battle of Right against Might.',
          by: 'Mohandas Gandhi, Dandi, 5 April 1930',
          voice: 'salt-march.mp3',
        },
        also: ['United Kingdom'],
        when: '1930',
        title: 'Gandhi’s Salt March',
        place: 'Dandi, India',
        lon: 72.8,
        lat: 20.89,
        text: [
          'Mohandas Gandhi walks about 390 kilometres to the sea and picks up a lump of natural salt, breaking a British law that taxes it. Tens of thousands are jailed for following him.',
          'The march shows how mass non-violent disobedience can undermine an empire. Later movements, including the American civil rights struggle, study its methods.',
        ],
      },
      {
        id: 'mukden',
        also: ['Japan'],
        hero: {
          file: 'mukden.webp',
          alt: 'A photograph of helmeted Japanese soldiers resting with their rifles in front of a Chinese shopfront.',
          credit:
            'Japanese soldiers near Mukden, October 1931. Agence Meurisse. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'My home is on the Songhua River in the north-east, where there are forests and coal mines, and soya beans and sorghum all across the hills.',
          by: 'Zhang Hanhui, ‘On the Songhua River’',
          voice: 'mukden.mp3',
        },
        when: '1931',
        title: 'Japan seizes Manchuria',
        place: 'Mukden (Shenyang), China',
        lon: 123.43,
        lat: 41.8,
        text: [
          'On the night of 18 September, Japanese officers blow up a short stretch of their own railway outside Mukden, blame Chinese troops, and attack. Within five months their army holds the whole north-east, with its coal, iron and thirty million people, and sets up a puppet state under the last Qing emperor.',
          'China appeals to the League of Nations, which sends a commission and does nothing more; Japan walks out. For China the Second World War begins here, and exiles from the north-east carry their song across the country.',
        ],
      },
      {
        id: 'berlin-1933',
        hero: {
          file: 'berlin-1933.webp',
          alt: 'A crowd watches flames rise from a bonfire of books at night.',
          credit:
            'The book burning in Berlin, 10 May 1933. Public domain.',
        },
        quote: {
          text: 'Where they burn books, they will in the end also burn people.',
          by: 'Heinrich Heine, 1821; his books were among those burnt',
          voice: 'berlin-1933.mp3',
        },
        when: '1933',
        title: 'Hitler takes power',
        place: 'Berlin, Germany',
        lon: 13.376,
        lat: 52.518,
        text: [
          'Six million Germans are out of work, and the parties of the republic cannot govern. Conservative politicians, sure that they can control him, have Adolf Hitler made chancellor in January. Within two months the parliament building has burnt, opponents are in the first concentration camp, and he rules by decree.',
          'In May students burn the books of Jewish and dissenting authors in front of the Berlin opera house. Jews are driven from their professions, then stripped of citizenship. Six years later Germany starts a war for the mastery of Europe.',
        ],
      },
      {
        id: 'long-march',
        hero: {
          file: 'long-march.webp',
          alt: 'A chain bridge and a row of red-roofed buildings on the bank of a fast green river, under a steep wooded slope.',
          credit:
            'The Luding bridge over the Dadu river. Photo: Huangdan2060, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'The Red Army fears not the trials of a distant march; ten thousand rivers and a thousand mountains are nothing to them.',
          by: 'Mao Zedong, ‘The Long March’',
          voice: 'long-march.mp3',
        },
        when: '1935',
        title: 'The Long March',
        place: 'Luding Bridge, Sichuan, China',
        lon: 102.23,
        lat: 29.91,
        text: [
          'Encircled in Jiangxi, some 86,000 Communists break out and walk west, then north, for a year: about nine thousand kilometres, over snow passes and bogs and across the Dadu river on an iron-chain bridge whose planks have been taken up.',
          'Perhaps eight thousand reach the dry hills of the north-west. It is a retreat, and almost the end; but on the way Mao becomes the party’s leader, and the survivors, who go on to govern China, never doubt afterwards that they were meant to win.',
        ],
      },
      {
        id: 'marco-polo-bridge',
        also: ['Japan'],
        hero: {
          file: 'marco-polo-bridge.webp',
          alt: 'An old photograph of a long, low stone bridge of many arches crossing a wide sandy riverbed.',
          credit:
            'The Marco Polo Bridge, photographed by Thomas Child in 1877. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Arise, you who refuse to be slaves! With our flesh and blood, let us build our new Great Wall.',
          by: 'Tian Han, ‘March of the Volunteers’',
          voice: 'marco-polo-bridge.mp3',
        },
        when: '1937',
        title: 'War at the Marco Polo Bridge',
        place: 'Lugou Bridge, Beijing, China',
        lon: 116.21,
        lat: 39.85,
        text: [
          'On the night of 7 July, Japanese troops on exercise near an old stone bridge outside Beijing report a man missing and demand to search a walled town. Shots are fired. This time the Chinese government does not give way, and the fighting spreads to Shanghai and then everywhere.',
          'The war lasts eight years and costs China perhaps fourteen million dead and eighty million made homeless. A film song from 1935 becomes its marching tune and, later, the national anthem.',
        ],
      },
      {
        id: 'nanjing-1937',
        also: ['Japan'],
        hero: {
          file: 'nanjing-1937.webp',
          alt: 'A grainy photograph of people in padded winter clothes gathered at the gate of a building hung with a tall sign.',
          credit:
            'A refugee shelter of the Nanjing Safety Zone, winter 1937–38. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'There probably is no crime that has not been committed in this city today.',
          by: 'Minnie Vautrin, diary, 16 December 1937',
          voice: 'nanjing-1937.mp3',
        },
        when: '1937',
        title: 'The fall of Nanjing',
        place: 'Nanjing, China',
        lon: 118.78,
        lat: 32.06,
        text: [
          'The Japanese army enters the Chinese capital on 13 December. Over the following six weeks its soldiers kill prisoners of war and civilians in tens or hundreds of thousands, and rape women in numbers no one can count.',
          'Some twenty foreigners who have stayed behind, among them an American teacher and a German businessman who is a member of the Nazi party, mark out a safety zone that shelters about 200,000 people. Their diaries and films are evidence at the war crimes trials in Tokyo.',
        ],
      },
      {
        id: 'kolyma',
        hero: {
          file: 'kolyma.webp',
          alt: 'Men in fur hats and padded coats sit on a sledge of hay in a snowy forest.',
          credit:
            'Gulag prisoners at work, 1936–37. Public domain.',
        },
        quote: {
          text: 'We live without feeling the country beneath us, our speeches inaudible ten steps away.',
          by: 'Osip Mandelstam, 1933; he died in a transit camp on the way to Kolyma',
          voice: 'kolyma.mp3',
        },
        when: '1937',
        title: 'The Great Terror',
        place: 'Kolyma, Russia',
        lon: 150.8,
        lat: 59.56,
        text: [
          'Stalin has forced the peasants into collective farms, at the cost of a famine that kills millions, and built heavy industry at breakneck speed. Now he turns on the Communist Party, the army and anyone under suspicion. In two years some 750,000 people are shot, after confessions obtained by torture.',
          'Millions more are sent to labour camps, the Gulag. The most dreaded are the gold mines of Kolyma in the far north-east, reached by prison ship, where winter temperatures fall below minus fifty.',
        ],
      },
      {
        id: 'guernica',
        hero: {
          file: 'guernica.webp',
          alt: 'An aerial view of a town of gutted, roofless buildings.',
          credit:
            'Guernica in ruins after the bombing, 1937. Public domain.',
        },
        quote: {
          text: 'Guernica, the most ancient town of the Basques and the centre of their cultural tradition, was completely destroyed yesterday afternoon by insurgent air raiders.',
          by: 'George Steer, The Times, 28 April 1937',
          voice: 'guernica.mp3',
        },
        when: '1937',
        title: 'Guernica',
        place: 'Guernica, Basque Country, Spain',
        lon: -2.68,
        lat: 43.31,
        text: [
          'Spain’s generals have risen against its elected left-wing government, and the country is at war with itself; Germany and Italy arm one side, the Soviet Union the other. On a market day German and Italian aircraft bomb the Basque town of Guernica for three hours and machine-gun those who run.',
          'Picasso paints the scene, in black and grey, for the world fair in Paris. The generals win in 1939 and Franco rules until 1975. The bombing of towns from the air becomes the ordinary practice of the war that follows.',
        ],
      },
      {
        id: 'westerplatte',
        hero: {
          file: 'westerplatte.webp',
          alt: 'A grey battleship lies in the harbour behind a curtain of smoke.',
          credit:
            'The battleship Schleswig-Holstein shelling Westerplatte, 1 September 1939. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Westerplatte fights on.',
          by: 'Polish Radio, repeated on each day of the siege',
          voice: 'westerplatte.mp3',
        },
        also: ['Germany', 'United Kingdom', 'France', 'Russia', 'Japan', 'China', 'United States of America'],
        when: '1939',
        title: 'The Second World War begins',
        place: 'Gdańsk, Poland',
        lon: 18.67,
        lat: 54.41,
        text: [
          'On 1 September a German warship opens fire on the Polish garrison at Westerplatte as Hitler’s armies invade. Britain and France declare war two days later.',
          'Fighting spreads across Europe, Africa, Asia and the Pacific. By 1945 the war has killed 70 million people or more, most of them civilians.',
        ],
      },
      {
        id: 'chongqing',
        hero: {
          file: 'chongqing.webp',
          alt: 'A photograph of a city street in flames at night, smoke pouring from the buildings on both sides.',
          credit:
            'Chongqing burning after an air raid. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Once war breaks out, there is no north or south, no young or old: everyone, whoever they may be, has the duty to defend the homeland.',
          by: 'Chiang Kai-shek, speech at Lushan, July 1937',
          voice: 'chongqing.mp3',
        },
        when: '1939',
        title: 'Chongqing under the bombs',
        place: 'Chongqing, China',
        lon: 106.55,
        lat: 29.56,
        text: [
          'Having lost the coast, the government retreats a thousand kilometres up the Yangtze, behind the gorges. Factories are carried inland piece by piece, universities walk there, and a city of under half a million on a rock between two rivers becomes the capital of a country of refugees.',
          'Japan cannot reach it by land and tries to break it from the air. For five summers Chongqing is the most bombed city in the world, and its people sit out the raids in tunnels cut into the cliffs. China, by not giving in, ties down more than half a million Japanese troops until 1945.',
        ],
      },
      {
        id: 'auschwitz',
        hero: {
          file: 'auschwitz.webp',
          alt: 'Railway tracks in the snow lead to the long brick gatehouse of Birkenau.',
          credit:
            'The gate of Auschwitz II-Birkenau, spring 1945. Photo: Stanisław Mucha, public domain.',
        },
        quote: {
          text: 'It happened, therefore it can happen again: this is the core of what we have to say.',
          by: 'Primo Levi, survivor of Auschwitz',
          voice: 'auschwitz.mp3',
        },
        also: ['Germany'],
        when: '1940 – 1945',
        title: 'The Holocaust',
        place: 'Auschwitz, occupied Poland',
        lon: 19.2,
        lat: 50.03,
        text: [
          'Nazi Germany and its collaborators murder six million Jews, about two thirds of the Jews of Europe, along with Roma, disabled people and others.',
          'At the Auschwitz camp complex alone, some 1.1 million people are killed. The word genocide is coined in 1944 to name such a crime.',
        ],
      },
      {
        id: 'blitz',
        hero: {
          file: 'blitz.webp',
          alt: 'The dome of St Paul’s rises above smoke and fire after a night of bombing.',
          credit:
            'St Paul’s survives, 29 December 1940. Photo: Herbert Mason, public domain.',
        },
        quote: {
          text: 'Let us therefore brace ourselves to our duties, and so bear ourselves that, if the British Empire and its Commonwealth last for a thousand years, men will still say: This was their finest hour.',
          by: 'Winston Churchill, 18 June 1940',
          voice: 'blitz.mp3',
        },
        when: '1940',
        title: 'Britain stands alone',
        place: 'London, England',
        lon: -0.098,
        lat: 51.514,
        text: [
          'France has fallen in six weeks and the British army has been lifted off the beach at Dunkirk without its guns. Through the summer the German air force tries to destroy the Royal Air Force, and fails. From September it bombs London on fifty-seven nights running.',
          'Some forty thousand civilians are killed by the following May. But Britain does not make peace, and the island remains as the base from which, with American and Soviet power, Hitler’s Europe is eventually broken.',
        ],
      },
      {
        id: 'pearl-harbor',
        hero: {
          file: 'pearl-harbor.webp',
          alt: 'The battleship Arizona, its mast tilted, burns in thick black smoke.',
          credit:
            'USS Arizona burning at Pearl Harbor, 7 December 1941. US National Archives, public domain.',
        },
        quote: {
          text: 'Yesterday, December 7th, 1941, a date which will live in infamy, the United States of America was suddenly and deliberately attacked.',
          by: 'Franklin D. Roosevelt, to Congress',
          voice: 'pearl-harbor.mp3',
        },
        when: '1941',
        title: 'Pearl Harbor',
        place: 'Pearl Harbor, Hawaii, United States',
        lon: -157.95,
        lat: 21.365,
        text: [
          'Japan, four years into its war in China and cut off from American oil, decides to seize the oilfields of south-east Asia and to cripple the one fleet that could stop it. On a Sunday morning, aircraft from six carriers sink or damage eight battleships at their moorings and kill some 2,400 people.',
          'The American carriers are at sea and escape. The United States enters the war, Germany declares war on it four days later, and the conflicts in Europe and Asia become one. American factories decide the outcome.',
        ],
      },
      {
        id: 'tehran-1943',
        hero: {
          file: 'tehran-1943.webp',
          alt: 'Stalin, Roosevelt and Churchill sit side by side on a portico.',
          credit:
            'Stalin, Roosevelt and Churchill at Tehran, 28 November 1943. US Army Signal Corps, public domain.',
        },
        quote: {
          text: 'We came here with hope and determination. We leave here, friends in fact, in spirit and in purpose.',
          by: 'The Tehran Declaration, 1 December 1943',
          voice: 'tehran-1943.mp3',
        },
        when: '1943',
        title: 'The Big Three meet at Tehran',
        place: 'Tehran, Iran',
        lon: 51.418,
        lat: 35.697,
        text: [
          'Roosevelt, Churchill and Stalin meet for the first time, in a country their troops have occupied to keep its oil and its supply route to Russia. Over four days at the Soviet embassy they agree that Britain and America will invade France in the spring of 1944.',
          'They also begin to settle the world after the war: Poland’s borders moved west, Germany divided, a new organisation of united nations. Stalin, whose armies are doing most of the fighting, gets most of what he asks.',
        ],
      },
      {
        id: 'stalingrad',
        hero: {
          file: 'stalingrad.webp',
          alt: 'A fountain of children dancing in a ring stands among burnt-out buildings.',
          credit:
            'The Children’s Khorovod fountain in ruined Stalingrad, 1943. Photo: Sergey Strunnikov, public domain.',
        },
        quote: {
          text: 'For us there is no land beyond the Volga.',
          by: 'Vasily Zaitsev, sniper of the 62nd Army',
          voice: 'stalingrad.mp3',
        },
        when: '1943',
        title: 'Stalingrad',
        place: 'Stalingrad (Volgograd), Russia',
        lon: 44.52,
        lat: 48.71,
        text: [
          'Germany invades the Soviet Union in 1941 with three million men and reaches the edge of Moscow. The next summer it drives for the oil of the Caucasus and for the city on the Volga that bears Stalin’s name. The fighting goes from house to house, floor to floor, for five months.',
          'In November Soviet armies close a ring round the attackers. The ninety thousand survivors surrender in February. The Soviet Union loses some twenty-seven million people in the war; it is on this front that the German army is broken.',
        ],
      },
      {
        id: 'yanan',
        hero: {
          file: 'yanan.webp',
          alt: 'A photograph of Mao Zedong in a padded jacket and cap, speaking beside a banner to a large crowd on bare ground.',
          credit:
            'Mao Zedong addressing a meeting at Yan’an, 1944. United States government photograph. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'All men must die, but death can vary in its significance. To die for the people is weightier than Mount Tai.',
          by: 'Mao Zedong, ‘Serve the People’',
          voice: 'yanan.mp3',
        },
        when: '1944',
        title: 'The caves of Yan’an',
        place: 'Yan’an, Shaanxi, China',
        lon: 109.49,
        lat: 36.6,
        text: [
          'From a town of cave houses in the loess hills, the Communists run a state behind Japanese lines. Rents are cut, soldiers grow their own grain, and students who have walked here from the cities are taught, and made, to think alike. Mao’s speech at a charcoal burner’s funeral borrows a line from Sima Qian.',
          'American officers who visit in 1944 are struck by the contrast with Chongqing. By the war’s end the party has 1.2 million members and governs ninety million people.',
        ],
      },
      {
        id: 'd-day',
        hero: {
          file: 'd-day.webp',
          alt: 'American soldiers wade from a landing craft towards a beach under fire.',
          credit:
            'Into the jaws of death, Omaha Beach, 6 June 1944. Photo: Robert F. Sargent, US Coast Guard, public domain.',
        },
        quote: {
          text: 'You are about to embark upon the Great Crusade, toward which we have striven these many months. The eyes of the world are upon you.',
          by: 'General Dwight Eisenhower, order of the day, 6 June 1944',
          voice: 'd-day.mp3',
        },
        when: '1944',
        title: 'D-Day',
        place: 'Normandy beaches, France',
        lon: -0.87,
        lat: 49.37,
        text: [
          'On the morning of 6 June, some 156,000 American, British and Canadian soldiers cross the Channel in nearly seven thousand vessels and land on five beaches. On the one code-named Omaha, the first waves are cut down in the surf. By nightfall all five are held.',
          'It is the largest invasion by sea ever made. Paris is free in August. With the Soviet armies advancing from the east at far greater cost, Germany is caught between two fronts, and surrenders eleven months later.',
        ],
      },
      {
        id: 'hiroshima',
        hero: {
          file: 'hiroshima.webp',
          alt: 'A woman with burns on her face sits waiting as a man is treated at a makeshift hospital.',
          credit:
            'Survivors at a field hospital after the bombing, September 1945. Photo: Wayne Miller, US Navy, public domain.',
        },
        quote: {
          text: 'Let all the souls here rest in peace, for we shall not repeat the evil.',
          by: 'Inscription on the cenotaph at Hiroshima',
          voice: 'hiroshima.mp3',
        },
        also: ['United States of America'],
        when: '1945',
        title: 'The atomic bomb',
        place: 'Hiroshima, Japan',
        lon: 132.45,
        lat: 34.39,
        text: [
          'On 6 August a single American bomb destroys the city of Hiroshima. A second falls on Nagasaki three days later, and Japan surrenders within the month.',
          'More than 100,000 people are killed at once and many more die later of injuries and radiation. Humanity now has the means to destroy itself.',
        ],
      },
      {
        id: 'united-nations',
        hero: {
          file: 'united-nations.webp',
          alt: 'Delegates talk with an American sergeant at the San Francisco conference.',
          credit:
            'Delegates at the United Nations Conference in San Francisco, 1945. UN photograph, public domain.',
        },
        quote: {
          text: 'We the peoples of the United Nations, determined to save succeeding generations from the scourge of war, which twice in our lifetime has brought untold sorrow to mankind.',
          by: 'Charter of the United Nations',
          voice: 'united-nations.mp3',
        },
        when: '1945',
        title: 'The United Nations is founded',
        place: 'San Francisco, United States',
        lon: -122.42,
        lat: 37.77,
        text: [
          'Delegates of fifty countries sign a charter creating an organisation meant to prevent another world war.',
          'Three years later its members adopt the Universal Declaration of Human Rights, the first global statement of rights that belong to every person.',
        ],
      },
      {
        id: 'trinity',
        hero: {
          file: 'trinity.webp',
          alt: 'A glowing dome of fire swells over the desert floor a fraction of a second after detonation.',
          credit:
            'The Trinity fireball, 16 milliseconds after detonation. Photo: Berlyn Brixner, Los Alamos, public domain.',
        },
        quote: {
          text: 'Now I am become Death, the destroyer of worlds.',
          by: 'The Bhagavad Gita, as Robert Oppenheimer recalled thinking of it',
          voice: 'trinity.mp3',
        },
        when: '1945',
        title: 'The first atomic explosion',
        place: 'Jornada del Muerto, New Mexico, United States',
        lon: -106.475,
        lat: 33.677,
        text: [
          'Fearing that Germany will build one first, the United States has spent two thousand million dollars and the work of 130,000 people on a bomb that releases the energy of the atomic nucleus. Before dawn on 16 July a ball of plutonium the size of an orange is set off on a steel tower in the desert.',
          'The flash is seen three hundred kilometres away; the sand beneath turns to green glass. Three weeks later two such bombs destroy Hiroshima and Nagasaki. Humanity now has the means to end itself.',
        ],
      },
      {
        id: 'surrender-1945',
        hero: {
          file: 'surrender-1945.webp',
          alt: 'Japanese officials in morning coats and uniforms stand on the deck of an American battleship.',
          credit:
            'The Japanese delegation aboard USS Missouri, 2 September 1945. US Army Signal Corps, public domain.',
        },
        quote: {
          text: 'We have resolved to pave the way for a grand peace for all the generations to come, by enduring the unendurable and suffering what is insufferable.',
          by: 'Emperor Hirohito, broadcast of 15 August 1945',
          voice: 'surrender-1945.mp3',
        },
        when: '1945',
        title: 'The emperor speaks',
        place: 'Tokyo, Japan',
        lon: 139.753,
        lat: 35.683,
        text: [
          'Japan’s cities have been burnt, its fleet sunk, two of its cities destroyed by single bombs, and the Soviet Union has invaded Manchuria. The government is deadlocked; the emperor is asked to decide. At noon on 15 August his recorded voice, which his subjects have never heard, is broadcast in formal court language.',
          'Many listeners grasp only gradually that the war is lost. Some sixty million people have died in it across the world. American forces occupy Japan for seven years, and the emperor declares that he is not a god.',
        ],
      },
    ],
  },
  {
    id: 'our-times',
    name: 'Our times',
    span: '1945 – today',
    summary:
      'Empires give way to nearly two hundred independent states. A nuclear stand-off between two superpowers ends without world war, and digital networks connect most of humanity.',
    events: [
      {
        id: 'nuremberg',
        hero: {
          file: 'nuremberg.webp',
          alt: 'Rows of defendants sit in the dock, guarded by military policemen in white helmets.',
          credit:
            'The defendants at Nuremberg. Photo: Raymond D’Addario, US Army, public domain.',
        },
        quote: {
          text: 'That four great nations, flushed with victory and stung with injury, stay the hand of vengeance and voluntarily submit their captive enemies to the judgment of the law.',
          by: 'Robert Jackson, chief American prosecutor, opening the case',
          voice: 'nuremberg.mp3',
        },
        when: '1945',
        title: 'The Nuremberg trials',
        place: 'Nuremberg, Germany',
        lon: 11.048,
        lat: 49.454,
        text: [
          'In the city where the Nazi party held its rallies, twenty-one surviving leaders of the German state sit in a dock before American, British, French and Soviet judges. They are charged with waging aggressive war, war crimes and crimes against humanity. The evidence is largely their own paperwork, and film from the camps.',
          'Twelve are sentenced to hang. The trial establishes that obeying orders is no defence and that rulers may be answerable to law beyond their own state: the root of today’s international criminal courts.',
        ],
      },
      {
        id: 'proclamation-1945',
        hero: {
          file: 'proclamation-1945.webp',
          alt: 'Sukarno, in white, reads the proclamation into a microphone before a small crowd.',
          credit:
            'Sukarno proclaims independence, 17 August 1945. Photo: Frans Mendur, public domain.',
        },
        quote: {
          text: 'We, the people of Indonesia, hereby declare the independence of Indonesia. Matters concerning the transfer of power will be carried out in an orderly manner and in the shortest possible time.',
          by: 'The Proclamation, read by Sukarno, 17 August 1945',
          voice: 'proclamation-1945.mp3',
        },
        when: '1945',
        title: 'Indonesia declares independence',
        place: 'Jakarta, Indonesia',
        lon: 106.845,
        lat: -6.203,
        text: [
          'Two days after Japan’s surrender ends its three-year occupation of the Dutch East Indies, and before the Dutch can return, Sukarno reads a two-sentence statement from the porch of his house. A home-made red and white flag is raised.',
          'The Dutch fight for four years to recover the colony and give up in 1949. A country of thousands of islands and hundreds of languages, united chiefly by having had the same coloniser, becomes the fourth most populous nation on Earth.',
        ],
      },
      {
        id: 'hanoi-1945',
        hero: {
          file: 'hanoi-1945.webp',
          alt: 'Ho Chi Minh and Vo Nguyen Giap stand with American officers in a jungle clearing.',
          credit:
            'Ho Chi Minh and Vo Nguyen Giap with an American OSS team, 1945. US Army, public domain.',
        },
        quote: {
          text: 'Vietnam has the right to be a free and independent country, and in fact it is so already.',
          by: 'Ho Chi Minh, 2 September 1945',
          voice: 'hanoi-1945.mp3',
        },
        when: '1945',
        title: 'Vietnam declares independence',
        place: 'Ba Dinh Square, Hanoi, Vietnam',
        lon: 105.834,
        lat: 21.037,
        text: [
          'Vietnam has been under French rule for eighty years and Japanese occupation for five; a famine has just killed more than a million in the north. On the day Japan signs its surrender, Ho Chi Minh, a communist who has spent thirty years abroad, reads a declaration to half a million people. It begins by quoting the American one.',
          'France returns to retake its colony and is beaten in 1954 at Dien Bien Phu. The country is divided, and the United States takes up the war against the north.',
        ],
      },
      {
        id: 'india-1947',
        hero: {
          file: 'india-1947.webp',
          alt: 'Nehru speaks at the microphone in the assembly hall, as members sit at the desks below.',
          credit:
            'Jawaharlal Nehru giving the “tryst with destiny” speech, 14–15 August 1947. Public domain.',
        },
        quote: {
          text: 'At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.',
          by: 'Jawaharlal Nehru, 14 August 1947',
          voice: 'india-1947.mp3',
        },
        also: ['Pakistan', 'Bangladesh', 'United Kingdom'],
        when: '1947',
        title: 'Independence and Partition',
        place: 'New Delhi, India',
        lon: 77.21,
        lat: 28.61,
        text: [
          'British rule in South Asia ends at midnight on 15 August, and the subcontinent is divided into India and Pakistan.',
          'Partition uproots more than ten million people and costs hundreds of thousands of lives, possibly over a million. Indian independence also speeds the end of European empires across Asia and Africa.',
        ],
      },
      {
        id: 'japan-1947',
        hero: {
          file: 'japan-1947.webp',
          alt: 'A printed page of the new Constitution of Japan in Japanese.',
          credit:
            'The Constitution of Japan, promulgated 1946. Public domain.',
        },
        quote: {
          text: 'Aspiring sincerely to an international peace based on justice and order, the Japanese people forever renounce war as a sovereign right of the nation.',
          by: 'Constitution of Japan, Article 9',
          voice: 'japan-1947.mp3',
        },
        when: '1947',
        title: 'Japan renounces war',
        place: 'Tokyo, Japan',
        lon: 139.745,
        lat: 35.676,
        text: [
          'Under American occupation Japan adopts a new constitution, drafted in a week by the occupiers’ staff and then debated and amended by an elected parliament in which women sit for the first time. The emperor becomes a symbol; the people are sovereign; land is given to those who farm it.',
          'Its ninth article gives up war and armed forces for ever. The country turns its energies to making things: ships, steel, cameras, cars, electronics. By 1968 it is the second largest economy in the world.',
        ],
      },
      {
        id: 'karachi-1947',
        hero: {
          file: 'karachi-1947.webp',
          alt: 'A portrait of Muhammad Ali Jinnah in a dark coat.',
          credit:
            'Muhammad Ali Jinnah. Government of Pakistan, public domain.',
        },
        quote: {
          text: 'You are free; you are free to go to your temples, you are free to go to your mosques or to any other place of worship in this State of Pakistan.',
          by: 'Muhammad Ali Jinnah, 11 August 1947',
          voice: 'karachi-1947.mp3',
        },
        when: '1947',
        title: 'Pakistan is created',
        place: 'Karachi, Pakistan',
        lon: 67.03,
        lat: 24.86,
        text: [
          'Muhammad Ali Jinnah, a lawyer, has argued for seven years that the Muslims of British India are a nation and need a state of their own. Britain, leaving in haste, agrees to divide the country. On 14 August Pakistan comes into being in two parts, sixteen hundred kilometres apart.',
          'Jinnah, dying of tuberculosis, tells its assembly that religion is not the business of the state. He lives thirteen months more. Pakistan and India fight over Kashmir within weeks, and three times again.',
        ],
      },
      {
        id: 'israel-1948',
        hero: {
          file: 'israel-1948.webp',
          alt: 'David Ben-Gurion reads the declaration at a long table beneath a portrait of Herzl and two flags.',
          credit:
            'The declaration of the State of Israel, 14 May 1948. Photo: Rudi Weissenstein, public domain.',
        },
        quote: {
          text: 'We hereby declare the establishment of a Jewish state in the Land of Israel, to be known as the State of Israel.',
          by: 'Declaration of 14 May 1948, read by David Ben-Gurion',
          voice: 'israel-1948.mp3',
        },
        when: '1948',
        title: 'Israel is founded; Palestinians are displaced',
        place: 'Tel Aviv, Israel',
        lon: 34.77,
        lat: 32.064,
        text: [
          'For half a century Jews fleeing persecution in Europe have been settling in Palestine, ruled by Britain since 1917; after the murder of six million, the survivors have nowhere else. The United Nations votes to divide the country. On the day Britain leaves, David Ben-Gurion declares a Jewish state, and five Arab armies invade.',
          'Israel survives and enlarges its borders. Some seven hundred thousand Palestinian Arabs flee or are driven from their homes and are not allowed back; they call it the Nakba, the catastrophe. The conflict is unresolved.',
        ],
      },
      {
        id: 'beijing-1949',
        hero: {
          file: 'beijing-1949.webp',
          alt: 'Mao Zedong reads from a sheet of paper into a microphone, officials standing beside him.',
          credit:
            'Mao Zedong proclaims the People’s Republic, Beijing, 1 October 1949. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Ours will no longer be a nation subject to insult and humiliation. We have stood up.',
          by: 'Mao Zedong, 21 September 1949',
          voice: 'beijing-1949.mp3',
        },
        when: '1949',
        title: 'The People’s Republic of China',
        place: 'Beijing, China',
        lon: 116.4,
        lat: 39.9,
        text: [
          'After decades of invasion and civil war, the Communist Party under Mao Zedong takes power over the world’s most populous country.',
          'The following decades bring upheaval and famine. Market reforms from 1978 then lift hundreds of millions of people out of poverty and make China a leading economy.',
        ],
      },
      {
        id: 'yalu',
        also: ['North Korea', 'South Korea'],
        hero: {
          file: 'yalu.webp',
          alt: 'An aerial photograph of long bridges across a wide river, with smoke rising from bomb bursts at one end.',
          credit:
            'The bridges over the Yalu under American air attack, November 1950. US Navy. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Valiantly, in high spirits, we cross the Yalu River. To keep the peace and defend the motherland is to protect our homes.',
          by: 'Battle Song of the Chinese People’s Volunteers',
          voice: 'yalu.mp3',
        },
        when: '1950',
        title: 'Across the Yalu',
        place: 'Andong (Dandong), China',
        lon: 124.39,
        lat: 40.12,
        text: [
          'A year after the People’s Republic is founded, American-led United Nations forces fighting in Korea approach the river that marks China’s border. In October Chinese troops cross by night, in secret, in cotton uniforms and canvas shoes, and drive them back down the peninsula.',
          'The war ends in 1953 where it began, on the 38th parallel, at a cost to China of some 180,000 dead, among them Mao’s eldest son. It fixes the hostility between China and the United States for twenty years.',
        ],
      },
      {
        id: 'korean-war',
        hero: {
          file: 'korean-war.webp',
          alt: 'Officers sign documents at two tables in a hut at Panmunjom.',
          credit:
            'The signing of the armistice, 27 July 1953. US Department of Defense, public domain.',
        },
        quote: {
          text: 'A complete cessation of hostilities and of all acts of armed force in Korea, until a final peaceful settlement is achieved.',
          by: 'The Armistice Agreement, 27 July 1953',
          voice: 'korean-war.mp3',
        },
        when: '1950',
        title: 'The Korean War',
        place: 'Panmunjom, Korea',
        lon: 126.72,
        lat: 37.9,
        also: ['North Korea'],
        text: [
          'Korea, freed from Japan, is divided between a Soviet-backed north and an American-backed south. In June 1950 the north invades. United Nations forces under American command push it back to the Chinese border; China sends in hundreds of thousands of troops; the front settles near where it began.',
          'Some three million people die, most of them civilians. An armistice is signed in 1953, but no peace treaty. The two Koreas, one a closed dynasty and one eventually a rich democracy, still face each other across the same line.',
        ],
      },
      {
        id: 'tehran-1953',
        hero: {
          file: 'tehran-1953.webp',
          alt: 'A dense crowd of men and women in the streets of Tehran, some waving papers.',
          credit:
            'Crowds in Tehran, August 1953. Photo: William Arthur Cram, public domain.',
        },
        quote: {
          text: 'My greatest sin is that I nationalised Iran’s oil industry, and discarded the system of political and economic exploitation by the world’s greatest empire.',
          by: 'Mohammad Mossadegh, at his trial',
          voice: 'tehran-1953.mp3',
        },
        when: '1953',
        title: 'Mossadegh is overthrown',
        place: 'Tehran, Iran',
        lon: 51.41,
        lat: 35.7,
        text: [
          'Mohammad Mossadegh, the elected prime minister, has nationalised the British-owned oil company. Britain blockades Iran’s oil, and persuades the United States that he is opening the door to communism. Agents of both pay for crowds and officers; after four days of confusion his house is shelled and he is arrested.',
          'The shah returns from a brief flight abroad and rules for twenty-five years with American backing. Iranians do not forget how he was restored.',
        ],
      },
      {
        id: 'dna',
        quote: {
          text: 'It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material.',
          by: 'James Watson and Francis Crick, in Nature, 25 April 1953',
          voice: 'dna.mp3',
        },
        when: '1953',
        title: 'The double helix',
        place: 'Cambridge, England',
        lon: 0.119,
        lat: 52.203,
        text: [
          'In a hut at the Cavendish laboratory, Francis Crick and James Watson build a model from wire and metal plates. It shows the molecule of heredity as two strands twisted round each other, joined by pairs of bases like the rungs of a ladder. It rests on X-ray pictures taken in London by Rosalind Franklin.',
          'Because each strand determines the other, the molecule can copy itself. Within fifty years the three thousand million letters of the human sequence have been read, and genes can be edited.',
        ],
      },
      {
        id: 'bandung',
        hero: {
          file: 'bandung.webp',
          alt: 'Delegates sit in rows at long tables in a crowded hall.',
          credit:
            'A plenary session of the Bandung Conference, 1955. Indonesian Foreign Ministry, public domain.',
        },
        quote: {
          text: 'This is the first intercontinental conference of coloured peoples in the history of mankind.',
          by: 'Sukarno, opening the conference',
          voice: 'bandung.mp3',
        },
        when: '1955',
        title: 'Asia and Africa meet at Bandung',
        place: 'Bandung, Java, Indonesia',
        lon: 107.61,
        lat: -6.92,
        text: [
          'Leaders of twenty-nine Asian and African countries, most of them independent for less than ten years and together holding more than half of humanity, meet in a hill town in Java. Nehru, Zhou Enlai, Nasser and Sukarno are there. No Western power is invited.',
          'They condemn colonialism in all its forms and refuse to line up with either Washington or Moscow. Out of Bandung grows the non-aligned movement, and the idea of a “third world” with interests of its own.',
        ],
      },
      {
        id: 'suez-1956',
        hero: {
          file: 'suez-1956.webp',
          alt: 'Thick black smoke pours from burning oil tanks over the harbour of Port Said, seen from the air.',
          credit:
            'Port Said under attack, 5 November 1956. Fleet Air Arm photograph, public domain.',
        },
        quote: {
          text: 'We dug the canal with our lives, our skulls, our bones, our blood.',
          by: 'Gamal Abdel Nasser, Alexandria, 26 July 1956',
          voice: 'suez-1956.mp3',
        },
        when: '1956',
        title: 'Nasser takes the canal',
        place: 'Port Said, Egypt',
        lon: 32.3,
        lat: 31.26,
        text: [
          'Gamal Abdel Nasser, the army officer who rules Egypt, announces to a crowd that the Suez Canal Company, owned in London and Paris, now belongs to Egypt. Its tolls will pay for the dam at Aswan.',
          'Britain, France and Israel secretly agree to attack, and take Port Said. The United States and the Soviet Union both demand that they leave, and they do. The old European empires learn that they can no longer act alone, and Nasser becomes the hero of the Arab world.',
        ],
      },
      {
        id: 'ghana',
        hero: {
          file: 'ghana.webp',
          alt: 'Kwame Nkrumah waves from a porch between Richard Nixon and an American general.',
          credit:
            'Nkrumah with Vice-President Richard Nixon, who attended Ghana’s independence. US National Archives, public domain.',
        },
        quote: {
          text: 'At long last, the battle has ended! And thus Ghana, your beloved country, is free forever.',
          by: 'Kwame Nkrumah, Accra, 6 March 1957',
          voice: 'ghana.mp3',
        },
        also: ['United Kingdom'],
        when: '1957',
        title: 'Ghana becomes independent',
        place: 'Accra, Ghana',
        lon: -0.2,
        lat: 5.56,
        text: [
          'Under Kwame Nkrumah, the Gold Coast becomes the first colony in sub-Saharan Africa to win independence from European rule.',
          'It sets off a wave: in 1960 alone, seventeen African countries become independent.',
        ],
      },
      {
        id: 'hundred-flowers',
        hero: {
          file: 'hundred-flowers.webp',
          alt: 'Mao Zedong in a grey suit sits writing at a small table by an aeroplane window.',
          credit:
            'Mao Zedong at work on an aeroplane, 1957. Photo: Hou Bo. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Let a hundred flowers bloom; let a hundred schools of thought contend.',
          by: 'Mao Zedong',
          voice: 'hundred-flowers.mp3',
        },
        when: '1957',
        title: 'A hundred flowers',
        place: 'Beijing, China',
        lon: 116.39,
        lat: 39.915,
        text: [
          'Using a phrase from the age of Confucius and Zhuangzi, Mao invites the country’s writers, scientists and teachers to say what is wrong with the party’s rule. After some hesitation they do, in wall posters and newspapers: about privilege, about fear, about being governed by people who know less than they do.',
          'After five weeks the invitation is withdrawn. More than half a million people are labelled ‘rightists’ and lose their posts or are sent to labour in the countryside, many for twenty years. Few speak freely again.',
        ],
      },
      {
        id: 'baikonur',
        hero: {
          file: 'baikonur.webp',
          alt: 'A polished metal sphere with its two halves opened to show the radio inside.',
          credit:
            'A model of Sputnik 1, Museum of Cosmonautics, Moscow. CC0.',
        },
        quote: {
          text: 'Off we go! I see Earth. It is so beautiful.',
          by: 'Yuri Gagarin, 12 April 1961',
          voice: 'baikonur.mp3',
        },
        when: '1957',
        title: 'Sputnik, and the first man in space',
        place: 'Baikonur, Kazakhstan',
        lon: 63.31,
        lat: 45.92,
        text: [
          'From a launch site on the Kazakh steppe, a Soviet rocket built to carry a hydrogen bomb puts a polished metal ball of eighty-four kilograms into orbit. Its radio beep is picked up by amateurs round the world. Americans, who had assumed their own lead, are shaken into a race.',
          'Three and a half years later, from the same pad, a carpenter’s son of twenty-seven named Yuri Gagarin circles the Earth in a hundred and eight minutes. Satellites now carry the world’s telephone calls, weather forecasts and maps.',
        ],
      },
      {
        id: 'great-leap',
        hero: {
          file: 'great-leap.webp',
          alt: 'A photograph of smiling villagers gathered round a tall signboard written in Chinese and Korean.',
          credit:
            'The founding of a people’s commune in Yanbian, August 1958. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'The bolder the man, the more the land will yield.',
          by: 'Slogan of 1958',
          voice: 'great-leap.mp3',
        },
        when: '1958',
        title: 'The Great Leap Forward',
        place: 'Chayashan, Henan, China',
        lon: 113.9,
        lat: 33.13,
        text: [
          'At Chayashan, twenty-seven farming co-operatives merge into the first ‘people’s commune’, with shared kitchens and no private plots. Within months the whole countryside is organised the same way. Mao means to overtake Britain in steel in fifteen years, and villagers melt their pots and tools in backyard furnaces.',
          'Officials report harvests several times the truth, and the state takes its share of the grain that does not exist. Between 1959 and 1961 some thirty million people, perhaps more, die of hunger. It is the worst famine in recorded history.',
        ],
      },
      {
        id: 'daqing',
        hero: {
          file: 'daqing.webp',
          alt: 'A photograph of oil workers in padded jackets and fur hats cutting a ribbon before a decorated locomotive.',
          credit:
            'The first trainload of oil leaves Daqing, 1960. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I would give twenty years of my life to win this great oilfield for the country.',
          by: 'Wang Jinxi, driller',
          voice: 'daqing.mp3',
        },
        when: '1959',
        title: 'Oil at Daqing',
        place: 'Daqing, Heilongjiang, China',
        lon: 125.0,
        lat: 46.59,
        text: [
          'China has almost no oil of its own; buses in Beijing run on bags of coal gas carried on their roofs. Then a test well on the frozen grasslands of the north-east strikes a field among the largest in the world. Forty thousand workers are sent to open it, living in dugouts.',
          'When a well threatens to blow out, the driller Wang Jinxi jumps into the pit and stirs the cement with his body. He is made a national hero, ‘Iron Man’; and when Soviet aid stops in 1960, Daqing lets China fuel itself.',
        ],
      },
      {
        id: 'congo-1960',
        hero: {
          file: 'congo-1960.webp',
          alt: 'Patrice Lumumba in a suit and glasses, writing among a group of men.',
          credit:
            'Patrice Lumumba in Brussels at the talks on independence, January 1960. Photo: Harry Pot, Anefo, CC0.',
        },
        quote: {
          text: 'We are proud of this struggle, of tears, of fire, and of blood, to the depths of our being, for it was a noble and just struggle.',
          by: 'Patrice Lumumba, 30 June 1960',
          voice: 'congo-1960.mp3',
        },
        when: '1960',
        title: 'The Congo becomes independent',
        place: 'Léopoldville (Kinshasa), DR Congo',
        lon: 15.3,
        lat: -4.32,
        text: [
          'The Congo was the private property of the Belgian king, under whom millions died collecting rubber, and then a colony that had trained fewer than twenty African graduates. In 1960 seventeen African countries become independent. In Léopoldville the Belgian king praises his forebears; the new prime minister, Patrice Lumumba, answers him unasked.',
          'Within days the army mutinies and the mining province secedes with Belgian help. Lumumba is murdered in January 1961. A general backed by the West rules for thirty-two years.',
        ],
      },
      {
        id: 'algiers',
        hero: {
          file: 'algiers.webp',
          alt: 'White Moorish-style buildings with towers in old Algiers.',
          credit:
            'Algiers, about 1899. Public domain.',
        },
        quote: {
          text: 'Goal: national independence, through the restoration of the sovereign, democratic and social Algerian state.',
          by: 'Proclamation of the National Liberation Front, 1 November 1954',
          voice: 'algiers.mp3',
        },
        when: '1962',
        title: 'Algeria wins its independence',
        place: 'Algiers, Algeria',
        lon: 3.06,
        lat: 36.75,
        text: [
          'France has held Algeria since 1830 and counts it part of France itself; a million European settlers live among nine million Muslims who have few rights. On 1 November 1954 a small nationalist front begins a rising. France sends half a million soldiers; both sides use terror, and the French army uses torture.',
          'The war brings down the French republic in 1958. De Gaulle, returned to power, concedes independence. Nearly all the settlers leave within months. Several hundred thousand Algerians have died.',
        ],
      },
      {
        id: 'havana-1962',
        hero: {
          file: 'havana-1962.webp',
          alt: 'An aerial reconnaissance photograph of a Cuban field, labelled with missile sites and fuel trailers.',
          credit:
            'A missile site at San Cristóbal photographed from the air, 1 November 1962. US government, public domain.',
        },
        quote: {
          text: 'We and you ought not now to pull on the ends of the rope in which you have tied the knot of war, because the more the two of us pull, the tighter that knot will be tied.',
          by: 'Nikita Khrushchev, letter to President Kennedy, 26 October 1962',
          voice: 'havana-1962.mp3',
        },
        when: '1962',
        title: 'The Cuban missile crisis',
        place: 'Havana, Cuba',
        lon: -82.38,
        lat: 23.13,
        text: [
          'Fidel Castro’s guerrillas took power in Cuba in 1959; the United States tried to overthrow him and failed. In October 1962 American aircraft photograph Soviet missiles being installed on the island, able to reach Washington in minutes. President Kennedy blockades Cuba and puts his bombers in the air.',
          'For thirteen days the world waits. Khrushchev agrees to take the missiles out; Kennedy promises not to invade, and quietly removes American missiles from Turkey. It is the nearest the Cold War comes to nuclear war. A direct telephone line is installed between the two capitals.',
        ],
      },
      {
        id: 'washington-1963',
        hero: {
          file: 'washington-1963.webp',
          alt: 'A huge crowd fills the Mall from the Lincoln Memorial to the reflecting pool.',
          credit:
            'Marchers at the Lincoln Memorial, 28 August 1963. US National Archives, public domain.',
        },
        quote: {
          text: 'I have a dream that one day this nation will rise up and live out the true meaning of its creed.',
          by: 'Martin Luther King Jr.',
          voice: 'washington-1963.mp3',
        },
        when: '1963',
        title: 'The March on Washington',
        place: 'Lincoln Memorial, Washington, United States',
        lon: -77.05,
        lat: 38.889,
        text: [
          'A century after emancipation, black Americans in the southern states are still kept from voting and segregated by law in schools, buses and cafés. Eight years of boycotts, sit-ins and marches, met with dogs, fire hoses and bombs, have brought the question to the capital. A quarter of a million people gather at the Lincoln Memorial.',
          'Martin Luther King, a Baptist minister of thirty-four, speaks last. Laws of 1964 and 1965 end legal segregation and protect the vote. The methods of the movement are studied by others across the world.',
        ],
      },
      {
        id: 'lop-nur',
        hero: {
          file: 'lop-nur.webp',
          alt: 'A boiling orange fireball rises over a dark desert plain.',
          credit:
            'China’s first atomic test, 16 October 1964, as printed in China Pictorial. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'China will never at any time and under any circumstances be the first to use nuclear weapons.',
          by: 'Statement of the Chinese government, 16 October 1964',
          voice: 'lop-nur.mp3',
        },
        when: '1964',
        title: 'China tests an atomic bomb',
        place: 'Lop Nur, Xinjiang, China',
        lon: 89.5,
        lat: 41.5,
        text: [
          'On a steel tower in the desert of the far west, a uranium device explodes with the force of twenty-two thousand tonnes of TNT. Its makers have worked for five years in secrecy and hunger, after Soviet advisers left and took their blueprints with them.',
          'China is the fifth country with the bomb, and the first outside Europe and North America. A hydrogen bomb follows thirty-two months later, a satellite in 1970, and a seat at the United Nations in 1971.',
        ],
      },
      {
        id: 'singapore-1965',
        hero: {
          file: 'singapore-1965.webp',
          alt: 'The Singapore River packed with wooden lighters, offices and shophouses along its bank.',
          credit:
            'The Singapore River in the mid-1960s. Photo: Daniel Regan, public domain.',
        },
        quote: {
          text: 'For me, it is a moment of anguish. All my life, my whole adult life, I have believed in merger and unity of the two territories.',
          by: 'Lee Kuan Yew, 9 August 1965',
          voice: 'singapore-1965.mp3',
        },
        when: '1965',
        title: 'Singapore is on its own',
        place: 'Singapore',
        lon: 103.85,
        lat: 1.29,
        text: [
          'An island port founded by the British in 1819, three quarters Chinese, has joined the new federation of Malaysia and after two years of quarrels over race is expelled from it. Its prime minister, Lee Kuan Yew, announces the separation on television and breaks off in tears. It has no hinterland, no army and no water supply of its own.',
          'In one generation, by trade, schooling, public housing and strict government, it becomes richer per head than Britain. South Korea, Taiwan and Hong Kong rise with it, and China studies them.',
        ],
      },
      {
        id: 'cultural-revolution',
        hero: {
          file: 'cultural-revolution.webp',
          alt: 'A red poster: a young Red Guard with an armband raises one arm before a sea of red flags.',
          credit:
            'A Cultural Revolution poster, 1967. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'A great revolution that touches people to their very souls.',
          by: 'Decision of the Central Committee, 8 August 1966',
          voice: 'cultural-revolution.mp3',
        },
        when: '1966',
        title: 'The Cultural Revolution',
        place: 'Tiananmen Square, Beijing, China',
        lon: 116.3975,
        lat: 39.9035,
        text: [
          'Mao, now seventy-two and fearing that the revolution is going soft, calls on the young to attack the party he built. A million students with red armbands fill Tiananmen Square to see him. Schools close; teachers, officials and neighbours are paraded, beaten, and driven to suicide; temples and books are destroyed.',
          'The army restores order, and seventeen million city youths are sent to the villages. The turmoil ends only with Mao’s death in 1976. The party itself later calls these ten years a catastrophe. Estimates of the dead run from several hundred thousand to two million.',
        ],
      },
      {
        id: 'may-68',
        hero: {
          file: 'may-68.webp',
          alt: 'A red screen-printed poster of a face under a general’s cap, its mouth pulled into a grimace, beneath the words “Il veut”.',
          credit:
            'A poster of the Atelier populaire, made in the occupied École des Beaux-Arts, May–June 1968. CC0.',
        },
        quote: {
          text: 'Beneath the paving stones, the beach!',
          by: 'Slogan painted on the walls of Paris',
          voice: 'may-68.mp3',
        },
        when: '1968',
        title: 'May 1968',
        place: 'Latin Quarter, Paris, France',
        lon: 2.343,
        lat: 48.848,
        text: [
          'Students occupy the Sorbonne and fight the riot police with cobblestones. Then ten million workers, two thirds of the French workforce, go on strike. For some weeks the government seems to be falling. It wins an election in June, and wages rise.',
          'That year the young are in the streets from Prague to Mexico City, Chicago to Tokyo, against the war in Vietnam, against their universities, against their parents’ manners. Politics changes less than daily life: how people dress, speak, love and regard authority.',
        ],
      },
      {
        id: 'apollo',
        hero: {
          file: 'apollo.webp',
          alt: 'An astronaut in a white spacesuit stands on the grey lunar surface, the visor reflecting the photographer.',
          credit:
            'Buzz Aldrin on the Moon, 20 July 1969. Photo: Neil Armstrong, NASA, public domain.',
        },
        quote: {
          text: 'That’s one small step for man, one giant leap for mankind.',
          by: 'Neil Armstrong, 20 July 1969',
          voice: 'apollo.mp3',
        },
        when: '1969',
        title: 'People walk on the Moon',
        place: 'Cape Canaveral, United States',
        lon: -80.65,
        lat: 28.57,
        text: [
          'Apollo 11 lifts off from Florida, and four days later Neil Armstrong and Buzz Aldrin step onto the lunar surface. Around 600 million people watch on television.',
          'The landing is a product of Cold War rivalry between the United States and the Soviet Union. Its photographs of Earth as a small blue planet also change how people see their home.',
        ],
      },
      {
        id: 'arpanet',
        quote: {
          text: 'So the first message ever on the internet was “Lo”, as in “Lo and behold”.',
          by: 'Leonard Kleinrock, whose laboratory sent it',
          voice: 'arpanet.mp3',
        },
        when: '1969',
        title: 'The first message between networked computers',
        place: 'Los Angeles, United States',
        lon: -118.44,
        lat: 34.07,
        text: [
          'The American defence research agency pays for an experiment: linking computers at four universities so that they can share work, with messages cut into packets that each find their own way. On an October night a student in Los Angeles begins to type the word “login” to a machine near San Francisco. It crashes after two letters.',
          'The network grows to a few hundred sites, and its rules for passing packets between networks become the internet. By 2020 more than half of humanity is connected to it.',
        ],
      },
      {
        id: 'dhaka-1971',
        hero: {
          file: 'dhaka-1971.webp',
          alt: 'Sheikh Mujibur Rahman speaks with a raised hand before a vast crowd.',
          credit:
            'Sheikh Mujibur Rahman’s speech at the Ramna racecourse, 7 March 1971. Public domain.',
        },
        quote: {
          text: 'The struggle this time is the struggle for our emancipation. The struggle this time is the struggle for independence.',
          by: 'Sheikh Mujibur Rahman, 7 March 1971',
          voice: 'dhaka-1971.mp3',
        },
        when: '1971',
        title: 'Bangladesh is born',
        place: 'Dhaka, Bangladesh',
        lon: 90.4,
        lat: 23.73,
        text: [
          'East Pakistan has more than half of Pakistan’s people, speaks Bengali, and is governed from the west. When its party wins the national election of 1970, the generals refuse to hand over power. Sheikh Mujibur Rahman addresses a million people on the Dhaka racecourse. On 25 March the army attacks the city.',
          'In nine months hundreds of thousands are killed and ten million flee to India. India intervenes in December, and the army surrenders in Dhaka. The new country is one of the poorest and most crowded on Earth, and makes long strides since.',
        ],
      },
      {
        id: 'nixon',
        also: ['United States of America'],
        hero: {
          file: 'nixon.webp',
          alt: 'A photograph of Mao Zedong and Richard Nixon shaking hands and smiling.',
          credit:
            'Mao Zedong and Richard Nixon, Beijing, 21 February 1972. White House photograph. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'This was the week that changed the world.',
          by: 'Richard Nixon, toast at Shanghai',
          voice: 'nixon.mp3',
        },
        when: '1972',
        title: 'Nixon in China',
        place: 'Shanghai, China',
        lon: 121.49,
        lat: 31.24,
        text: [
          'China and the Soviet Union have come to blows on their border, and both China and the United States see a use for each other. After a table-tennis team and a secret envoy have prepared the way, an American president who made his name as an anti-communist flies to Beijing and shakes hands with Mao.',
          'The communiqué signed in Shanghai sets aside what the two cannot agree on, Taiwan above all. Full relations follow in 1979, and with them the trade that will remake both economies.',
        ],
      },
      {
        id: 'tu-youyou',
        hero: {
          file: 'tu-youyou.webp',
          alt: 'A botanical drawing of a feathery green plant with its root, and small details of its flowers.',
          credit:
            'Sweet wormwood, Artemisia annua. Botanical illustration. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Take a handful of sweet wormwood, soak it in two measures of water, wring out the juice, and drink it all.',
          by: 'Ge Hong, Handbook of Prescriptions for Emergencies',
          voice: 'tu-youyou.mp3',
        },
        when: '1972',
        title: 'A malaria cure from an old book',
        place: 'Beijing, China',
        lon: 116.43,
        lat: 39.94,
        text: [
          'A secret military project is searching for a drug against malaria, which has grown resistant to quinine. The chemist Tu Youyou, working through two thousand traditional remedies, notices that a fourth-century recipe says to soak the herb cold. Boiling has been destroying it. Her cold extract cures every mouse, and she tests it next on herself.',
          'Artemisinin has since saved millions of lives, most of them children in Africa. In 2015 Tu, who has no doctorate and never studied abroad, is the first Chinese woman to win a Nobel prize.',
        ],
      },
      {
        id: 'hybrid-rice',
        hero: {
          file: 'hybrid-rice.webp',
          alt: 'A hand-coloured photograph of a farmer in a straw hat ploughing a flooded rice field behind a water buffalo.',
          credit:
            'Ploughing a rice field in China, between the wars. Hand-coloured lantern slide. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'I dreamt that the rice grew as tall as sorghum, with ears as long as brooms and grains as big as peanuts, and my friends and I sat in its shade.',
          by: 'Yuan Longping',
          voice: 'hybrid-rice.mp3',
        },
        when: '1973',
        title: 'Yuan Longping’s hybrid rice',
        place: 'Anjiang, Hunan, China',
        lon: 109.95,
        lat: 27.3,
        text: [
          'Yuan Longping, a teacher at a farm school in the Hunan hills, saw people dead of hunger by the roadside in 1960. Rice fertilises itself, and textbooks say it cannot be usefully crossed. He spends nine years looking for a plant with sterile pollen, and a student finds one growing wild on Hainan island.',
          'The hybrids yield a fifth more grain. Within fifteen years they cover half of China’s rice land, and they are now grown from India to Madagascar.',
        ],
      },
      {
        id: 'santiago-1973',
        hero: {
          file: 'santiago-1973.webp',
          alt: 'Supporters of Allende march with banners and placards in a Santiago street.',
          credit:
            'An Allende rally in 1964, six years before his election. Photo: James N. Wallace, public domain.',
        },
        quote: {
          text: 'Much sooner than later, the great avenues will open again, through which free men will pass to build a better society.',
          by: 'Salvador Allende, last broadcast, 11 September 1973',
          voice: 'santiago-1973.mp3',
        },
        when: '1973',
        title: 'A coup in Chile',
        place: 'La Moneda, Santiago, Chile',
        lon: -70.654,
        lat: -33.443,
        text: [
          'Salvador Allende, a doctor, is the first Marxist anywhere to be elected president in a free vote. He nationalises the copper mines and breaks up the great estates; the economy seizes up, and Washington works to bring him down. On 11 September the armed forces bomb the presidential palace. Allende speaks once more by radio, and dies there.',
          'General Pinochet rules for seventeen years; thousands are killed or disappear. Across Latin America in these decades, soldiers govern. Chile votes him out in 1988.',
        ],
      },
      {
        id: 'saigon-1975',
        hero: {
          file: 'saigon-1975.webp',
          alt: 'Vietnamese evacuees hurry to a Marine helicopter waiting in a car park.',
          credit:
            'The evacuation of Saigon, 29 April 1975. US Department of Defense, public domain.',
        },
        quote: {
          text: 'You cannot give up what you do not have.',
          by: 'Colonel Bui Tin, to the president who offered to hand over power',
          voice: 'saigon-1975.mp3',
        },
        when: '1975',
        title: 'The fall of Saigon',
        place: 'Saigon (Ho Chi Minh City), Vietnam',
        lon: 106.695,
        lat: 10.777,
        text: [
          'The United States has fought for a decade to keep South Vietnam from the communist north, with half a million troops and more bombs than were dropped in the Second World War. Protest at home forces it out in 1973. Two years later the north’s tanks break through the gates of the presidential palace, as helicopters lift the last Americans from a roof.',
          'Some three million Vietnamese and fifty-eight thousand Americans are dead. In neighbouring Cambodia the Khmer Rouge empty the cities that same month and kill a quarter of their people.',
        ],
      },
      {
        id: 'xiaogang',
        hero: {
          file: 'xiaogang.webp',
          alt: 'Flat farmland in autumn colours stretching to a line of trees under a pale sky.',
          credit:
            'Fields in Anhui. Photo: Yinan Chen. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'If this fails, we cadres are willing to go to prison or lose our heads, and the other members will raise our children until they are eighteen.',
          by: 'Contract of the Xiaogang farmers',
          voice: 'xiaogang.mp3',
        },
        when: '1978',
        title: 'Eighteen thumbprints at Xiaogang',
        place: 'Xiaogang, Anhui, China',
        lon: 117.75,
        lat: 32.82,
        text: [
          'In a village so poor that its people go begging each winter, eighteen farmers meet at night and put their thumbprints to a secret paper. They will divide the commune’s land among their households, hand over the state’s quota, and keep whatever else they grow.',
          'Next year’s harvest is several times anything the village has known. In Beijing that same December, Deng Xiaoping wins the party to ‘reform and opening’; instead of punishing Xiaogang, the government copies it. By 1984 the communes are gone.',
        ],
      },
      {
        id: 'tehran-1979',
        hero: {
          file: 'tehran-1979.webp',
          alt: 'Men in the cabin of an airliner, among them Khomeini’s son and his aide, on the flight home.',
          credit:
            'Ahmad Khomeini and Sadegh Ghotbzadeh on the flight from Paris to Tehran, 1 February 1979. Public domain.',
        },
        quote: {
          text: 'I shall appoint my own government. I shall slap this government in the mouth. I appoint the government by the support of this nation.',
          by: 'Ayatollah Khomeini, on the day of his return',
          voice: 'tehran-1979.mp3',
        },
        when: '1979',
        title: 'The Iranian Revolution',
        place: 'Tehran, Iran',
        lon: 51.338,
        lat: 35.7,
        text: [
          'A year of strikes and ever larger marches, by clerics, students, bazaar merchants and oil workers together, drives the shah out of Iran. Two weeks later Ayatollah Ruhollah Khomeini, seventy-six, flies home from fifteen years of exile to a welcome by millions.',
          'A referendum makes Iran an Islamic republic in which a senior cleric has the last word. Students seize the American embassy and its staff; Iraq invades. The revolution shows that religion can still overturn a modern state.',
        ],
      },
      {
        id: 'shenzhen',
        hero: {
          file: 'shenzhen.webp',
          alt: 'A night view of a line of lit skyscrapers reflected in the dark water of a bay.',
          credit:
            'The skyline of Shenzhen at night. Photo: Renchaii, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Time is money, efficiency is life.',
          by: 'Signboard at Shekou, Shenzhen',
          voice: 'shenzhen.mp3',
        },
        when: '1980',
        title: 'Shenzhen, a city from nothing',
        place: 'Shenzhen, Guangdong, China',
        lon: 114.06,
        lat: 22.54,
        text: [
          'A strip of fishing villages and paddy on the border with Hong Kong, home to some thirty thousand people, is declared a special economic zone. Foreign firms may build factories there, hire and dismiss as they choose, and keep their profits. The slogan on the signboard shocks the country.',
          'Young people from inland villages come in their millions for the wages. Forty years on, Shenzhen has more than seventeen million inhabitants and makes much of the world’s electronics; and by the World Bank’s count some eight hundred million Chinese have left extreme poverty.',
        ],
      },
      {
        id: 'gwangju',
        quote: {
          text: 'Citizens, the martial law troops are entering the city. We will fight to the end. Please do not forget us.',
          by: 'Loudspeaker broadcast through the streets, before dawn on 27 May',
          voice: 'gwangju.mp3',
        },
        when: '1980',
        title: 'The Gwangju uprising',
        place: 'Gwangju, South Korea',
        lon: 126.85,
        lat: 35.16,
        text: [
          'A general seizes power in South Korea and closes the universities. When paratroopers beat students in the south-western city of Gwangju, the townspeople rise, arm themselves from police stations and hold the city for five days. The army retakes it with tanks; hundreds are killed.',
          'The memory undoes the dictatorship. In June 1987 millions march, and the generals concede free elections. Two of them are later convicted for Gwangju. South Korea, a poor country in 1960, becomes one of the richest and freest in Asia.',
        ],
      },
      {
        id: 'gdansk-1980',
        hero: {
          file: 'gdansk-1980.webp',
          alt: 'Lech Wałęsa signs autographs in a crowd of shipyard workers.',
          credit:
            'Lech Wałęsa at the Gdańsk shipyard, 31 August 1980. Anefo, CC0.',
        },
        quote: {
          text: 'Acceptance of free trade unions, independent of the Communist Party and of employers.',
          by: 'The first of the strikers’ twenty-one demands',
          voice: 'gdansk-1980.mp3',
        },
        when: '1980',
        title: 'Solidarity',
        place: 'Lenin Shipyard, Gdańsk, Poland',
        lon: 18.65,
        lat: 54.365,
        text: [
          'When the Polish government raises meat prices and a crane driver is sacked for activism, seventeen thousand shipyard workers lock themselves in the yard. An electrician, Lech Wałęsa, climbs the wall to join them. Their first demand is a trade union the Party does not control. After two weeks the government signs.',
          'Ten million Poles join Solidarity. It is banned under martial law in 1981 and survives underground. In June 1989 it wins every seat it is allowed to contest, and within months communist rule has collapsed across eastern Europe.',
        ],
      },
      {
        id: 'chernobyl',
        hero: {
          file: 'chernobyl.webp',
          alt: 'The rusting Ferris wheel of the abandoned funfair at Pripyat, among trees.',
          credit:
            'The funfair at Pripyat, never opened, in 2016. Photo: Wendelin Jacober, CC0.',
        },
        quote: {
          text: 'The nuclear meltdown at Chernobyl was perhaps the real cause of the collapse of the Soviet Union.',
          by: 'Mikhail Gorbachev, twenty years later',
          voice: 'chernobyl.mp3',
        },
        when: '1986',
        title: 'Chernobyl',
        place: 'Chernobyl, Ukraine',
        lon: 30.1,
        lat: 51.39,
        text: [
          'During a badly run safety test at night, reactor four of a Soviet nuclear power station surges out of control and explodes, blowing off its two-thousand-tonne lid. The graphite core burns in the open for ten days. Radioactive dust falls across Europe; the alarm is first raised in Sweden.',
          'A town of fifty thousand is emptied the next afternoon, for ever. Some six hundred thousand soldiers and workers are sent to clean up. The secrecy and the incompetence shown do much to destroy Soviet citizens’ faith in their state.',
        ],
      },
      {
        id: 'cern',
        hero: {
          file: 'cern.webp',
          alt: 'A typed document pinned to a CERN notice board: Tim Berners-Lee’s proposal for the web.',
          credit:
            'A copy of the 1989 proposal on a notice board at CERN. Photo: Mramoeba, CC0.',
        },
        quote: {
          text: 'Vague, but exciting.',
          by: 'Mike Sendall, Tim Berners-Lee’s supervisor, written on the proposal',
          voice: 'cern.mp3',
        },
        when: '1989',
        title: 'The World Wide Web is proposed',
        place: 'CERN, Geneva, Switzerland',
        lon: 6.05,
        lat: 46.23,
        text: [
          'Tim Berners-Lee, a scientist at the CERN physics laboratory, proposes a way to link documents across computers. CERN later releases the technology free for anyone to use.',
          'Within one generation, most of humanity is online.',
        ],
      },
      {
        id: 'berlin-wall',
        hero: {
          file: 'berlin-wall.webp',
          alt: 'A crowd with umbrellas gathers before the columns of the Brandenburg Gate.',
          credit:
            'The Brandenburg Gate is opened, December 1989. Photo: F. Lee Corkran, US Air Force, public domain.',
        },
        quote: {
          text: 'As far as I know, it takes effect immediately, without delay.',
          by: 'Günter Schabowski, East German spokesman, 9 November 1989',
          voice: 'berlin-wall.mp3',
        },
        also: ['Russia', 'Poland'],
        when: '1989',
        title: 'The Berlin Wall opens',
        place: 'Berlin, Germany',
        lon: 13.4,
        lat: 52.52,
        text: [
          'On the night of 9 November, East Germans cross freely into the West through a border that had divided the city for twenty-eight years.',
          'Communist governments fall across Eastern Europe, and the Soviet Union itself dissolves in 1991, ending the Cold War.',
        ],
      },
      {
        id: 'tiananmen-1989',
        hero: {
          file: 'tiananmen-1989.webp',
          alt: 'A tall statue of a woman holding a torch aloft in both hands, lit at night, with a crowd around its base.',
          credit:
            'A replica of the students’ Goddess of Democracy at the Hong Kong vigil of 4 June 2010. Photo: MarsmanRom and Isa Ng. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'In these bright days of May, we are going on hunger strike. In this finest moment of our youth, we must leave everything good in life behind us.',
          by: 'Hunger strike declaration of the Beijing students, 13 May 1989',
          voice: 'tiananmen-1989.mp3',
        },
        when: '1989',
        title: 'Tiananmen Square',
        place: 'Tiananmen Square, Beijing, China',
        lon: 116.3915,
        lat: 39.9055,
        text: [
          'Students mourning a reforming party leader occupy the square in the middle of Beijing and ask for a free press, talks with the government, and an end to corruption. For seven weeks workers and townspeople join them, at times a million strong, and they raise a plaster statue of a goddess of democracy.',
          'On the night of 3 June the army clears its way to the square with tanks and rifle fire. Hundreds of people are killed, perhaps many more; no full count has ever been published. The party keeps its hold on power, and public discussion of the events is not allowed in China.',
        ],
      },
      {
        id: 'moscow-1991',
        hero: {
          file: 'moscow-1991.webp',
          alt: 'Reagan and Gorbachev sign a treaty at a table in the White House.',
          credit:
            'Reagan and Gorbachev sign the INF treaty, 8 December 1987. White House photograph, public domain.',
        },
        quote: {
          text: 'We are now living in a new world. An end has been put to the Cold War and to the arms race.',
          by: 'Mikhail Gorbachev, resigning, 25 December 1991',
          voice: 'moscow-1991.mp3',
        },
        when: '1991',
        title: 'The Soviet Union ends',
        place: 'Moscow, Russia',
        lon: 37.573,
        lat: 55.755,
        text: [
          'Mikhail Gorbachev has tried to save the Soviet system by opening it: freer speech, contested elections, no more tanks to hold eastern Europe. The economy worsens and the republics demand independence. In August hardliners arrest him; crowds, with Boris Yeltsin on a tank outside the Russian parliament, face the coup down in three days.',
          'By December the union’s fifteen republics have all left it. On the twenty-fifth Gorbachev resigns, and the red flag over the Kremlin is lowered. The Cold War, which could have ended the world, ends with almost no bloodshed.',
        ],
      },
      {
        id: 'south-africa',
        hero: {
          file: 'south-africa.webp',
          alt: 'Nelson Mandela, smiling and grey-haired, walks among a group of people in a city street.',
          credit:
            'Nelson Mandela in 2000. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Never, never and never again shall it be that this beautiful land will again experience the oppression of one by another.',
          by: 'Nelson Mandela, inauguration, 10 May 1994',
          voice: 'south-africa.mp3',
        },
        when: '1994',
        title: 'South Africa votes',
        place: 'Pretoria, South Africa',
        lon: 28.19,
        lat: -25.75,
        text: [
          'In the country’s first election open to all races, voters queue for hours. Nelson Mandela, imprisoned for twenty-seven years for opposing apartheid, becomes president.',
          'The system of legal racial segregation ends through negotiation, where many had expected civil war.',
        ],
      },
      {
        id: 'kigali',
        hero: {
          file: 'kigali.webp',
          alt: 'A gateway arch reading “Nyamata Genocide Memorial” before a church among trees.',
          credit:
            'The genocide memorial at Nyamata, in a church where thousands were killed. Photo: IGANZE, CC0.',
        },
        quote: {
          text: 'We wish to inform you that tomorrow we will be killed with our families.',
          by: 'Seven Tutsi pastors, in a letter asking their church president for help',
          voice: 'kigali.mp3',
        },
        when: '1994',
        title: 'Genocide in Rwanda',
        place: 'Kigali, Rwanda',
        lon: 30.06,
        lat: -1.95,
        text: [
          'Belgian rule hardened the difference between Rwanda’s Hutu majority and Tutsi minority, and politicians have built power on it. When the president’s aircraft is shot down in April, soldiers and militias with prepared lists begin to kill. Radio urges neighbours on. In a hundred days some eight hundred thousand Tutsi, and Hutu who will not join in, are murdered, mostly with machetes.',
          'United Nations troops in the country are ordered not to intervene. The killing stops when a Tutsi-led rebel army takes the capital.',
        ],
      },
      {
        id: 'hong-kong-1997',
        also: ['China', 'United Kingdom'],
        hero: {
          file: 'hong-kong-1997.webp',
          alt: 'The towers of Hong Kong island at night, lit in every colour and reflected in the harbour.',
          credit:
            'Victoria Harbour, Hong Kong. Photo: Wilfredor, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'Now, Hong Kong people are to run Hong Kong. That is the promise. And that is the unshakeable destiny.',
          by: 'Chris Patten, last British governor, 30 June 1997',
          voice: 'hong-kong-1997.mp3',
        },
        when: '1997',
        title: 'Hong Kong returns to China',
        place: 'Hong Kong',
        lon: 114.17,
        lat: 22.283,
        text: [
          'At midnight on 30 June, in heavy rain, the British flag comes down after 156 years and the Chinese flag goes up. Under the formula ‘one country, two systems’, the city of six and a half million is to keep its own laws, courts, currency and freedoms for fifty years.',
          'Macau follows in 1999. In the years after, how far the promise of self-rule reaches becomes the great quarrel of Hong Kong’s politics, fought out in the streets in 2014 and 2019.',
        ],
      },
      {
        id: 'september-11',
        hero: {
          file: 'september-11.webp',
          alt: 'Manhattan seen from orbit, a plume of grey smoke streaming from its southern tip.',
          credit:
            'The smoke plume over Manhattan, photographed from the International Space Station, 11 September 2001. NASA, public domain.',
        },
        quote: {
          text: 'The number of casualties will be more than any of us can bear, ultimately.',
          by: 'Rudolph Giuliani, mayor of New York, that afternoon',
          voice: 'september-11.mp3',
        },
        when: '2001',
        title: 'The attacks of 11 September',
        place: 'Lower Manhattan, New York, United States',
        lon: -74.013,
        lat: 40.711,
        text: [
          'Nineteen men of the al-Qaeda network seize four airliners. Two are flown into the twin towers of the World Trade Center, which burn and fall within two hours; one strikes the Pentagon; one comes down in a field when its passengers fight back. Nearly three thousand people die, seen live on television across the world.',
          'The United States invades Afghanistan, where the plot was directed, and in 2003 Iraq, which had no part in it. Two decades of war, surveillance and suspicion follow.',
        ],
      },
      {
        id: 'shenzhou',
        hero: {
          file: 'shenzhou.webp',
          alt: 'A scorched bell-shaped space capsule on a stand, its red and white parachute hung above it.',
          credit:
            'The return capsule of Shenzhou 13, a later craft of the same design, National Museum of China. Photo: Shujianyang, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'For the peace and progress of all mankind, the Chinese have come to space.',
          by: 'Yang Liwei, written aboard Shenzhou 5',
          voice: 'shenzhou.mp3',
        },
        when: '2003',
        title: 'Yang Liwei orbits the Earth',
        place: 'Jiuquan launch centre, China',
        lon: 100.29,
        lat: 40.96,
        text: [
          'A fighter pilot from the north-east rides a Long March rocket up from the Gobi and circles the Earth fourteen times in twenty-one hours. China becomes the third country, after the Soviet Union and the United States, to send a person into orbit with its own craft.',
          'Asked whether he could see the Great Wall, he says no. Since then China has built a space station, landed a rover on the far side of the Moon, and brought back lunar rock.',
        ],
      },
      {
        id: 'three-gorges',
        hero: {
          file: 'three-gorges.webp',
          alt: 'A photograph from orbit of a dark river winding through folded brown mountains, crossed by the pale line of a dam.',
          credit:
            'The Three Gorges Dam photographed from the International Space Station. NASA. Public domain, via Wikimedia Commons.',
        },
        quote: {
          text: 'Walls of stone will stand upstream to the west, to hold back Wushan’s clouds and rain, till a smooth lake rises in the narrow gorges.',
          by: 'Mao Zedong, ‘Swimming’',
          voice: 'three-gorges.mp3',
        },
        when: '2006',
        title: 'The Three Gorges Dam',
        place: 'Sandouping, Hubei, China',
        lon: 111.0,
        lat: 30.82,
        text: [
          'Sun Yat-sen proposed it in 1919 and Mao wrote a poem about it in 1956. Now a concrete wall 2.3 kilometres long and 181 metres high closes the Yangtze below the gorges that Li Bai and Du Fu sailed through. Its generators make it the largest power station on Earth.',
          'The lake behind it is six hundred kilometres long. It drowns thirteen cities and well over a thousand villages, and 1.3 million people are moved to make way. It stands for what China can now build, and for what building costs.',
        ],
      },
      {
        id: 'canberra-2008',
        hero: {
          file: 'canberra-2008.webp',
          alt: 'An Aboriginal elder carries smoking leaves through a crowd of schoolchildren and press.',
          credit:
            'A smoking ceremony on the day of the apology, Redfern, 13 February 2008. Photo: Borofkin, public domain.',
        },
        quote: {
          text: 'For the pain, suffering and hurt of these stolen generations, their descendants and for their families left behind, we say sorry.',
          by: 'Kevin Rudd, prime minister, 13 February 2008',
          voice: 'canberra-2008.mp3',
        },
        when: '2008',
        title: 'Australia says sorry',
        place: 'Parliament House, Canberra, Australia',
        lon: 149.125,
        lat: -35.308,
        text: [
          'For most of the twentieth century Australian governments took Aboriginal children, especially those of mixed descent, from their families to be raised in institutions and white homes. An inquiry in 1997 hears from hundreds of them. In 1992 the High Court has already overturned the doctrine that the land belonged to no one before 1788.',
          'On the first sitting day of a new parliament, with members of the stolen generations in the gallery and crowds watching on screens across the country, the prime minister moves a formal apology.',
        ],
      },
      {
        id: 'tahrir',
        hero: {
          file: 'tahrir.webp',
          alt: 'A woman in a headscarf and white coat tends a young man lying on a carpet at a street clinic.',
          credit:
            'A field clinic during later protests in Cairo, November 2011. Photo: Y. Weeks, VOA, public domain.',
        },
        quote: {
          text: 'The people want the fall of the regime.',
          by: 'Chant of the crowds in Tahrir Square',
          voice: 'tahrir.mp3',
        },
        when: '2011',
        title: 'Eighteen days in Tahrir Square',
        place: 'Tahrir Square, Cairo, Egypt',
        lon: 31.2357,
        lat: 30.0444,
        text: [
          'Weeks after a street trader’s suicide brings down the ruler of Tunisia, crowds summoned partly through social media fill the central square of Cairo and refuse to leave. After eighteen days the army withdraws its support from Hosni Mubarak, president for thirty years.',
          'Risings follow in Libya, Syria, Yemen and Bahrain. Egypt elects a president from the Muslim Brotherhood, and in 2013 the army removes him. Most of the Arab spring ends in war or in a return of the generals.',
        ],
      },
      {
        id: 'fukushima',
        hero: {
          file: 'fukushima.webp',
          alt: 'An aerial view of a coastal town reduced to rubble, a few buildings left standing by the harbour.',
          credit:
            'Ōtsuchi after the tsunami, 15 March 2011. US Navy photo, public domain.',
        },
        quote: {
          text: 'In the sixty-five years after the end of World War II, this is the toughest and the most difficult crisis for Japan.',
          by: 'Naoto Kan, prime minister, 13 March 2011',
          voice: 'fukushima.mp3',
        },
        when: '2011',
        title: 'Earthquake, wave and meltdown',
        place: 'Fukushima, Japan',
        lon: 141.03,
        lat: 37.42,
        text: [
          'The strongest earthquake recorded in Japan shifts the seabed off the north-east coast. Within the hour a wave up to forty metres high overruns sea walls along five hundred kilometres of shore. Some eighteen thousand people die.',
          'At the Fukushima Daiichi power station the water drowns the emergency generators. Three reactors melt down, and more than a hundred thousand people are moved from the surrounding towns. Germany decides to close all its nuclear plants; the wider argument over how to power the world without warming it grows sharper.',
        ],
      },
      {
        id: 'wuhan-2020',
        hero: {
          file: 'wuhan-2020.webp',
          alt: 'A wide view over the pale apartment blocks and towers of Wuhan in haze, seen from a wooded hill.',
          credit:
            'Wuhan seen from the Yellow Crane Tower. Photo: Gary Lee Todd, CC0, via Wikimedia Commons.',
        },
        quote: {
          text: 'A healthy society should not have only one voice.',
          by: 'Li Wenliang, doctor at Wuhan Central Hospital',
          voice: 'wuhan-2020.mp3',
        },
        when: '2020',
        title: 'A new virus at Wuhan',
        place: 'Wuhan, Hubei, China',
        lon: 114.27,
        lat: 30.59,
        text: [
          'In December 2019 doctors in Wuhan see patients with a pneumonia that fits no known cause. One of them, an eye doctor, warns old classmates in a private chat and is reprimanded by the police for spreading rumours. He catches the disease from a patient and dies of it in February, aged thirty-three.',
          'On 23 January the city of eleven million is sealed, the largest quarantine ever attempted. By then the virus has travelled. Covid-19 goes on to kill millions of people in every country on Earth, and to shut for a time the borders that this atlas has watched opening.',
        ],
      },
      {
        id: 'chandrayaan',
        hero: {
          file: 'chandrayaan.webp',
          alt: 'Grey cratered lunar ground seen from above, the lander a tiny bright dot.',
          credit:
            'The Chandrayaan-3 landing site, photographed by NASA’s Lunar Reconnaissance Orbiter, August 2023. Public domain.',
        },
        quote: {
          text: 'We have achieved soft landing on the Moon. India is on the Moon.',
          by: 'S. Somanath, chairman of the Indian space agency',
          voice: 'chandrayaan.mp3',
        },
        when: '2023',
        title: 'India lands near the Moon’s south pole',
        place: 'Sriharikota, Andhra Pradesh, India',
        lon: 80.23,
        lat: 13.72,
        text: [
          'A rocket from the island of Sriharikota sends a lander named Vikram towards the Moon. Six weeks later it settles on the surface at seventy degrees south, closer to the lunar south pole than any craft before, and lets out a small rover.',
          'The whole mission costs less than many feature films. India, which launched its first satellite from this coast in 1980, is the fourth country to land softly on the Moon, and the most populous country on Earth.',
        ],
      },
    ],
  },
];
