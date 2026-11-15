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
