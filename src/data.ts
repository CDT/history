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
    ],
  },
];
