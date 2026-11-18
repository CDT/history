"""
Render the spoken quotes for event cards into public/narration/<event id>.mp3.

Uses Kokoro (open-source, Apache 2.0, runs locally) and ffmpeg:

    pip install kokoro-onnx soundfile
    # model files kokoro-v1.0.onnx and voices-v1.0.bin from
    # https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    python scripts/narrate.py <folder holding the model files>          # only the missing files
    python scripts/narrate.py <folder holding the model files> --all    # render everything again
    python scripts/narrate.py <folder> --voice bm_lewis --out <folder>  # try another voice elsewhere

The text here is what is *spoken*: the quote, a pause, then who said it. It may be
spelled differently from the quote shown on the card (src/data.ts) where that helps
the voice pronounce a name.
"""
import pathlib
import subprocess
import sys
import tempfile

import soundfile
from kokoro_onnx import Kokoro

VOICE = 'bm_george'  # British, mature, unhurried
PACE = 0.84  # below 1 is slower
# a little fuller in the chest, a touch of room, even loudness
WARMTH = (
    'highpass=f=60,bass=g=3:f=130,equalizer=f=3200:t=q:w=1.2:g=-1.5,'
    'aecho=0.85:0.45:45|95:0.10|0.06,'
    'loudnorm=I=-17:TP=-1.5:LRA=11'
)

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'narration'

LINES = {
    'anyang': (
        "Crack-making on the day jia-shen, the diviner Chweh asked: "
        "Lady Hao's childbearing, will it be good?",
        'An oracle bone, from the reign of King Wu Ding.',
    ),
    'qin': (
        'Weights and measures were made uniform. Carts ran on axles of one width. '
        'Writing was set down in one script.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'changan': (
        'A hundred, a thousand houses, laid out like a chessboard. '
        'Twelve avenues, straight as the rows of a vegetable plot.',
        'Bai Juyi.',
    ),
    'bi-sheng': (
        'To print only two or three copies, this method is neither simple nor easy. '
        'But to print hundreds or thousands, it is marvellously fast.',
        'Shen Kuo. Dream Pool Essays.',
    ),
    'zheng-he': (
        'We have traversed more than one hundred thousand lee of immense water spaces, '
        'and have beheld in the ocean huge waves, like mountains, rising sky-high.',
        'Zheng He. Inscription at Changle.',
    ),
    'opium-war': (
        'Suppose there were people from another country who carried opium for sale to England, '
        'and seduced your people into buying and smoking it. '
        'Certainly your honourable ruler would deeply hate it.',
        'Lin Zexu. Letter to Queen Victoria.',
    ),
    'beijing-1949': (
        'Ours will no longer be a nation subject to insult and humiliation. We have stood up.',
        'Mao Zedong.',
    ),
    'liangzhu': (
        'With a blue-green disc he pays homage to Heaven. With a yellow tube he pays homage to Earth.',
        'The Rites of Joe.',
    ),
    'taosi': (
        'He commanded Shee and Huh, in reverent accord with august Heaven, to reckon and delineate the sun, moon and stars, and respectfully to give the seasons to the people.',
        'The Book of Documents. Canon of Yao.',
    ),
    'erlitou': (
        'Yoo lived away from home for thirteen years, passing the gate of his own house without daring to enter.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'sanxingdui': (
        'There was a lord of Shoo named Tsan-tsong, whose eyes stood out from his face. He was the first to call himself king.',
        'Chang Chew. Chronicles of Hwa-yang.',
    ),
    'muye': (
        'The field of Moo-yeh stretched wide. The sandalwood chariots gleamed. The teams of four bays pressed on.',
        'The Book of Songs.',
    ),
    'confucius': (
        'To learn, and at due times to practise what one has learned, is that not a pleasure? To have friends come from afar, is that not a joy?',
        'Confucius. The Analects.',
    ),
    'sunzi': (
        'To win a hundred victories in a hundred battles is not the height of skill. To subdue the enemy without fighting is the height of skill.',
        'Soon-dzuh. The Art of War.',
    ),
    'zeng-hou-yi': (
        'In the king’s fifty-sixth year, returning from Shee-yang, King Shyong Jang of Choo made this temple vessel for Marquis Yee of Zung. May he use it in offerings for ever.',
        'Inscription on a bell from the tomb.',
    ),
    'shang-yang': (
        'There is more than one way to govern the world, and no need to imitate antiquity in order to benefit the state.',
        'The Book of Lord Shang.',
    ),
    'mencius': (
        'The people are the most important. The altars of soil and grain come next. The ruler is the least.',
        'Mencius.',
    ),
    'daodejing': (
        'The Way that can be spoken of is not the constant Way. The name that can be named is not the constant name.',
        'The Dow Duh Jing.',
    ),
    'zhuangzi': (
        'Once Jwahng Joe dreamt he was a butterfly, flitting about, happy with himself. He did not know whether he was Joe, who had dreamt of being a butterfly, or a butterfly, dreaming it was Joe.',
        'Jwahng-dzuh.',
    ),
    'qu-yuan': (
        'The road ahead is long, and far. I shall search high and low.',
        'Chew Yuen. Encountering Sorrow.',
    ),
    'dujiangyan': (
        'Flood and drought follow the will of the people. They know no famine, and the years no dearth; and the world calls it the Storehouse of Heaven.',
        'Chang Chew. Chronicles of Hwa-yang.',
    ),
    'great-wall': (
        'He built a Great Wall, following the lie of the land and using its narrow passes, from Lin-tao to Lyao-dong, more than ten thousand lee.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'terracotta-army': (
        'Quicksilver was used to fashion the hundred rivers, the Yangtze and the Yellow River, and the great sea. Above were set the heavens; below, the lie of the land.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'chen-sheng': (
        'Are kings and nobles, generals and ministers, born to their rank?',
        'Chen Shung. As told by Sima Qian.',
    ),
    'han-founding': (
        'A great wind rises; the clouds fly up. My might rules all within the seas, and I come home to my village. Where shall I find brave men, to guard the four corners?',
        'Lyoh Bahng. Song of the Great Wind.',
    ),
    'zhang-qian': (
        'The land of Dah-yuen has many fine horses. The horses sweat blood, and their forebears were foaled by the horses of Heaven.',
        'Sima Qian. Records of the Grand Historian.',
    ),
    'sima-qian': (
        'A man has only one death. That death may be weightier than Mount Tie, or lighter than a goose feather. It depends on what he dies for.',
        'Sima Qian. Letter to Ren An.',
    ),
    'cai-lun': (
        'He conceived the idea of using tree bark, hemp ends, rags and fishing nets to make paper. From then on it was used everywhere, and all the world called it Marquis Tsai’s paper.',
        'Fan Yeh. Book of the Later Han.',
    ),
    'zhang-heng': (
        'When the earth shook, the mechanism of one dragon was set off, and it let fall the ball from its mouth. The toad below caught it.',
        'Fan Yeh. Book of the Later Han.',
    ),
    'yellow-turbans': (
        'The Azure Heaven is dead. The Yellow Heaven shall rise. In the year jia-dzuh, great fortune under heaven.',
        'Slogan of the Yellow Turbans.',
    ),
    'red-cliffs': (
        'The enemy are many, and we are few. We cannot hold out for long. But I see that Tsao’s ships are joined stem to stern. They can be burned, and put to flight.',
        'Hwahng Guy. From the Records of the Three Kingdoms.',
    ),
    'wang-xizhi': (
        'Those who come after will look on us as we now look on those who went before. How sad.',
        'Wahng Shee-jer. Preface to the Orchid Pavilion poems.',
    ),
    'tao-yuanming': (
        'I pluck chrysanthemums beneath the eastern hedge, and far off, I see the southern hills.',
        'Tao Yuen-ming. Drinking Wine.',
    ),
    'yungang': (
        'They chiselled the rock and opened the mountain, building against the cliff. Figures true to life, vast and majestic, such as the world has seldom seen.',
        'Lee Dow-yuen. Commentary on the Water Classic.',
    ),
    'zhaozhou-bridge': (
        'Its making is so strange, that no one knows how it was done.',
        'Jahng Jya-jen. Inscription for the bridge.',
    ),
    'grand-canal': (
        'All say the Sway fell because of this river. Yet to this day, a thousand lee depend on its flow.',
        'Pee Rih-shyoh. Thinking of the Past on the Bian River.',
    ),
    'xuanzang': (
        'I would rather die going west, than live by turning back east.',
        'Shwen-dzahng. As told by his disciple, Hway-lee.',
    ),
    'wu-zetian': (
        'Look around the land today. Whose house rules the world?',
        'Lwo Bin-wahng. Proclamation against Woo Dzuh-tyen.',
    ),
    'li-bai': (
        'Among the flowers, a jug of wine. I drink alone, no friend at hand. I raise my cup to invite the bright moon. With my shadow, we make three.',
        'Lee Bye. Drinking Alone Beneath the Moon.',
    ),
    'an-lushan': (
        'The nation is shattered. Hills and rivers remain. Spring in the city: grass and trees grow deep.',
        'Doo Foo. Spring View.',
    ),
    'lu-yu': (
        'Tea is a fine tree of the south. It may be one or two feet tall, or as much as several tens of feet.',
        'Loo Yoo. The Classic of Tea.',
    ),
    'lhasa-treaty': (
        'Tibetans shall be happy in the land of Tibet, and Chinese shall be happy in the land of China.',
        'Treaty inscription of the Tang and Tibetan empires.',
    ),
    'gunpowder': (
        'Some have heated together sulphur, realgar and saltpetre with honey. Smoke and flames result, so that their hands and faces have been burnt, and even the whole house burned down.',
        'A Daoist alchemical handbook, of the ninth century.',
    ),
    'diamond-sutra': (
        'Reverently made for universal free distribution, by Wahng Jyeh, on behalf of his two parents, on the fifteenth day of the fourth month of the ninth year of Shyen-tong.',
        'The closing lines of the Diamond Sutra.',
    ),
    'huang-chao': (
        'Its fragrance, rising in ranks to heaven, will fill all Chahng-an. And the whole city will be clad in armour of gold.',
        'Hwahng Chow. On the Chrysanthemum, After Failing the Examination.',
    ),
    'song-founding': (
        'How can I let another man snore, beside my bed?',
        'Jow Kwahng-yin. Emperor Tie-dzoo of Song.',
    ),
    'jiaozi': (
        'All these pieces of paper are issued with as much solemnity and authority, as if they were of pure gold or silver.',
        'Marco Polo. On the paper money he saw in China.',
    ),
    'su-shi': (
        'Only the clear breeze on the river, and the bright moon between the hills, are ours to take without hindrance, and to use without end.',
        'Soo Sher. Ode on the Red Cliff.',
    ),
    'compass': (
        'Magicians rub the point of a needle with lodestone, and then it is able to point south. But it always inclines slightly to the east, and does not point directly south.',
        'Shen Kuo. Dream Pool Essays.',
    ),
    'qingming': (
        'Wherever one looked, there were green pavilions and painted halls, embroidered doors and pearl blinds. Carved carriages vied for a place in the Heavenly Avenue.',
        'Mung Yuen-lao. Dreams of Splendour of the Eastern Capital.',
    ),
    'hangzhou': (
        'Hills beyond green hills, towers beyond towers. When will the song and dance on West Lake cease?',
        'Lin Shung. Lines written on an inn wall.',
    ),
    'zhu-xi': (
        'How does the pond stay so clear? Because living water flows in from its source.',
        'Joo Shee. Thoughts on Reading.',
    ),
    'xanadu': (
        'There is at this place a very fine marble palace, the rooms of which are all gilt, and painted with figures of men, and beasts, and birds.',
        'Marco Polo. The Travels.',
    ),
    'yamen': (
        'Since ancient times, what man has escaped death? Let me leave a loyal heart, to shine in the pages of history.',
        'Wen Tyen-shyahng. Crossing the Ling-ding Sea.',
    ),
    'yuan-drama': (
        'I am a bronze bean, that steaming will not soften, boiling will not cook, hammering will not flatten, and frying will not pop.',
        'Gwahn Han-ching. Refusing to Grow Old.',
    ),
    'quanzhou': (
        'The harbour of Zay-toon is one of the greatest in the world. I am wrong. It is the greatest.',
        'Ibn Battuta. The Travels.',
    ),
    'jingdezhen': (
        'Jahng Wen-jin is pleased to offer an incense burner, and a pair of flower vases, praying for the protection and blessing of the whole family, and the peace of his sons and daughters.',
        'Inscription on the David Vases.',
    ),
    'ming-founding': (
        'Build your walls high. Store up grain. And be slow to call yourself king.',
        'Joo Shung. Advice to Joo Yuen-jahng.',
    ),
    'forbidden-city': (
        'The capital is a square of nine lee, with three gates on each side. The ancestral temple is on the left, the altar of the soil on the right; the court in front, and the market behind.',
        'The Rites of Joe. Record of Trades.',
    ),
    'wang-yangming': (
        'Knowledge is the beginning of action. Action is the completion of knowledge.',
        'Wahng Yahng-ming. Instructions for Practical Living.',
    ),
    'qi-jiguang': (
        'A title is not what I wish for. I wish only that the seas be calm.',
        'Chee Jee-gwahng.',
    ),
    'ricci': (
        'Of all the pagan sects known to Europe, I know of no people who fell into fewer errors, in the early ages of their antiquity, than did the Chinese.',
        'Matteo Ricci. Journals.',
    ),
    'journey-west': (
        'Emperors take it in turns. Next year, it will be my turn.',
        'The Monkey King. In Journey to the West.',
    ),
    'peony-pavilion': (
        'Love comes from no one knows where, and goes ever deeper. The living may die of it. And by it, the dead may live again.',
        'Tahng Shyen-dzoo. Preface to The Peony Pavilion.',
    ),
    'xu-guangqi': (
        'This book has four things it has no need of. No need to doubt. No need to guess. No need to test. No need to change.',
        'Shoo Gwahng-chee. On Euclid’s Elements.',
    ),
    'ming-falls': (
        'Open the gates, and welcome the Dashing King. When the Dashing King comes, no one pays tax.',
        'A rhyme sung by the followers of Lee Dzuh-chung.',
    ),
    'queue-order': (
        'Keep your hair, and lose your head. Keep your head, and lose your hair.',
        'A saying, at the time of the haircutting order.',
    ),
    'sacred-edict': (
        'Esteem most highly filial piety and brotherly submission, in order to give due weight to human relationships.',
        'The Kahng-shee emperor. The Sacred Edict.',
    ),
    'red-chamber': (
        'Pages full of foolish words, penned with bitter tears. All call the author mad. Who can tell what he means?',
        'Tsao Shweh-chin. Dream of the Red Chamber.',
    ),
    'macartney': (
        'Our Celestial Empire possesses all things in prolific abundance, and lacks no product within its own borders.',
        'The Chyen-long emperor. Letter to King George the Third.',
    ),
    'hong-kong': (
        'A barren island, with hardly a house upon it.',
        'Lord Palmerston. British foreign secretary.',
    ),
    'wei-yuan': (
        'Learn the superior skills of the foreigners, in order to control them.',
        'Way Yuen. Illustrated Treatise on the Maritime Kingdoms.',
    ),
    'taiping': (
        'Where there is land, all shall till it together. Where there is food, all shall eat it together. Nowhere shall there be inequality, and no one shall go unfed, or cold.',
        'The Land System of the Heavenly Dynasty.',
    ),
    'yuanmingyuan': (
        'One day, two bandits entered the Summer Palace. One plundered. The other burned. One of the two victors filled his pockets. The other, seeing this, filled his chests.',
        'Victor Hugo.',
    ),
    'self-strengthening': (
        'This is a great upheaval, such as has not been seen in three thousand years.',
        'Lee Hong-jahng. Memorial to the throne.',
    ),
    'weihaiwei': (
        'Four hundred million people shed tears together. To the ends of the earth, where is our sacred land?',
        'Tan Suh-tong.',
    ),
    'hundred-days': (
        'If the young are wise, the country is wise. If the young are strong, the country is strong.',
        'Lyahng Chee-chao. Young China.',
    ),
    'boxers': (
        'No rain comes from heaven. The earth is parched and dry. And all because the churches have bottled up the sky.',
        'A Boxer placard.',
    ),
    'wuchang': (
        'The hearts of the majority of the people are in favour of a republic. From the preference of the people’s hearts, the will of Heaven can be discerned.',
        'The abdication edict of the last emperor.',
    ),
    'lu-xun': (
        'Hope cannot be said to exist. Nor can it be said not to exist. It is like the roads across the earth. At first there were none. But when many people pass one way, a road is made.',
        'Loo Shwin. My Old Home.',
    ),
    'may-fourth': (
        'China’s territory may be conquered, but it cannot be given away. The Chinese people may be massacred, but they will not surrender.',
        'Manifesto of the Beijing students.',
    ),
    'ccp-founding': (
        'Look ahead to the world of the future. It will surely be a world of the red flag.',
        'Lee Dah-jao. The Victory of Bolshevism.',
    ),
    'whampoa': (
        'The work of the revolution is not yet done. Let all our comrades strive on.',
        'Sun Yat-sen. His last testament.',
    ),
    'jinggangshan': (
        'A single spark can start a prairie fire.',
        'Mao Zedong.',
    ),
    'peking-man': (
        'Found skullcap. Perfect. Looks like man’s.',
        'Pay Wen-jong. Telegram from the dig.',
    ),
    'mukden': (
        'My home is on the Song-hwa River, in the north-east; where there are forests and coal mines, and soya beans and sorghum, all across the hills.',
        'Jahng Han-hway. On the Song-hwa River.',
    ),
    'long-march': (
        'The Red Army fears not the trials of a distant march. Ten thousand rivers, and a thousand mountains, are nothing to them.',
        'Mao Zedong. The Long March.',
    ),
    'marco-polo-bridge': (
        'Arise, you who refuse to be slaves! With our flesh and blood, let us build our new Great Wall.',
        'Tyen Han. March of the Volunteers.',
    ),
    'nanjing-1937': (
        'There probably is no crime that has not been committed in this city today.',
        'Minnie Vautrin. Her diary, December 1937.',
    ),
    'chongqing': (
        'Once war breaks out, there is no north or south, no young or old. Everyone, whoever they may be, has the duty to defend the homeland.',
        'Chiang Kai-shek.',
    ),
    'yanan': (
        'All men must die. But death can vary in its significance. To die for the people is weightier than Mount Tie.',
        'Mao Zedong. Serve the People.',
    ),
    'yalu': (
        'Valiantly, in high spirits, we cross the Yah-loo River. To keep the peace, and defend the motherland, is to protect our homes.',
        'Battle Song of the Chinese People’s Volunteers.',
    ),
    'hundred-flowers': (
        'Let a hundred flowers bloom. Let a hundred schools of thought contend.',
        'Mao Zedong.',
    ),
    'great-leap': (
        'The bolder the man, the more the land will yield.',
        'A slogan of nineteen fifty-eight.',
    ),
    'daqing': (
        'I would give twenty years of my life, to win this great oilfield for the country.',
        'Wahng Jin-shee. Driller.',
    ),
    'lop-nur': (
        'China will never, at any time, and under any circumstances, be the first to use nuclear weapons.',
        'Statement of the Chinese government. October nineteen sixty-four.',
    ),
    'cultural-revolution': (
        'A great revolution, that touches people to their very souls.',
        'Decision of the Central Committee. August nineteen sixty-six.',
    ),
    'nixon': (
        'This was the week that changed the world.',
        'Richard Nixon. At Shanghai.',
    ),
    'tu-youyou': (
        'Take a handful of sweet wormwood. Soak it in two measures of water. Wring out the juice, and drink it all.',
        'Guh Hong. Handbook of Prescriptions for Emergencies.',
    ),
    'hybrid-rice': (
        'I dreamt that the rice grew as tall as sorghum, with ears as long as brooms, and grains as big as peanuts; and my friends and I sat in its shade.',
        'Yuen Long-ping.',
    ),
    'xiaogang': (
        'If this fails, we cadres are willing to go to prison, or lose our heads; and the other members will raise our children, until they are eighteen.',
        'The contract of the Shyao-gahng farmers.',
    ),
    'shenzhen': (
        'Time is money. Efficiency is life.',
        'A signboard at Shuh-koh, Shenzhen.',
    ),
    'tiananmen-1989': (
        'In these bright days of May, we are going on hunger strike. In this finest moment of our youth, we must leave everything good in life behind us.',
        'Hunger strike declaration of the Beijing students. May nineteen eighty-nine.',
    ),
    'hong-kong-1997': (
        'Now, Hong Kong people are to run Hong Kong. That is the promise. And that is the unshakeable destiny.',
        'Chris Patten. The last British governor.',
    ),
    'shenzhou': (
        'For the peace and progress of all mankind, the Chinese have come to space.',
        'Yahng Lee-way. Written aboard Shen-joe Five.',
    ),
    'three-gorges': (
        'Walls of stone will stand upstream to the west, to hold back Woo-shan’s clouds and rain; till a smooth lake rises in the narrow gorges.',
        'Mao Zedong. Swimming.',
    ),
    'wuhan-2020': (
        'A healthy society should not have only one voice.',
        'Lee Wen-lyahng. Doctor at Wuhan Central Hospital.',
    ),
    'uruk': (
        'Go up on the wall of Ooruk and walk around. Examine its foundation, inspect its brickwork thoroughly. Is not its brickwork of kiln-fired brick?',
        'The Epic of Gilgamesh.',
    ),
    'caral': (
        'They are memorials, or registers, made of cords, in which different knots and different colours signify different things.',
        'José de Acosta, on the knotted cords of Peru.',
    ),
    'giza': (
        'A hundred thousand men laboured constantly, and were relieved every three months by a fresh lot. The pyramid itself was twenty years in building.',
        'Herodotus. The Histories.',
    ),
    'mohenjo-daro': (
        'The ships from Meloohha, the ships from Magan, the ships from Dilmun, he made tie up alongside the quay of Agadeh.',
        'An inscription of Sargon of Akkad.',
    ),
    'hammurabi': (
        'To cause justice to prevail in the land, to destroy the wicked and the evil, that the strong might not oppress the weak.',
        'Hammurabi. Prologue to the laws.',
    ),
    'san-lorenzo': (
        'In very truth they were rich. Their home, their land, was a land of riches, a land of flowers, a land of abundance.',
        'The Florentine Codex, on the people of the rubber country.',
    ),
    'persepolis': (
        'May Ahura Mazda protect this country from a hostile army, from famine, from the Lie.',
        'Darius the Great. Inscription at Persepolis.',
    ),
    'athens': (
        'Our constitution is called a democracy, because power is in the hands not of a minority, but of the whole people.',
        'Pericles, as reported by Thucydides.',
    ),
    'ashoka': (
        'On conquering Kalinga the Beloved of the Gods felt remorse, for when an independent country is conquered, the slaughter, death and deportation of the people is extremely grievous.',
        'Ashoka. The Thirteenth Rock Edict.',
    ),
    'augustus': (
        'After that time I excelled all in influence, although I possessed no more official power than others who were my colleagues in the several magistracies.',
        'Augustus. The Deeds of the Divine Augustus.',
    ),
    'teotihuacan': (
        'When yet all was in darkness, when yet no sun had shone and no dawn had broken, the gods gathered and took counsel among themselves, there at Tay-oh-tee-wah-kahn.',
        'The Florentine Codex.',
    ),
    'aksum': (
        'By the might of the Lord of Heaven, who in heaven and on earth is mightier than all that is.',
        'King Ezana. Inscription at Aksum.',
    ),
    'hagia-sophia': (
        'It seems not to rest upon solid masonry, but to cover the space with its golden dome suspended from Heaven.',
        'Procopius. On Buildings.',
    ),
    'hijra': (
        'The believers, and those who follow them and strive with them, are one community, apart from all other people.',
        'The Constitution of Medina.',
    ),
    'tikal': (
        'This is the account of how all was in suspense, all calm, in silence; all motionless, still, and the expanse of the sky was empty.',
        'The Popol Voo, the Maya book of creation.',
    ),
    'baghdad': (
        'This is the Tigris; there is no obstacle between us and China. Everything on the sea can come to us on it.',
        'The caliph al-Mansoor, as reported by al-Tabari.',
    ),
    'charlemagne': (
        'He declared that he would not have set foot in the church that day, although it was a great feast day, if he could have foreseen the design of the Pope.',
        'Einhard. Life of Charlemagne.',
    ),
    'borobudur': (
        'All that we are is the result of what we have thought: it is founded on our thoughts, it is made up of our thoughts.',
        'The Dhammapada.',
    ),
    'vinland': (
        'There was no lack of salmon in the river or the lake, bigger salmon than they had ever seen. The country seemed to them so kind that no winter fodder would be needed.',
        'The Saga of the Greenlanders.',
    ),
    'genghis': (
        'In the Year of the Tiger, having set in order the people of the felt-walled tents, they gathered at the source of the Onon, raised a white banner with nine tails, and gave him the title of Khan.',
        'The Secret History of the Mongols.',
    ),
    'aotearoa': (
        'A cloud, a cloud, a white cloud, a long white cloud!',
        'Kuramarotini, wife of the navigator Kupe, in Maori tradition.',
    ),
    'mansa-musa': (
        'This man flooded Cairo with his benefactions. They exchanged gold until they depressed its value in Egypt and caused its price to fall.',
        'Al-Oomari, who visited Cairo twelve years later.',
    ),
    'black-death': (
        'And I, Anyolo di Toora, called the Fat, buried my five children with my own hands. So many died, that all believed it was the end of the world.',
        'Agnolo di Tura, chronicler of Siena.',
    ),
    'great-zimbabwe': (
        'A square fortress of masonry within and without, built of stones of marvellous size, and there appears to be no mortar joining them.',
        'João de Barros, from the reports of traders.',
    ),
    'gutenberg': (
        'The script is very neat and legible, not at all difficult to follow. Your grace would be able to read it without effort, and indeed without glasses.',
        'Enea Silvio Piccolomini, later Pope Pius the Second.',
    ),
    'constantinople': (
        'O City, City, head of all cities! O City, City, centre of the four quarters of the world!',
        'Doukas, Byzantine historian.',
    ),
    'elmina': (
        'There was nothing to be heard but rattling of chains, smacking of whips, and the groans and cries of our fellow-men.',
        'Ottobah Cugoano, taken from the Gold Coast as a boy.',
    ),
    'columbus': (
        'They should be good servants and intelligent, for I observed that they quickly took in what was said to them, and I believe that they would easily be made Christians.',
        'Christopher Columbus. Journal of the first voyage.',
    ),
    'tenochtitlan': (
        'Broken spears lie in the roads; we have torn our hair in our grief. The houses are roofless now, and their walls are red with blood.',
        'A lament from Tlatelolco.',
    ),
    'panipat': (
        'By the grace and mercy of Almighty God, this difficult affair was made easy to us, and that mighty army, in the space of half a day, was laid in the dust.',
        'Babur. The Baburnama.',
    ),
    'cajamarca': (
        'He said that he would give a room full of gold, twenty-two feet long and seventeen wide, filled to a white line halfway up the wall.',
        'Francisco de Hereth, secretary to Pizarro.',
    ),
    'edo': (
        'The people of this island of Japan are good of nature, courteous above measure, and valiant in war. I mean, not a land better governed in the world by civil policy.',
        'William Adams, English pilot in the service of Ee-eh-yasu.',
    ),
    'principia': (
        'Every body perseveres in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed thereon.',
        'Isaac Newton. The first law of motion.',
    ),
    'watt': (
        'I sell here, sir, what all the world desires to have: power.',
        'Matthew Boulton, partner of James Watt.',
    ),
    'philadelphia': (
        'We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable rights.',
        'The Declaration of Independence.',
    ),
    'paris': (
        'Men are born and remain free and equal in rights. Social distinctions may be founded only upon the general good.',
        'The Declaration of the Rights of Man and of the Citizen.',
    ),
    'haiti': (
        'We have dared to be free. Let us dare to be so by ourselves and for ourselves.',
        'Jean-Jacques Dessalines. Proclamation of independence.',
    ),
    'ayacucho': (
        'More than anyone, I desire to see America fashioned into the greatest nation in the world, greatest not so much by virtue of her area and wealth as by her freedom and glory.',
        'Simón Bolívar. The Jamaica Letter.',
    ),
    'meiji': (
        'Evil customs of the past shall be broken off. Knowledge shall be sought throughout the world, so as to strengthen the foundations of imperial rule.',
        'The Charter Oath.',
    ),
    'berlin-conference': (
        'We have been giving away mountains and rivers and lakes to each other, only hindered by the small impediment that we never knew exactly where the mountains and rivers and lakes were.',
        'Lord Salisbury, British prime minister.',
    ),
    'sarajevo': (
        "Sopherl! Sopherl! Don't die! Stay alive for our children!",
        'Archduke Franz Ferdinand, to his wife.',
    ),
    'petrograd': (
        'We shall now proceed to construct the socialist order.',
        'Lenin, to the Congress of Soviets.',
    ),
    'wall-street': (
        'Stock prices have reached what looks like a permanently high plateau.',
        'Irving Fisher, economist, days before the crash.',
    ),
    'salt-march': (
        'I want world sympathy in this battle of Right against Might.',
        'Mohandas Gandhi, at Dandi.',
    ),
    'westerplatte': (
        'Vesterplatta fights on.',
        'Polish Radio, repeated on each day of the siege.',
    ),
    'auschwitz': (
        'It happened, therefore it can happen again: this is the core of what we have to say.',
        'Primo Levi, survivor of Auschwitz.',
    ),
    'hiroshima': (
        'Let all the souls here rest in peace, for we shall not repeat the evil.',
        'Inscription on the cenotaph at Hiroshima.',
    ),
    'united-nations': (
        'We the peoples of the United Nations, determined to save succeeding generations from the scourge of war, which twice in our lifetime has brought untold sorrow to mankind.',
        'The Charter of the United Nations.',
    ),
    'india-1947': (
        'At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.',
        'Jawaharlal Nehru.',
    ),
    'ghana': (
        'At long last, the battle has ended! And thus Ghana, your beloved country, is free forever.',
        'Kwame Nkrumah.',
    ),
    'apollo': (
        'That’s one small step for man, one giant leap for mankind.',
        'Neil Armstrong.',
    ),
    'cern': (
        'Vague, but exciting.',
        'Mike Sendall, written on the proposal of Tim Berners-Lee.',
    ),
    'berlin-wall': (
        'As far as I know, it takes effect immediately, without delay.',
        'Günter Schabowski, East German spokesman.',
    ),
    'south-africa': (
        'Never, never and never again shall it be that this beautiful land will again experience the oppression of one by another.',
        'Nelson Mandela.',
    ),
    'rigveda': (
        'Who really knows? Who will here proclaim it? Whence was it produced? Whence is this creation? The gods came afterwards.',
        'The Rig Vayda. The hymn of creation.',
    ),
    'sarnath': (
        'There is a middle way, avoiding both these extremes, which gives vision and knowledge, and leads to calm, to insight, to enlightenment.',
        'The Buddha. The first sermon.',
    ),
    'nalanda': (
        'The day is not sufficient for asking and answering profound questions. From morning till night they engage in discussion; the old and the young mutually help one another.',
        'Shwen-dzang, Chinese pilgrim, who studied there.',
    ),
    'aryabhata': (
        'Just as a man in a boat moving forward sees the stationary objects on the bank as moving backward, just so are the stationary stars seen as moving exactly towards the west.',
        'Aryabhata.',
    ),
    'brahmagupta': (
        'A debt minus zero is a debt. A fortune minus zero is a fortune. Zero minus zero is zero.',
        'Brahmagupta.',
    ),
    'thanjavur': (
        'Let the gifts made by us, those made by our elder sister, those made by our wives, and those made by other donors be engraved on stone on the sacred shrine.',
        'Rajaraja the First. Inscription on the temple base.',
    ),
    'delhi-sultanate': (
        'Delhi, the metropolis of India, is a vast and magnificent city, uniting beauty with strength. It is surrounded by a wall that has no equal in the world.',
        'Ibn Battuta.',
    ),
    'calicut': (
        'We come in search of Christians and spices.',
        "One of da Gama's men, in the journal of the voyage.",
    ),
    'vijayanagara': (
        'The size of this city seemed to me as large as Rome, and very beautiful to the sight. This is the best provided city in the world.',
        'Domingo Paes, Portuguese horse trader.',
    ),
    'fatehpur-sikri': (
        'Jesus, son of Mary, said: The world is a bridge. Pass over it, but build no houses upon it.',
        'Inscription on the gate of Akbar, at Fatehpur Sikri.',
    ),
    'golden-temple': (
        'There is one God. Truth is his name. He is the creator, without fear, without hate, timeless and without form.',
        'Guru Nanak. The opening words of the Sikh scripture.',
    ),
    'taj-mahal': (
        'I decidedly think that this monument deserves much more to be numbered among the wonders of the world than the pyramids of Egypt.',
        'François Bernier, French physician at the Mughal court.',
    ),
    'plassey': (
        'So large a sovereignty may possibly be an object too extensive for a mercantile company.',
        'Robert Clive, in a letter to William Pitt.',
    ),
    'rebellion-1857': (
        'Delhi is no more a city, but a camp, a cantonment. No fort, no city, no bazaars, no canals.',
        'Ghalib, poet of Delhi.',
    ),
    'amritsar-1919': (
        'The time has come when badges of honour make our shame glaring in their incongruous context of humiliation.',
        'Rabindranath Tagore, giving up his knighthood.',
    ),
    'chandrayaan': (
        'We have achieved soft landing on the Moon. India is on the Moon.',
        'S. Somanath, chairman of the Indian space agency.',
    ),
    'narmer': (
        'The priests told me that Min was the first king of Egypt, and that he first separated Memphis from the Nile by a dam.',
        'Herodotus. The Histories.',
    ),
    'saqqara': (
        'I have heard the words of Imhotep and Hor-deddef, whose sayings are so much quoted. What are their places now? Their walls are fallen, as if they had never been.',
        "A harper's song, from an Egyptian tomb.",
    ),
    'harkhuf': (
        'Come north to the residence at once! Hurry, and bring with you this pygmy. My Majesty desires to see this pygmy more than the gifts of the mine land, and of Poont.',
        'King Pepi the Second. Letter to Harkhuf.',
    ),
    'hatshepsut': (
        'Now my heart turns this way and that, as I think what the people will say, those who shall see my monuments in years to come.',
        'Hatshepsoot. Inscription on her obelisk at Karnak.',
    ),
    'amarna': (
        'How manifold it is, what you have made! They are hidden from the face of man. O sole god, like whom there is no other!',
        'The Great Hymn to the Ahten.',
    ),
    'abu-simbel': (
        'A temple of great and mighty monuments, for the Great Royal Wife Nefertari, for whose sake the very sun does shine.',
        'Ramesses the Second. Dedication of the smaller temple.',
    ),
    'deir-el-medina': (
        'We have come here because of hunger and thirst. There is no clothing, no ointment, no fish, no vegetables. Send to Pharaoh, our good lord, about it.',
        'The workmen, as their scribe recorded them.',
    ),
    'alexandria': (
        'Demetrius of Falerum was provided with large sums of money to collect, if possible, all the books in the world.',
        'The Letter of Aristeas.',
    ),
    'rosetta': (
        'This decree shall be inscribed on a steely of hard stone, in sacred, and native, and Greek characters.',
        'The Rosetta Stone.',
    ),
    'fustat': (
        'I have taken a city of which I can only say that it contains four thousand palaces, four thousand baths, four hundred theatres, and twelve thousand sellers of green vegetables.',
        'Amr ibn al-Ahss, reporting the capture of Alexandria to the caliph.',
    ),
    'al-azhar': (
        'What one can imagine always surpasses what one sees, because of the scope of the imagination, except Cairo, because it surpasses anything one can imagine.',
        'Ibn Khaldoon, who came to teach there four centuries later.',
    ),
    'pyramids-1798': (
        'Soldiers, from the height of these pyramids, forty centuries look down upon you.',
        'Napoleon Bonaparte, before the battle.',
    ),
    'suez-1869': (
        'My country is no longer in Africa; we are now part of Europe.',
        'Ismail Pasha, kedeev of Egypt.',
    ),
    'tutankhamun': (
        'Details of the room within emerged slowly from the mist: strange animals, statues, and gold. Everywhere the glint of gold.',
        'Howard Carter.',
    ),
    'suez-1956': (
        'We dug the canal with our lives, our skulls, our bones, our blood.',
        'Gamal Abdel Nasser.',
    ),
    'tahrir': (
        'The people want the fall of the regime.',
        'Chant of the crowds in Tahrir Square.',
    ),
    'susa': (
        'The cedar timber was brought from a mountain named Lebanon. The gold was brought from Sardis and from Bactria. The stone-cutters who wrought the stone were Ionians and Sardians.',
        'Darius the Great, on rebuilding Susa.',
    ),
    'pasargadae': (
        'O man, whoever you are and wherever you come from, for I know you will come, I am Cyrus, who won the Persians their empire. Do not grudge me this little earth that covers my body.',
        'Epitaph on the tomb of Cyrus, as Plutarch gives it.',
    ),
    'behistun': (
        'Says Darius the king: you who shall hereafter read this inscription, let what I have done be believed. Do not think it a lie.',
        'Darius the Great. The Behistoon inscription.',
    ),
    'shapur': (
        'We fought a great battle with Valerian Caesar, beyond Carry and Edessa, and we took Valerian Caesar prisoner with our own hands.',
        'Shapoor the First. Inscription at Naksh-eh Rostam.',
    ),
    'ferdowsi': (
        'I have suffered much in these thirty years; I have revived Persia with my Persian verse. I shall not die, for I have sown the seeds of speech.',
        'Ferdowsi. The Book of Kings.',
    ),
    'avicenna': (
        'Medicine is the science by which we learn the various states of the human body, in health and when not in health, and the means by which health is likely to be lost and, when lost, is likely to be restored.',
        'Ibn Seena. The Canon of Medicine.',
    ),
    'khayyam': (
        'The Moving Finger writes; and, having writ, moves on: nor all thy piety nor wit shall lure it back to cancel half a line, nor all thy tears wash out a word of it.',
        'Omar Khayyam, in the English of Edward FitzGerald.',
    ),
    'alamut': (
        'He had caused a certain valley between two mountains to be enclosed, and had turned it into a garden, the largest and most beautiful that ever was seen.',
        'Marco Polo, repeating the legend.',
    ),
    'saadi': (
        'Human beings are members of a whole, in creation of one essence and soul. If one member is afflicted with pain, other members uneasy will remain.',
        'Saadi. The Rose Garden.',
    ),
    'safavid': (
        "My name is Shah Ismail. I am God's mystery. I am the leader of all these warriors.",
        'Shah Ismail, from his own verse.',
    ),
    'isfahan': (
        'Isfahan is half the world.',
        'A Persian saying of the time.',
    ),
    'persia-1906': (
        'The National Consultative Assembly represents the whole of the people of Persia, who thus participate in the economic and political affairs of the country.',
        'The Fundamental Law of Persia.',
    ),
    'masjed-soleyman': (
        'See Psalm one hundred and four, verse fifteen, third sentence. Oil, to make his face to shine.',
        'Lieutenant Arnold Wilson, telegraphing the news in code.',
    ),
    'tehran-1943': (
        'We came here with hope and determination. We leave here, friends in fact, in spirit and in purpose.',
        'The Tehran Declaration.',
    ),
    'tehran-1953': (
        'My greatest sin is that I nationalised Iran’s oil industry, and discarded the system of political and economic exploitation by the world’s greatest empire.',
        'Mohammad Mossadegh, at his trial.',
    ),
    'tehran-1979': (
        'I shall appoint my own government. I shall slap this government in the mouth. I appoint the government by the support of this nation.',
        'Ayatollah Khomeini, on the day of his return.',
    ),
    'rome-founding': (
        'Go, and tell the Romans that by heaven’s will my Rome shall be capital of the world.',
        "Romulus, in Livy's History of Rome.",
    ),
    'cannae': (
        'You know how to win a victory, Hannibal; you do not know how to use one.',
        "Maharbal, his cavalry commander, in Livy's account.",
    ),
    'rubicon': (
        'Let us go where the omens of the gods and the crimes of our enemies summon us. The die is cast.',
        'Julius Caesar, as reported by Suetonius.',
    ),
    'pompeii': (
        'You could hear the shrieks of women, the wailing of infants and the shouting of men. Many besought the aid of the gods, but still more imagined there were no gods left.',
        'Pliny the Younger, who watched from across the bay.',
    ),
    'milvian-bridge': (
        'He saw with his own eyes the trophy of a cross of light in the heavens, above the sun, and bearing the inscription: Conquer by this.',
        'Eusebius. Life of Constantine.',
    ),
    'rome-410': (
        'My voice sticks in my throat, and sobs choke me as I dictate. The city which had taken the whole world was itself taken.',
        'Jerome, writing from Bethlehem.',
    ),
    'monte-cassino': (
        'Idleness is the enemy of the soul. Therefore the brothers should have specified periods for manual labour as well as for prayerful reading.',
        'The Rule of Saint Benedict.',
    ),
    'assisi': (
        'Praised be you, my Lord, with all your creatures, especially Sir Brother Sun, who is the day, and through whom you give us light.',
        'Francis of Assisi. The Canticle of the Creatures.',
    ),
    'marco-polo': (
        'Emperors and kings, dukes and marquises, counts, knights and townsfolk, and all people who wish to know the various races of men, take this book and have it read to you.',
        'The Travels of Marco Polo.',
    ),
    'dante': (
        'Midway upon the journey of our life I found myself within a forest dark, for the straightforward pathway had been lost.',
        'Dante. The Inferno.',
    ),
    'florence-dome': (
        'Who could ever be hard or envious enough to fail to praise Pippo the architect on seeing here such a large structure, rising above the skies, ample to cover with its shadow all the Tuscan people?',
        'Leon Battista Alberti.',
    ),
    'last-supper': (
        'I can carry out sculpture in marble, bronze, or clay, and also I can do in painting whatever may be done, as well as any other, be he who he may.',
        'Leonardo da Vinci. Letter to the Duke of Milan.',
    ),
    'sistine': (
        'My brush, above me all the time, dribbles paint, so that my face makes a fine floor for droppings. I am not in the right place. I am not a painter.',
        'Michelangelo, in a sonnet to a friend.',
    ),
    'galileo': (
        'Philosophy is written in this grand book, the universe, which stands continually open to our gaze. It is written in the language of mathematics.',
        'Galileo Galilei.',
    ),
    'garibaldi': (
        'Here we make Italy, or we die.',
        'Giuseppe Garibaldi, on the hill at Calatafimi.',
    ),
    'rome-1922': (
        'Either the government will be given to us, or we shall seize it by marching on Rome.',
        'Benito Mussolini, at Naples, four days earlier.',
    ),
    'stonehenge': (
        'Stones of wonderful size have been erected after the manner of doorways, and no one can conceive how such great stones have been so raised aloft, or why they were built there.',
        'Henry of Huntingdon.',
    ),
    'hadrians-wall': (
        'For the day of the celebration of my birthday, sister, I give you a warm invitation to make sure that you come to us, to make the day more enjoyable for me by your arrival.',
        "Claudia Severa, an officer's wife, in a letter found at Vindolanda.",
    ),
    'bede': (
        'The present life of man, O king, seems to me like the swift flight of a sparrow through the hall where you sit at supper in winter. It flies in at one door and immediately out at another.',
        "A counsellor of King Edwin, in Bede's History.",
    ),
    'lindisfarne': (
        'Never before has such terror appeared in Britain as we have now suffered from a pagan race, nor was it thought that such an inroad from the sea could be made.',
        'Alcuin of York.',
    ),
    'hastings': (
        'There was slain King Harold, and Leffwin his brother, and Earl Girth his brother, and many good men, and the French had possession of the place of slaughter.',
        'The Anglo-Saxon Chronicle.',
    ),
    'magna-carta': (
        'To no one will we sell, to no one deny or delay right or justice.',
        'Magna Carta.',
    ),
    'arbroath': (
        'It is in truth not for glory, nor riches, nor honours that we are fighting, but for freedom: for that alone, which no honest man gives up but with life itself.',
        'The Declaration of Arbroath.',
    ),
    'armada': (
        'I know I have the body of a weak and feeble woman; but I have the heart and stomach of a king, and of a king of England too.',
        'Elizabeth the First, to her army at Tilbury.',
    ),
    'globe': (
        'All the world’s a stage, and all the men and women merely players.',
        'William Shakespeare. As You Like It.',
    ),
    'regicide': (
        'The poorest he that is in England hath a life to live, as the greatest he.',
        "Colonel Thomas Rainsborough, in the army's debates at Putney.",
    ),
    'wealth-of-nations': (
        'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.',
        'Adam Smith. The Wealth of Nations.',
    ),
    'abolition': (
        'Am I not a man and a brother?',
        "Motto of the campaign's medallion.",
    ),
    'railway': (
        'You cannot conceive what that sensation of cutting the air was; the motion is as smooth as possible, too. I could either have read or written.',
        'Fanny Kemble, after a trial ride.',
    ),
    'darwin': (
        'There is grandeur in this view of life. From so simple a beginning, endless forms most beautiful and most wonderful have been, and are being, evolved.',
        'Charles Darwin. On the Origin of Species.',
    ),
    'blitz': (
        'Let us therefore brace ourselves to our duties, and so bear ourselves that, if the British Empire and its Commonwealth last for a thousand years, men will still say: This was their finest hour.',
        'Winston Churchill.',
    ),
    'dna': (
        'It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material.',
        'James Watson and Francis Crick.',
    ),
    'alesia': (
        'He had undertaken the war, he said, not for his own ends but for the liberty of all; and since they must yield to fortune, he offered himself to them.',
        'Julius Caesar, on Versin-jettoricks.',
    ),
    'clovis': (
        'Bow your head in meekness, Sicamber. Worship what you have burnt. Burn what you have worshipped.',
        'Bishop Remigius, in the History of the Franks.',
    ),
    'tours': (
        'The men of the north stood as motionless as a wall, holding together like a glacier in the cold regions, and in the blink of an eye annihilated the Arabs with the sword.',
        'A Christian chronicler in Muslim Spain.',
    ),
    'clermont': (
        'Let those who have long been robbers now be soldiers of Christ. Let those who once fought against brothers and relatives now rightly fight against barbarians.',
        'Pope Urban the Second, as Fulcher of Chartres heard him.',
    ),
    'saint-denis': (
        'Bright is the noble work; but, being nobly bright, the work should brighten the minds, so that they may travel, through the true lights, to the True Light.',
        'Abbot Suger. Verses on the doors of Saint-Denis.',
    ),
    'orleans': (
        'If I am not, may God put me there; and if I am, may God so keep me.',
        "Joan of Arc, asked by her judges whether she was in God's grace.",
    ),
    'versailles': (
        'With an almanac and a watch, one could, three hundred leagues away, say with accuracy what he was doing.',
        'The Duke of Saint-Simon.',
    ),
    'encyclopedie': (
        'The aim of an encyclopedia is to collect the knowledge scattered over the face of the earth, so that the work of past centuries may not be useless to the centuries to come.',
        'Denis Diderot.',
    ),
    'terror': (
        'Terror is nothing other than justice, prompt, severe, inflexible; it is therefore an emanation of virtue.',
        'Maximilien Robespierre.',
    ),
    'napoleon': (
        'My true glory is not to have won forty battles; Waterloo will erase the memory of so many victories. What nothing will destroy, what will live for ever, is my Civil Code.',
        'Napoleon, in exile on Saint Helena.',
    ),
    'pasteur': (
        'In the fields of observation, chance favours only the prepared mind.',
        'Louis Pasteur.',
    ),
    'lumiere': (
        'When anyone can photograph those dear to them, no longer motionless but in their movement, their action, with speech on their lips, death will cease to be absolute.',
        'A Paris newspaper, after the first show.',
    ),
    'verdun': (
        'Humanity is mad. It must be mad to do what it is doing. What a massacre! What scenes of horror and carnage! Hell cannot be so terrible.',
        'Lieutenant Alfred Joubaire, in his diary, days before he was killed.',
    ),
    'versailles-1919': (
        'This is not peace. It is an armistice for twenty years.',
        'Marshal Ferdinand Foch.',
    ),
    'd-day': (
        'You are about to embark upon the Great Crusade, toward which we have striven these many months. The eyes of the world are upon you.',
        'General Dwight Eisenhower. Order of the day.',
    ),
    'may-68': (
        'Beneath the paving stones, the beach!',
        'Slogan painted on the walls of Paris.',
    ),
    'cahokia': (
        'I was struck with a degree of astonishment, not unlike that which is experienced in contemplating the Egyptian pyramids. What a stupendous pile of earth!',
        'Henry Brackenridge, visiting the abandoned mounds.',
    ),
    'plymouth': (
        'We covenant and combine ourselves together into a civil body politic, for our better ordering and preservation.',
        'The Mayflower Compact.',
    ),
    'constitution': (
        'We the People of the United States, in order to form a more perfect Union, establish justice, insure domestic tranquillity, and secure the blessings of liberty to ourselves and our posterity.',
        'The Constitution of the United States.',
    ),
    'lewis-clark': (
        'Ocean in view! O! the joy.',
        'William Clark, in his journal.',
    ),
    'trail-of-tears': (
        'We are stripped of every attribute of freedom and eligibility for legal self-defence. Our property may be plundered before our eyes. We are denationalised.',
        'John Ross, principal chief of the Cherokee.',
    ),
    'seneca-falls': (
        'We hold these truths to be self-evident: that all men and women are created equal.',
        'The Declaration of Sentiments.',
    ),
    'gettysburg': (
        'That government of the people, by the people, for the people, shall not perish from the earth.',
        'Abraham Lincoln. The Gettysburg Address.',
    ),
    'promontory': (
        'The last rail is laid. The last spike is driven. The Pacific railroad is completed.',
        'Telegram to President Grant.',
    ),
    'edison': (
        'We will make electricity so cheap that only the rich will burn candles.',
        'Thomas Edison.',
    ),
    'ellis-island': (
        'Give me your tired, your poor, your huddled masses yearning to breathe free.',
        'Emma Lazarus. The New Colossus.',
    ),
    'kitty-hawk': (
        'Success. Four flights Thursday morning, all against twenty-one mile wind. Started from level with engine power alone. Inform press. Home Christmas.',
        'Orville Wright, in a telegram to his father.',
    ),
    'pearl-harbor': (
        'Yesterday, December 7th, 1941, a date which will live in infamy, the United States of America was suddenly and deliberately attacked.',
        'Franklin Roosevelt, to Congress.',
    ),
    'trinity': (
        'Now I am become Death, the destroyer of worlds.',
        'The Bhagavad Geeta, as Robert Oppenheimer recalled thinking of it.',
    ),
    'washington-1963': (
        'I have a dream that one day this nation will rise up and live out the true meaning of its creed.',
        'Martin Luther King.',
    ),
    'arpanet': (
        'So the first message ever on the internet was, Lo. As in, Lo and behold.',
        'Leonard Kleinrock, whose laboratory sent it.',
    ),
    'september-11': (
        'The number of casualties will be more than any of us can bear, ultimately.',
        'Rudolph Giuliani, mayor of New York, that afternoon.',
    ),
    'sannai-maruyama': (
        'When chaos had begun to condense, but force and form were not yet manifest, and there was nought named, nought done, who could know its shape?',
        'The Kojiki, the oldest chronicle of Japan.',
    ),
    'himiko': (
        'She occupied herself with magic and sorcery, bewitching the people. Though mature in age, she remained unmarried. She had a younger brother who assisted her in ruling the country.',
        'The Records of Way, a Chinese chronicle.',
    ),
    'horyuji': (
        'Harmony is to be valued, and an avoidance of wanton opposition to be honoured.',
        'Prince Shotoku. The Seventeen Article Constitution.',
    ),
    'nara': (
        'It is we who possess the wealth of the land; it is we who possess all power in the land. With this wealth and power at our command, we have resolved to create this venerable object of worship.',
        'Emperor Shomu.',
    ),
    'genji': (
        'Again and again something in one’s own life, or in that around one, will seem so important that one cannot bear to let it pass into oblivion.',
        'Murasaki Shikibu. The Tale of Genji.',
    ),
    'dan-no-ura': (
        'The sound of the Gion bells echoes the impermanence of all things. The proud do not endure; they are like a dream on a spring night.',
        'The Tale of the Hay-keh.',
    ),
    'hakata': (
        'We think all countries belong to one family. Nobody would wish to resort to arms.',
        'Kublai Khan, in a letter to the king of Japan.',
    ),
    'tanegashima': (
        'They carried with them an object two or three feet long, straight on the outside with a passage inside. Its light was like lightning, and its sound like rolling thunder.',
        'Nanpo Bunshi. The Record of the Musket.',
    ),
    'dejima': (
        'Japanese ships are strictly forbidden to leave for foreign countries. No Japanese is permitted to go abroad.',
        'Edict of the shogunate.',
    ),
    'basho': (
        'The months and days are the travellers of eternity. The years that come and go are also voyagers.',
        'Matsuo Basho. The Narrow Road to the Deep North.',
    ),
    'hokusai': (
        'At seventy-three I partly understood the structure of animals, birds, insects and fishes. At a hundred and ten, everything I do, each dot and line, will be alive.',
        'Katsushika Hokusai.',
    ),
    'perry': (
        'Roused from the sleep of a world at peace by strong tea: just four cups, and there is no sleeping at night.',
        'A comic verse sung in Edo. The name of the tea also means, steamship.',
    ),
    'surrender-1945': (
        'We have resolved to pave the way for a grand peace for all the generations to come, by enduring the unendurable and suffering what is insufferable.',
        'Emperor Hirohito.',
    ),
    'japan-1947': (
        'Aspiring sincerely to an international peace based on justice and order, the Japanese people forever renounce war as a sovereign right of the nation.',
        'The Constitution of Japan. Article nine.',
    ),
    'fukushima': (
        'In the sixty-five years after the end of World War II, this is the toughest and the most difficult crisis for Japan.',
        'Naoto Kan, prime minister.',
    ),
    'knossos': (
        'There is a land called Crete, in the midst of the wine-dark sea, a fair, rich land. Among its cities is the great city Knossos, where Minos reigned.',
        'Homer. The Odyssey.',
    ),
    'olympia': (
        'Water is best, and gold, like a blazing fire in the night, stands out supreme of all lordly wealth. But let us proclaim no contest greater than Olympia.',
        'Pindar. The First Olympian Ode.',
    ),
    'thermopylae': (
        'Go tell the Spartans, stranger passing by, that here, obedient to their laws, we lie.',
        'Simonides. Epitaph for the three hundred.',
    ),
    'parthenon': (
        'Mighty indeed are the marks and monuments of our empire which we have left. Future ages will wonder at us, as the present age wonders at us now.',
        'Pericles, as reported by Thucydides.',
    ),
    'socrates': (
        'The hour of departure has arrived, and we go our ways: I to die, and you to live. Which is better, God only knows.',
        'Socrates, in the Apology of Plato.',
    ),
    'missolonghi': (
        'The mountains look on Marathon, and Marathon looks on the sea; and musing there an hour alone, I dreamed that Greece might still be free.',
        'Lord Byron.',
    ),
    'olympics-1896': (
        'The important thing in life is not the triumph but the struggle; the essential thing is not to have conquered but to have fought well.',
        'Pierre de Coubertin, founder of the modern games.',
    ),
    'hattusa': (
        'Behold, Hattoosili, the great prince of Hatti, has made a treaty with Ramesses, the great ruler of Egypt, that good peace and brotherhood may be between us for ever.',
        'The treaty of Kadesh.',
    ),
    'troy': (
        'The day shall come when sacred Troy shall perish, and Priam, and the people of Priam of the good ashen spear.',
        'Hector, in the Iliad of Homer.',
    ),
    'sardis': (
        'The Lydians were the first people we know of to strike and use coins of gold and silver, and the first to sell goods by retail.',
        'Herodotus. The Histories.',
    ),
    'nicaea': (
        'We believe in one God, the Father almighty, maker of all things visible and invisible; and in one Lord Jesus Christ, the Son of God, of one substance with the Father.',
        'The Creed of Nicaea.',
    ),
    'rumi': (
        'Listen to the reed, how it tells a tale, complaining of separations: ever since I was parted from the reed-bed, my lament has caused man and woman to moan.',
        'Roomi. The Masnavi.',
    ),
    'suleymaniye': (
        'The people think of wealth and power as the greatest fate, but in this world a spell of health is the best state.',
        'Sulayman the Magnificent, from his own verse.',
    ),
    'ankara': (
        'Sovereignty belongs unconditionally to the nation.',
        'Mustafa Kemal Atatürk.',
    ),
    'ur': (
        'O city, your name exists, but you have been destroyed. O city, your wall rises high, but your land has perished.',
        'The Lament for Ur.',
    ),
    'nineveh': (
        'I wrote on tablets the wisdom of Nabu. I checked and collated them, and placed them within my palace for my royal contemplation and reading.',
        'Ashurbanipal, king of Assyria.',
    ),
    'babylon-539': (
        'I returned the images of the gods to their sanctuaries, and I gathered all their people and returned them to their settlements.',
        'Cyrus the Great. The Cyrus Cylinder.',
    ),
    'karbala': (
        'I see death as nothing but happiness, and living under oppressors as nothing but torment.',
        'Husayn, son of Ali, as tradition records him.',
    ),
    'house-of-wisdom': (
        'A short work on calculating by completion and reduction, confining it to what is easiest and most useful in arithmetic, such as men constantly require in cases of inheritance, lawsuits and trade.',
        'Al-Khwarizmi. Preface to his Algebra.',
    ),
    'baghdad-1258': (
        'They swept through the city like hungry falcons attacking a flight of doves, or like raging wolves attacking sheep.',
        'Wassaf, Persian historian.',
    ),
    'novgorod': (
        'Our land is great and rich, but there is no order in it. Come to rule and reign over us.',
        'The Primary Chronicle.',
    ),
    'st-basil': (
        'The Russian autocrats have from the beginning ruled their own realms themselves, and not the boyars and grandees.',
        'Ivan the Terrible, in a letter to Prince Kurbsky.',
    ),
    'st-petersburg': (
        'Here we are destined by nature to cut a window through to Europe.',
        'Alexander Pushkin. The Bronze Horseman.',
    ),
    'borodino': (
        'With the loss of Moscow, Russia is not yet lost. But if the army is destroyed, both Moscow and Russia are lost.',
        'Marshal Mikhail Kutuzov.',
    ),
    'yasnaya-polyana': (
        'The strongest of all warriors are these two: Time and Patience.',
        'Leo Tolstoy. War and Peace.',
    ),
    'vladivostok': (
        'The Siberian highway is the longest and, I think, the ugliest road on earth.',
        'Anton Chekhov, crossing Siberia by cart the year before.',
    ),
    'kolyma': (
        'We live without feeling the country beneath us, our speeches inaudible ten steps away.',
        'Osip Mandelstam, who died in a transit camp on the way to Kolyma.',
    ),
    'stalingrad': (
        'For us there is no land beyond the Volga.',
        'Vasily Zaitsev, sniper of the sixty-second Army.',
    ),
    'moscow-1991': (
        'We are now living in a new world. An end has been put to the Cold War and to the arms race.',
        'Mikhail Gorbachev, resigning.',
    ),
    'teutoburg': (
        'Quinctilius Varus, give me back my legions!',
        'Augustus, as reported by Suetonius.',
    ),
    'wittenberg': (
        'My conscience is captive to the Word of God. I cannot and I will not recant anything, for to go against conscience is neither right nor safe.',
        'Martin Luther, before the emperor at Worms.',
    ),
    'westphalia': (
        'That there shall be a Christian and universal peace, and a perpetual, true, and sincere amity.',
        'The Treaty of Westphalia.',
    ),
    'benz': (
        'The present construction is intended mainly for driving light carriages and small vessels, such as are used to carry one to four persons.',
        'Karl Benz, in his patent.',
    ),
    'berlin-1933': (
        'Where they burn books, they will in the end also burn people.',
        'Heinrich Heine, a century earlier. His books were among those burnt.',
    ),
    'nuremberg': (
        'That four great nations, flushed with victory and stung with injury, stay the hand of vengeance and voluntarily submit their captive enemies to the judgment of the law.',
        'Robert Jackson, chief American prosecutor.',
    ),
    'cordoba': (
        'The brilliant ornament of the world shone in the west. Córdoba was its name, and it was wealthy and famous and known for its pleasures and resplendent in all things.',
        'Hrotsvitha of Gandersheim, Saxon nun and poet.',
    ),
    'toledo': (
        'Seeing the abundance of books in Arabic on every subject, and regretting the poverty of the Latins in these things, he learned the Arabic language in order to be able to translate.',
        'The pupils of Gerard of Cremona, on their master.',
    ),
    'granada': (
        'There is no victor but God.',
        'Motto of the kings of Granada, repeated on the walls of the Alhambra.',
    ),
    'tordesillas': (
        'That a boundary or straight line be determined and drawn north and south, from pole to pole, on the said ocean sea, from the Arctic to the Antarctic pole.',
        'The Treaty of Tordesillas.',
    ),
    'seville-1522': (
        'We had sailed fourteen thousand four hundred and sixty leagues, and furthermore had completed the circumnavigation of the world from east to west.',
        'Antonio Pigafetta, one of the eighteen.',
    ),
    'quixote': (
        'In a village of La Mancha, the name of which I have no desire to call to mind, there lived not long since one of those gentlemen that keep a lance in the lance-rack, an old buckler, a lean hack, and a greyhound for coursing.',
        'Miguel de Cervantes. Don Quixote.',
    ),
    'madrid-1808': (
        'I saw it. And this too. One cannot look at this.',
        'Francisco Goya, in the captions to The Disasters of War.',
    ),
    'guernica': (
        'Guernica, the most ancient town of the Basques and the centre of their cultural tradition, was completely destroyed yesterday afternoon by insurgent air raiders.',
        'George Steer, in The Times.',
    ),
    'palenque': (
        'Here were the remains of a cultivated, polished, and peculiar people, who had passed through all the stages incident to the rise and fall of nations; reached their golden age, and perished, entirely unknown.',
        'John Lloyd Stephens, among the ruins.',
    ),
    'chichen-itza': (
        'Into this well they had the custom of throwing men alive as a sacrifice to the gods in times of drought, and they believed that they did not die, though they never saw them again.',
        'Diego de Landa, Spanish bishop of Yucatán.',
    ),
    'tenochtitlan-1325': (
        'As long as the world endures, the fame and glory of Mexico Tenoch-teet-lahn will never perish.',
        'Chimalpahin, Nahua chronicler.',
    ),
    'acapulco': (
        'The voyage from the Philippine islands to America may be called the longest and most dreadful of any in the world.',
        'Gemelli Careri, Italian traveller who made the crossing.',
    ),
    'sor-juana': (
        'I do not study in order to write, nor far less in order to teach, but simply to see whether by studying I may become less ignorant.',
        'Sor Juana Inés de la Cruz.',
    ),
    'dolores': (
        'Long live Our Lady of Guadalupe! Death to bad government!',
        'Miguel Hidalgo, as his cry is remembered.',
    ),
    'zapata': (
        'The land belongs to those who work it with their hands.',
        'Emiliano Zapata. The watchword of his movement.',
    ),
    'chavin': (
        'It was a wahka, or sanctuary, one of the most famous of the heathen, like Rome or Jerusalem among us.',
        'Antonio Vázquez de Espinosa, Spanish friar.',
    ),
    'nazca': (
        'The largest astronomy book in the world.',
        'Paul Kosok, who began the study of the lines.',
    ),
    'machu-picchu': (
        'It fairly took my breath away. What could this place be?',
        'Hiram Bingham, led to the ruins.',
    ),
    'guaman-poma': (
        'And there is no remedy.',
        'Felipe Wahman Poma. The refrain of his letter.',
    ),
    'tupac-amaru': (
        'There are no accomplices here but you and I: you as the oppressor, and I as the liberator. Both of us deserve to die.',
        'Toopak Amaroo, to the Spanish judge who questioned him.',
    ),
    'srivijaya': (
        'In the fortified city of Foshe, there are more than a thousand Buddhist priests, whose minds are bent on study and good works.',
        'Ee-jing, Chinese pilgrim, who stayed there.',
    ),
    'majapahit': (
        'Not until I have united the archipelago will I taste the fruits of rest.',
        'Gajah Mada, as the Javanese Book of Kings records his oath.',
    ),
    'banda': (
        'We cannot carry on trade without war, nor war without trade.',
        'Yan Peeterson Coon, in a letter to the directors of the company.',
    ),
    'krakatoa': (
        'I am writing this blind in pitch darkness. We are under a continual rain of pumice-stone and dust. I am convinced that the Day of Judgement has come.',
        'Captain Sampson of the British ship Norham Castle, in his log.',
    ),
    'proclamation-1945': (
        'We, the people of Indonesia, hereby declare the independence of Indonesia. Matters concerning the transfer of power will be carried out in an orderly manner and in the shortest possible time.',
        'The Proclamation, read by Sukarno.',
    ),
    'bandung': (
        'This is the first intercontinental conference of coloured peoples in the history of mankind.',
        'Sukarno, opening the conference.',
    ),
    'gyeongju': (
        'I will become a great dragon after my death, and protect the kingdom.',
        'King Moonmoo, as the Memorabilia of the Three Kingdoms records him.',
    ),
    'jikji': (
        'Printed with cast metal type at Hungduck temple, outside Chungjoo, in the seventh month of thirteen seventy-seven.',
        'The last page of the book, known as Jikji.',
    ),
    'hangul': (
        'The simple people, though they wish to express something, often cannot. Taking pity on them, I have newly made twenty-eight letters.',
        'King Sejong, in the preface to the new script.',
    ),
    'myeongnyang': (
        'Your Majesty, I still have twelve warships. Those who seek death shall live; those who seek life shall die.',
        'Admiral Ee Soon-shin.',
    ),
    'march-first': (
        'We hereby declare that Korea is an independent state and that Koreans are a self-governing people.',
        'The Korean Declaration of Independence.',
    ),
    'korean-war': (
        'A complete cessation of hostilities and of all acts of armed force in Korea, until a final peaceful settlement is achieved.',
        'The Armistice Agreement.',
    ),
    'gwangju': (
        'Citizens, the martial law troops are entering the city. We will fight to the end. Please do not forget us.',
        'A loudspeaker broadcast through the streets, before dawn on the last day.',
    ),
    'carthage': (
        'Moreover, I consider that Carthage must be destroyed.',
        'Cato the Elder, at the end of every speech in the Senate.',
    ),
    'meroe': (
        'A masculine sort of woman, and blind in one eye.',
        'Strabo, Greek geographer, on the queen.',
    ),
    'fez': (
        'A world it is to see how large, how populous, how well-fortified and walled this city is.',
        'Leo Africanus, who studied there.',
    ),
    'lalibela': (
        'I am weary of writing more about these buildings, because it seems to me that I shall not be believed if I write more.',
        'Francisco Alvares, Portuguese priest, who saw them.',
    ),
    'kilwa': (
        'Kilwa is one of the most beautiful and well-constructed towns in the world. The whole of it is elegantly built.',
        'Ibn Battuta.',
    ),
    'kongo': (
        'Each day the traders are kidnapping our people: children of this country, sons of our nobles and vassals, even people of our own family.',
        'Afonso the First of Kongo, in a letter to the king of Portugal.',
    ),
    'benin': (
        'Its galleries are as big as those on the Exchange at Amsterdam, resting on wooden pillars covered from top to bottom with cast copper, on which are engraved the pictures of their war exploits.',
        'Olfert Dapper, from the reports of Dutch traders.',
    ),
    'isandlwana': (
        'An assegai has been thrust into the belly of the nation.',
        'Ketchwayo, king of the Zulu, on his own losses that day.',
    ),
    'adwa': (
        'Enemies have now come upon us to ruin our country and to change our religion. With the help of God I will not deliver my country to them.',
        'Menelik the Second, in his proclamation of mobilisation.',
    ),
    'congo-1960': (
        'We are proud of this struggle, of tears, of fire, and of blood, to the depths of our being, for it was a noble and just struggle.',
        'Patrice Lumumba.',
    ),
    'algiers': (
        'Goal: national independence, through the restoration of the sovereign, democratic and social Algerian state.',
        'Proclamation of the National Liberation Front.',
    ),
    'kigali': (
        'We wish to inform you that tomorrow we will be killed with our families.',
        'Seven pastors, in a letter asking the president of their church for help.',
    ),
    'botai': (
        'He paws in the valley, and rejoices in his strength. He mocks at fear, and is not affrighted; neither turns he back from the sword.',
        'The Book of Job, on the horse.',
    ),
    'byblos': (
        'The Phoenicians who came with Cadmus brought into Greece, among many other kinds of learning, the alphabet, which had been unknown before this to the Greeks.',
        'Herodotus. The Histories.',
    ),
    'jerusalem': (
        'Blessed are the meek, for they shall inherit the earth. Blessed are the peacemakers, for they shall be called the children of God.',
        'Jesus. The Sermon on the Mount.',
    ),
    'mecca': (
        'All mankind is from Adam and Eve. An Arab has no superiority over a non-Arab, nor a white over a black, except by piety and good action.',
        'Muhammad. The farewell sermon, as tradition preserves it.',
    ),
    'bamiyan': (
        'On the declivity of a mountain is placed a stone figure of Buddha, erect, in height a hundred and forty or fifty feet. Its golden hues sparkle on every side.',
        'Shwen-dzang, Chinese pilgrim.',
    ),
    'damascus': (
        'The mosque of Damascus is the fairest of any that the Muslims now hold, and nowhere is there collected a greater treasure.',
        'Al-Mukaddasi, geographer.',
    ),
    'bukhara': (
        'They came, they sapped, they burnt, they slew, they plundered and they departed.',
        'A survivor from Bukhara, as the historian Joovaynee recorded him.',
    ),
    'karakorum': (
        'Just as God gave different fingers to the hand, so has he given different ways to men.',
        'Mongkeh Khan, as William of Rubruck reports him.',
    ),
    'samarkand': (
        'The pursuit of knowledge is the duty of every Muslim man and woman.',
        "A saying of the Prophet, carved over the door of Ooloog Beg's college.",
    ),
    'israel-1948': (
        'We hereby declare the establishment of a Jewish state in the Land of Israel, to be known as the State of Israel.',
        'The Declaration of the fourteenth of May, read by David Ben-Gurion.',
    ),
    'baikonur': (
        'Off we go! I see Earth. It is so beautiful.',
        'Yuri Gagarin.',
    ),
    'thingvellir': (
        'With law shall our land be built up, but with lawlessness laid waste.',
        "Nyal's Saga.",
    ),
    'kyiv-988': (
        'We knew not whether we were in heaven or on earth. For on earth there is no such splendour or such beauty, and we are at a loss how to describe it.',
        'The envoys of Volodymyr, on the worship in Hagia Sophia.',
    ),
    'sagres': (
        'Through seas never before sailed.',
        'Luís de Camões. The Lusiads.',
    ),
    'frombork': (
        'In the middle of all sits the Sun enthroned. In this most beautiful temple, could we place this luminary in any better position from which he can illuminate the whole at once?',
        'Nicolaus Copernicus.',
    ),
    'amsterdam': (
        'In this great city, everyone but myself being engaged in trade, each is so attentive to his own profit that I could live here all my life without ever being noticed by anyone.',
        'René Descartes, in a letter from Amsterdam.',
    ),
    'vienna-1683': (
        'We came, we saw, God conquered.',
        'John Sobieski, king of Poland, to the pope.',
    ),
    'lisbon-1755': (
        "Come, ye philosophers, who cry, All's well, and contemplate this ruin of a world.",
        'Voltaire. Poem on the Lisbon Disaster.',
    ),
    'waterloo': (
        'It has been a damned nice thing: the nearest run thing you ever saw in your life.',
        'The Duke of Wellington, the next day.',
    ),
    'geneva-1864': (
        'Would it not be possible, in time of peace and quiet, to form relief societies for the purpose of having care given to the wounded in wartime?',
        'Henry Dunant. A Memory of Solferino.',
    ),
    'bern-1905': (
        'The distinction between past, present and future is only a stubbornly persistent illusion.',
        'Albert Einstein.',
    ),
    'gdansk-1980': (
        'Acceptance of free trade unions, independent of the Communist Party and of employers.',
        "The first of the strikers' twenty-one demands.",
    ),
    'chernobyl': (
        'The nuclear meltdown at Chernobyl was perhaps the real cause of the collapse of the Soviet Union.',
        'Mikhail Gorbachev, twenty years later.',
    ),
    'rapa-nui': (
        'These stone figures caused us to be filled with wonder, for we could not understand how people destitute of heavy timber, and of stout cordage, had been able to erect them.',
        'Jacob Roggeveen, Dutch captain.',
    ),
    'porto-seguro': (
        'The land is so favoured that, if it were rightly cultivated, it would yield everything.',
        'Pero Vaz de Caminha, in a letter to the king of Portugal.',
    ),
    'santo-domingo': (
        'Tell me, by what right or justice do you hold these Indians in such cruel and horrible servitude? Are they not men? Do they not have rational souls?',
        'Antonio de Montesinos.',
    ),
    'potosi': (
        'A mouth of hell, into which a great mass of people enter every year, and are sacrificed by the greed of the Spaniards to their god.',
        'Domingo de Santo Tomás, Dominican friar.',
    ),
    'quebec': (
        'I searched for a place suitable for our settlement, but I could find none more convenient or better situated than the point of Quebec, which was covered with nut trees.',
        'Samuel de Champlain.',
    ),
    'ipiranga': (
        'Independence or death!',
        'Pedro the First.',
    ),
    'galapagos': (
        'Both in space and time, we seem to be brought somewhat near to that great fact, that mystery of mysteries, the first appearance of new beings on this earth.',
        'Charles Darwin.',
    ),
    'panama': (
        'I took the Canal Zone and let Congress debate; and while the debate goes on, the canal does also.',
        'Theodore Roosevelt.',
    ),
    'havana-1962': (
        'We and you ought not now to pull on the ends of the rope in which you have tied the knot of war, because the more the two of us pull, the tighter that knot will be tied.',
        'Nikita Khrushchev, in a letter to President Kennedy.',
    ),
    'santiago-1973': (
        'Much sooner than later, the great avenues will open again, through which free men will pass to build a better society.',
        'Salvador Allende, in his last broadcast.',
    ),
    'angkor': (
        'These are the monuments that have caused merchants from overseas to speak so often of Cambodia, the rich and noble.',
        'Joe Dah-gwan, Chinese envoy.',
    ),
    'sukhothai': (
        'In the time of King Ramkamhaeng, this land of Sukotai is thriving. There is fish in the water, and rice in the fields. The lord of the realm does not levy toll on his subjects.',
        'The Ramkamhaeng inscription.',
    ),
    'melaka': (
        'Whoever is lord of Malacca has his hand on the throat of Venice.',
        'Tomé Pires, Portuguese apothecary, who lived there.',
    ),
    'mactan': (
        'They killed our mirror, our light, our comfort, and our true guide.',
        'Antonio Pigafetta, who was wounded beside him.',
    ),
    'sydney': (
        'The finest harbour in the world, in which a thousand sail of the line may ride in the most perfect security.',
        'Captain Arthur Phillip, the first governor.',
    ),
    'waitangi': (
        'We are now one people.',
        'William Hobson, to each chief as he signed.',
    ),
    'south-pole': (
        'Great God! This is an awful place, and terrible enough for us to have laboured to it without the reward of priority.',
        'Robert Falcon Scott, in his diary.',
    ),
    'hanoi-1945': (
        'Vietnam has the right to be a free and independent country, and in fact it is so already.',
        'Ho Chi Minh.',
    ),
    'karachi-1947': (
        'You are free; you are free to go to your temples, you are free to go to your mosques or to any other place of worship in this State of Pakistan.',
        'Muhammad Ali Jinnah.',
    ),
    'singapore-1965': (
        'For me, it is a moment of anguish. All my life, my whole adult life, I have believed in merger and unity of the two territories.',
        'Lee Kwan Yoo.',
    ),
    'dhaka-1971': (
        'The struggle this time is the struggle for our emancipation. The struggle this time is the struggle for independence.',
        'Sheikh Mujibur Rahman.',
    ),
    'saigon-1975': (
        'You cannot give up what you do not have.',
        'Colonel Bui Tin, to the president who offered to hand over power.',
    ),
    'canberra-2008': (
        'For the pain, suffering and hurt of these stolen generations, their descendants and for their families left behind, we say sorry.',
        'Kevin Rudd, prime minister.',
    ),
}


def option(name: str, default: str) -> str:
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def main() -> None:
    if len(sys.argv) < 2 or sys.argv[1].startswith('--'):
        raise SystemExit(__doc__)
    models = pathlib.Path(sys.argv[1])
    voice = option('--voice', VOICE)
    out = pathlib.Path(option('--out', str(OUT)))
    out.mkdir(parents=True, exist_ok=True)
    kokoro = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))

    def speak(text: str, wav: pathlib.Path) -> None:
        samples, rate = kokoro.create(text, voice=voice, speed=PACE, lang='en-gb')
        soundfile.write(str(wav), samples, rate)

    with tempfile.TemporaryDirectory() as tmp:
        quote_wav, by_wav = pathlib.Path(tmp) / 'quote.wav', pathlib.Path(tmp) / 'by.wav'
        for event_id, (quote, by) in LINES.items():
            path = out / f'{event_id}.mp3'
            if path.exists() and '--all' not in sys.argv:
                continue
            speak(quote, quote_wav)
            speak(by, by_wav)
            # a short lead-in, the quote, a breath, then its author
            subprocess.run(
                ['ffmpeg', '-v', 'error', '-y', '-i', str(quote_wav), '-i', str(by_wav),
                 '-filter_complex',
                 f'[0]adelay=250,apad=pad_dur=0.9[q];[q][1]concat=n=2:v=0:a=1,apad=pad_dur=0.5,{WARMTH}',
                 '-ar', '44100', '-ac', '1', '-b:a', '80k', str(path)],
                check=True,
            )
            print('wrote', path.name)


main()
