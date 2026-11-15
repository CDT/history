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
        id: 'uruk',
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
        id: 'caral',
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
        id: 'persepolis',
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
        id: 'augustus',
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
        id: 'aksum',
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
        id: 'hagia-sophia',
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
        id: 'charlemagne',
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
        id: 'genghis',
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
        id: 'mansa-musa',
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
        id: 'gutenberg',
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
        id: 'tenochtitlan',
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
        id: 'panipat',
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
        id: 'cajamarca',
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
        id: 'edo',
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
        id: 'principia',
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
        id: 'paris',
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
        id: 'haiti',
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
        id: 'ayacucho',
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
        id: 'meiji',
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
        id: 'berlin-conference',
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
        id: 'petrograd',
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
        id: 'westerplatte',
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
        id: 'hiroshima',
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
        id: 'india-1947',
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
        id: 'ghana',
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
        id: 'apollo',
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
        id: 'cern',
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
        id: 'south-africa',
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
    ],
  },
];
