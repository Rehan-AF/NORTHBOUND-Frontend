'use client';

import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Heart, BookOpen, MapPin, Sparkles, Music, Coffee, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { useBooking } from './providers/BookingProvider';
import { useLanguage } from './providers/LanguageProvider';

interface CulturalSectionProps {
  language?: 'en' | 'zh';
  onBook?: (tourId: string, tourTitle: string) => void;
}

interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
}

interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
}

export default function CulturalSection({ language: propLanguage, onBook }: CulturalSectionProps = {}) {
  const { openBookingModal } = useBooking();
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [expandedItineraryDay, setExpandedItineraryDay] = useState<number | null>(1);
  const [likes, setLikes] = useState<Record<string, number>>({
    'cherry-blossom': 342,
    'navroz-gb': 289,
    'silk-road-echoes': 412
  });
  const [likedList, setLikedList] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = likedList[id];
    setLikedList({ ...likedList, [id]: !isLiked });
    setLikes({
      ...likes,
      [id]: isLiked ? likes[id] - 1 : likes[id] + 1
    });
  };

  const handleShare = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: title,
        text: language === 'zh'
          ? `在西北探索频道阅读关于巴基斯坦北部丰富民俗的精彩解读！`
          : `Read this breathtaking cultural essay about Northern Pakistan by Northbound Tours!`,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(language === 'zh' ? "精彩链接已复制到您的剪贴板！" : "Article link successfully copied to clipboard!");
    }
  };

  // English Copy Block
  const enContent = {
    hero: {
      badge: "Living Heritage of the High Himalayas",
      title: "Ancient Roots, Silent Peaks",
      tagline: "Explore the living cultures, music, and seasonal rhythms of Gilgit-Baltistan on meticulously conducted, respectful, and sustainable adventures led by native historians."
    },
    tourCard: {
      tag: "10-Day Immersive Expedition",
      title: "Heritage & Horizons: The Ultimate Hunza & Skardu Cultural Tour",
      desc: "An unparalleled cultural pilgrimage across the roof of the world. Connect with hereditary valley guardians, trace defensive fortresses, and experience the warmth of indigenous Balti and Hunza hospitality.",
      difficulty: "Easy to Moderate",
      altitudeDetail: "Max Altitude: 2,500m (Karimabad) & 2,230m (Skardu) — Excellent Acclimatization",
      price: "$1,580",
      originalPrice: "$1,850",
      bookBtn: "Secure This Itinerary",
      highlightsTitle: "Exclusive Tour Highlights",
      highlights: [
        "Private VIP tours of the UNESCO-listed Baltit Fort & Altit Fort with curatorial guides",
        "Overnight stays at the grand historic Shigar Fort Estate, an architectural wonder of Baltistan",
        "Sunset reflection walks by the legendary, azure Kachura Lake (Shangrila Resort)",
        "Exclusive private chamber concerts of Rubab and Sururnai music by the elders of Hunza Music School",
        "Culinary masterclasses exploring heirloom grains, fresh apricot oil, and traditional Diram Pitti dishes"
      ],
      itineraryTitle: "Expedition Itinerary Breakdown",
      expandHint: "Click days to reveal tactical mountain routes & historic contexts"
    },
    blog: {
      badge: "The Cultural Chronicle",
      title: "Sagas of the Valley",
      desc: "Behind the vertical mountain walls lies some of the world's most vibrant and preserved cultural traditions. Dive into the sensory archives of Gilgit-Baltistan."
    },
    newsletter: {
      title: "Join the Adventure Chronicle",
      desc: "Receive seasonal dispatches of regional safety updates, weather windows, and cultural alerts direct from Gilgit.",
      placeholder: "Your personal email...",
      btn: "Subscribe for Advisories",
      successAlert: "Warm greetings! You are now subscribed to the Northbound sustainable bulletin."
    }
  };

  // Chinese Copy Block
  const zhContent = {
    hero: {
      badge: "高海拔喜马拉雅活态人文精神",
      title: "古老树根，静谧雪峰",
      tagline: "在当地原住民学者与史学向导的倾心带领下，探索巴尔蒂斯坦深谷中流淌千载的民俗仪式、古老器乐与四季轮转，践行可持续人文生态探索。"
    },
    tourCard: {
      tag: "10日人文极智深度定制线",
      title: "遗珍与视界：罕萨与斯卡杜终极人文探索之旅",
      desc: "一趟名副其实的世界屋脊精神朝圣。您将亲密对话罕萨王室家族掌故、抚摸古老土库堡垒的斑驳石墙，并深度融入巴尔蒂与胡扎原住民淳朴、长寿的山地生活哲学。",
      difficulty: "轻松 / 适应良好",
      altitudeDetail: "最高海拔：2,500米（罕萨）与2,230米（斯卡杜）— 极低身体负荷，极佳睡眠适应",
      price: "$1,580",
      originalPrice: "$1,850",
      bookBtn: "立即锁定行程席位",
      highlightsTitle: "行程尊享人文独家体验",
      highlights: [
        "联合国教科文组织(UNESCO)登榜名构：巴尔蒂特、阿尔蒂特古堡特邀副馆长专享中文私密讲解",
        "入眠于数百载恢弘之希加尔老堡垒（皇家精品度假村），对话喜马拉雅与藏式石木结构营造精粹",
        "日落黄昏时分，于静谧的卡丘拉圣湖（Shangrila度假区）畔漫步，抓拍雪山倒影之空灵寂静",
        "专场私密音乐沙龙：由罕萨民俗音乐学校继承人，当场演奏濒临失传的古典鲁巴琴与苏尔奈木笛",
        "高山秘境厨房私塾：跟胡扎老婆婆学习压榨百年杏仁油，动手捂制象征新生与春分的‘迪拉姆·皮蒂’"
      ],
      itineraryTitle: "极简日行路书详情 (10 Days)",
      expandHint: "点击每日日程，展开查看详细的高山行军轨迹与历史文化底蕴"
    },
    blog: {
      badge: "喀喇昆仑文化档案馆",
      title: "深谷里的东方萨迦",
      desc: "在耸立千仞的雪山裂缝之下，生生不息地延绵着全球最神奇、最完整的原住民生活仪式。阅读由一线向导发回的文字特写。"
    },
    newsletter: {
      title: "加入北部防线通讯计划",
      desc: "每半月接收由我们斯卡杜总部测定的高山天气红线、军警通行政策调整以及原住民传统节日活动前瞻。",
      placeholder: "您的收件邮箱...",
      btn: "接收专业特快情报",
      successAlert: "远征快报注册成功！西北探索感谢您的加入，愿大山常伴您的探索。"
    }
  };

  const currentText = language === 'zh' ? zhContent : enContent;

  // 10 Day detailed Itinerary
  const itineraryData: ItineraryDay[] = [
    {
      day: 1,
      title: language === 'zh' ? "降落斯卡杜：走进巴尔蒂石雕与藏传佛教的回响" : "Skardu Gateway: Tibetan Backdrops & Indus Sands",
      location: "Skardu (2,230m)",
      description: language === 'zh'
        ? "降落斯卡杜机场，迎面而来的是干燥凉爽的高原冷空气。迎宾越野车将把您接送往市区。下午游览宏伟的卡尔波乔古堡(Kharpocho Fort)，俯瞰咆哮崩流的印度河，并造访卡尔加岩石释迦摩尼石刻(Kargah Style Rock Reliefs)，探索巴尔蒂斯坦与青藏高原早期紧密的地缘文化碰撞。"
        : "Land in Skardu, arriving in an amphitheater of massive gray peaks. Board high-clearance private vehicles. After check-in, scale the historical paths to Kharpocho Fort, perched dramatically over the roaring Indus River loop, and gain introductory briefings on Skardu’s deep cultural links to Tibet."
    },
    {
      day: 2,
      title: language === 'zh' ? "梦幻希加尔：大堡垒中的巴尔蒂民居美学与杏林采摘" : "The Magic of Shigar: Woodcarving Legacies & Royal Estuary",
      location: "Shigar Valley",
      description: language === 'zh'
        ? "驱车驶入风景如画的希加尔皇家河谷，两旁是浩瀚无垠的冷高山沙丘。参观希加尔大堡垒(Shigar Fort)，这座由古巴尔蒂王室建于17世纪的名构混融了拉达克木雕与克什米尔回字纹。晚间将入住由阿迦汗文化基金会精心修复的希加尔王府酒店，在雪山杏林香气中沉入黑夜。"
        : "Drive across high-altitude cold deserts to Shigar Valley. Explore the restored 400-year-old Shigar Fort Estate, an architectural wonder blending Kashmiri craftsmanship with Tibetan mud-and-stone architecture. Stay at this spectacular palace property and dine on organic orchards crops beneath the stars."
    },
    {
      day: 3,
      title: language === 'zh' ? "古老清真寺的呼唤：700年恰克昌木营造与高山冷泉" : "Dwellings of Faith: 700-Year Chaqchan Wooden Sanctuary",
      location: "Khaplu Valley",
      description: language === 'zh'
        ? "深入哈普鲁河谷，瞻仰拥有逾700年历史的恰克昌清真寺(Chaqchan Mosque)。它是本地区最古老的伊斯兰教建筑，其通体未用一根铁钉，纯靠雪松木榫卯合龙，飞檐和几何格栅散发着藏式精美。在当地学者指引下体悟山地伊斯兰教苏菲派的神秘修行历程。"
        : "Journey to remote Khaplu Valley. Marvel at Chaqchan Mosque, a 700-year-old timber masterpiece constructed entirely of interlocking cedar beams without iron screws. Tour its multi-tiered pagoda roof and talk directly to village caretakers of Sufi mountain mysticism."
    },
    {
      day: 4,
      title: language === 'zh' ? "镜面圣湖：下卡丘拉湖的晨雾散步与神学传说" : "Mirrors of Eternity: Upper & Lower Kachura Azure Reserves",
      location: "Kachura Lake",
      description: language === 'zh'
        ? "前往令人窒息的卡丘拉双湖。上午在茂密的温带果树下漫步，静观碧绿见底的下卡丘拉湖(Shangrila Resort)，它宛如一颗遗落在高原悬崖下的碧玉。拜会当地德高望重的藏药和高龄老人，围坐在红陶火炉边倾听他们讲述在寒冷雪原上流传千年的神奇神话传说。"
        : "Venture to the crystalline Kachura Lakes. Walk along Upper Kachura's wild, untouched shores where trout swim in glacial runoff, then check into Shangrila Resort. Share evening tea in the gardens with elderly tea masters who recall timeless Balti legends of the mountain gods."
    },
    {
      day: 5,
      title: language === 'zh' ? "丝路壮行：跨越印度河峡谷奔袭罕萨 করিমাবাদ" : "The Great Highway: Traversing Indus Gorges to Karimabad",
      location: "Karimabad, Hunza (2,500m)",
      description: language === 'zh'
        ? "挥别斯卡杜，沿着陡峭壮美、直插云霄的喀喇昆仑公路(KKH)向西飞驰。沿途停靠三山交汇点，亲眼见证兴都库什、喜马拉雅和喀喇昆仑在此撞击。傍晚时分，当雪山之王夏依博纳峰(Rakaposhi)在车窗外燃起万丈晚霞，我们顺利驶入长寿之乡——罕萨谷 Karimabad。"
        : "Embark on an epic traverse along the Karakoram Highway (KKH). Witness the towering junction where the Hindu Kush, Himalaya, and Karakoram systems converge. Watch the massive, snowy shield of Rakaposhi (7,788m) glow gold during sunset as you arrive in Karimabad."
    },
    {
      day: 6,
      title: language === 'zh' ? "权力之巅的对话：巴尔蒂特古堡与罕萨王室兴衰" : "Citadels of Authority: UNESCO Baltit & Altit Guard Towers",
      location: "Karimabad CITADEL",
      description: language === 'zh'
        ? "全天探索 Karimabad 人文心脏。在古堡常驻中文讲解员陪同下，踏入悬挂于高岩上的巴尔蒂特古堡(Baltit Fort)，研究历代罕萨米尔(Mir)王冠、丝绸之路古兵器。下午踏访更险峻的阿尔蒂特古堡(Altit Fort)，俯瞰下方的深渊悬崖。在古街区浅尝罕萨核桃蛋糕。"
        : "Ascend to Baltit Fort, a UNESCO-listed palace commanding panoramic views of Karimabad. Guided by a native historical archivist, decipher its century-old tapestries and weaponry. Later, scale Altit Fort overlooking the sheer drop of the valley, and relax in the royal orchards below."
    },
    {
      day: 7,
      title: language === 'zh' ? "濒危器乐拯救：专享山地乐理演出与神之舞蹈" : "Echoes of the Shaman: Private Soundscapes & Mountain Soli",
      location: "Duiker Hillside",
      description: language === 'zh'
        ? "上午驱车直上加冕台 Duiker，360度饱览Rakaposhi、Golden Peak等群山胜景。下午特约罕萨原住青年，举办小型濒临灭绝器乐沙龙，聆听达当鼓(Dadang)与达曼琴(Dammal)演奏的清亮野性之音，一探古老的罕萨“萨满”神祇舞蹈在现代社会的变迁。"
        : "Rise early for a majestic sunrise above eleven mountain crests from Duiker. In the afternoon, partake in a private, acoustic private concert showcasing the high-tempo rhythms of traditional Dadang (drums) and Dammal, learning how ancient instruments trace back to Central Asia."
    },
    {
      day: 8,
      title: language === 'zh' ? "堰塞湖传奇：阿特巴德湖乘船与过水隧道人文地变" : "Emerald and Steel: Navigating Attabad Lake & Hussein Bridge",
      location: "Attabad Lake",
      description: language === 'zh'
        ? "前往2020年因山体滑坡而形成的深碧色阿特巴德堰塞湖(Attabad Lake)。我们登上私家木船游弋于极度鲜艳的翡翠湖面上。下午继续探访险绝的胡塞尼吊桥(Hussaini Bridge)，极小心的步过悬空的木板，与守桥的当地村民喝茶。在帕苏落日熔金的圆锥山峰下，享用烤山地鳟鱼。"
        : "Float across the stunning emerald turquoise expanse of Attabad Lake. Formed in 2010 by a geological shift, a boat cruise provides perspective on the communities' high resilience. Later, test your equilibrium at Hussaini Bridge and catch golden light reflecting on Passu Cathedral Cones."
    },
    {
      day: 9,
      title: language === 'zh' ? "世界之巅的邮政：红其拉甫4693米边防极高点朝圣" : "Roof of the Continent: Journeying to Khunjerab Frontier",
      location: "Khunjerab Pass (4,693m)",
      description: language === 'zh'
        ? "今日经历重磅高海拔冲击。我们将驱车一路爬升至中巴边境红其拉甫山口(Khunjerab Pass)，这里建有世界上海拔最高的实体银行ATM与高海拔邮局。我们将在皑皑白雪中俯拍高原野牦牛，感知千百年来古丝绸之路商队为了自由和生计，无畏跨越天堑的傲人胆识。"
        : "Drive into Karakoram National Park up to Khunjerab Pass bordering China. Standing at 4,693 meters, see the snow-choked border gate and yaks roaming the meadows. Reflect on ancient silk-route caravans who traversed these icy passes on horseback century after century. Return to Karimabad."
    },
    {
      day: 10,
      title: language === 'zh' ? "再见大山：飞回首都与巴国最后的丝路集市搜奇" : "Faded Shadows: Sky Route to Capital & Farewell Souvenirs",
      location: "Islamabad Outwards",
      description: language === 'zh'
        ? "驱车至吉尔吉特机场，搭乘险峻的观景雪山航班飞回伊斯兰堡。午后走进伊斯兰堡古老的贝纳齐尔集市，采购极好的喜马拉雅玫瑰盐、红玛瑙和罕萨手工羊毛围巾，当晚携一生的震撼与回忆踏上返程归国的国际航班。"
        : "Transfer to Gilgit for your panoramic flight back to Islamabad. Spend the afternoon exploring local handicraft bazaars, sorting through premium raw onyx, hand-rolled mountain caps, and high-quality apricot shell oil. Board late evening international flights homeward."
    }
  ];

  // Detailed Blog Database
  const blogArticles: BlogArticle[] = [
    {
      id: 'cherry-blossom',
      title: language === 'zh'
        ? "花开与神之祝福：深入探索罕萨河谷樱花祭的世界级浪漫"
        : "Blossoms and Blessings: Experiencing the Hunza Cherry Blossom Festival",
      category: language === 'zh' ? "春分花蕾季 & 可持续美学" : "Springtime & Botany",
      date: language === 'zh' ? "2026年3月28日" : "March 28, 2026",
      readTime: language === 'zh' ? "7 分钟精读" : "7 min read",
      image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=800&q=80",
      author: {
        name: language === 'zh' ? "谢里夫·阿拉姆" : "Sherif Alam",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        role: language === 'zh' ? "自然学家 & 民俗学者" : "Naturalist & Folklore Scholar"
      },
      excerpt: language === 'zh'
        ? "当严冬的寒霜从喀喇昆仑的悬崖峭壁上消退，罕萨河谷迎来了一年里最神奇的苏醒。数十万株白如雪、粉如霞的樱桃花、杏花在深邃的大裂谷中狂野绽放，和冷峻漆黑的巨石雪山撞色。这是一场关乎神灵守护与春播祈福的绝美活态盛宴..."
        : "As winter recedes from the massive rock corridors of Baltistan, Hunza welcomes a mesmerizing transformation. Millions of apricot and cherry blossoms bloom in delicate pinks and whites, contrasting against the dark granite walls. Discover the ancient rituals celebrating agrarian renewal.",
      content: language === 'zh'
        ? `当西伯利亚的料峭寒风最终在Rakaposhi巨大的冰雪盾牌前退却，巴尔基斯坦和吉尔吉特-巴尔蒂斯坦的悬崖之间就会发生一件不可思议的奇迹：整个深渊般的罕萨谷会在短短一周内苏醒，化身成一汪在雪山荒原中肆意起伏的淡粉色海洋。

这就是举世闻名的“罕萨春雪花海”。对长寿健谈的罕萨原住民（Hunzai）而言，杏花与樱桃花的盛开绝不仅是一幅纯粹供相机采风的静态自然画卷，而是一场由古老王室世袭保留至今的社会性祈福盛典。

### 1. 冰川下的第一抹亮粉
罕萨的春天是从河谷底部的低海拔村落（如Altit和Ganish）开始泛起红晕，然后以每日约100米垂直海拔的速度，缓慢而坚定地向 Karimabad、Duiker 高地乃至更偏远的帕苏锥形峰（Passu Cones）底部涌动。
当您站在历史悠久的阿尔蒂特果园中，风轻轻一吹，粉白色的花瓣如雨般落下，落入历经千年的坎儿井引来的清澈冰裂泉水中。空气里弥漫着泥土复苏的芬芳、柴火烘焙杏仁糕点的微甜，以及远处夏依博纳峰冰川风捎来的纯净凉意。

### 2. “米尔”的古老麦粒典礼
在历代罕萨统治者“米尔(Mir)”的册封历史中，樱花与杏花的首次合围宣告着漫长冬季食物紧缺时期的彻底结束。在 Karimabad，人们会抬出用藏银雕花的古老法器，将去年的最后麦粒在由洁净雪泉熬煎而成的古法大铁锅中炒出焦香，分发给前来的旅者与村民。
这一仪式被称为“春耕麦福”，寄托着村民们对高山神明庇护、免于夏季泥石流侵袭的深切期盼。

### 3. 给摄影者的光影路线图
*   **最佳时段:** 每年 3 月中旬至 4 月中旬。此时高空能见度极高，无云遮挡。
*   **机位攻略:** 强烈推荐清晨 5:40 蹲取 **Duiker 观景台**。清晨的金色第一缕逆光穿透飘忽不定的河谷晨雾，会把 Karimabad 梯田中千百株樱树的边缘勾勒出一道通透的光晕，而背景则是幽蓝色、冷酷威严的 Ultar Sar 双子峰。
*   **生态守则:** 罕萨人将这些果树视若生命。绝不要为了拍摄短视频摇晃树干制造花瓣雨，也请尊重当地妇女的意愿，在举起镜头前，先微笑着用当地博鲁沙斯基语(Burushaski)说一声友善的‘阿萨拉姆·阿拉库姆’。`
        : `When the biting Siberian currents finally lose their grip against the immense icy shield of Rakaposhi, progress returns to the steep vertical terraces of Karimabad in a breathtaking display: Hunza transforms into a delicate, billowing sea of blush pink and bone white blossoms.

This is the cherry and apricot blossom season of Northern Pakistan. To the people of Hunza, this stunning transition is not merely a visual spectacle for photographers, but a sacred, living celebration of life, agricultural endurance, and spiritual blessings.

### 1. The Vertical Pink Wave
Spring in Hunza behaves like a slow-burning fuse lit at the valley basin. It begins in mid-March in the lower, warmer hamlets of Ganish and Altit, creeping upward at around 100 meters of elevation per day until it paints Karimabad, Duiker, and finally the stark base of the Passu Cones in late April.
Walking through the 900-year-old Altit orchard as a gentle mountain breeze rustles the branches brings a flurry of pastel petals falling into ancient stone aqueducts fed by pure glacial meltwater. The air is remarkably sweet, smelling of warming moss, apricot wood fire, and mountain air.

### 2. Agrarian Blessings
In the feudal era, the Mir (King) of Hunza officially declared the start of spring by hosting the "Sowing Ceremony." Village elders gathered representing diverse clans, throwing toasted barley grains into copper vats while playing the reed pipe. The blossom signifies survival — a triumph over the long winters when food reserves were critically low. 
Today, the tradition continues. Households open their courtyards, serving sweet walnut cake and salted butter tea to neighbors and dry-season travelers alike, reinforcing the strong communal security that defines mountain life.

### 3. Photographic Masterclass Tips
*   **Optimal Window:** March 18 to April 15. The atmosphere is clear, devoid of summer dust, offering peerless contrast.
*   **Dawning Glare:** Seek out Duiker Hillside at 6:00 AM. As dawn breaks, shoot back-lit compositions. The light will pass through the delicate, translucent white petals, creating an ethereal glow against the pitch-black backdrop of the Ultar Peak system.
*   **Sustainable Conduct:** Never shake branches to induce temporary artificial petals rains. Always request verbal permission before taking close portraits of local farmers tending to their private terraced soils.`
    },
    {
      id: 'navroz-gb',
      title: language === 'zh'
        ? "高山上的诺鲁孜节：迎新年的宗教舞蹈、手绘彩蛋与春分春宴"
        : "Navroz in the Mountains: Welcoming the New Year in Gilgit-Baltistan",
      category: language === 'zh' ? "传统民俗与社区纽带" : "Heritage & Rituals",
      date: language === 'zh' ? "2026年3月21日" : "March 21, 2026",
      readTime: language === 'zh' ? "6 分钟精读" : "6 min read",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80",
      author: {
        name: language === 'zh' ? "阿米娜·巴尔蒂" : "Amina Balti",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        role: language === 'zh' ? "非物质文化遗产保管员" : "Intangible Heritage Guardian"
      },
      excerpt: language === 'zh'
        ? "每逢3月21日春分，喀喇昆仑大裂谷深处的村民就会穿上洁白隆重的棉袍，点燃松脂。这就是‘诺鲁孜节(Navroz)’，原住民们的古老波斯新年。孩子们在古老院子里玩着彩色手绘鸡蛋，老人们则精细制作需要熬煮24小时之久的‘迪拉姆·皮蒂’..."
        : "On March 21st, corresponding with the solar equinox, mountain high passes echo with massive copper drums. This is Navroz, the centuries-old Persian New Year rooted in Gilgit-Baltistan history. Experience the community meals, playful hand-painted egg fights, and the incredible warmth of alpine hospitality.",
      content: language === 'zh'
        ? `在巴基斯坦伊斯兰堡生活的人可能只是将 3 月 21 日当作普通的春分。但是在海拔更高的吉尔吉特-巴尔蒂斯坦(GB)，这一天是神圣、欢腾、万家灯火通明的“诺鲁孜节 (Navroz)”——即高山原住民们的波斯新年。

这是一个跨越了部族宗教分歧、让全体高地人民手拉手在松柏烟雾中翩翩起舞的节日，寓意社区的新生、岁月的恩慈。

### 1. 舌尖上的春分：迪拉姆·皮蒂 (Diram Pitti)
如果你在诺鲁孜节期间走进一户卡里姆阿巴德的普通石造民居，首先扑鼻而来的绝对是杏仁柴火烟气和一种独特的糯米焦糖芳香。这就是诺鲁孜节不可或缺的灵魂主食——**Diram Pitti**。
这道工艺极繁、需要主妇们提前数周准备的古法美食，选用发芽的小麦粒在清凉高山地下室里静置催熟，研磨成粉，完全不添加一点白糖，依靠小麦自身糖化反应，加入珍贵的野生杏核油脂，在铸铁厚锅里小火熬煮近20小时，色泽呈深焦糖红。舀一勺放入嘴里，温热黏糯，带来无与伦比的天然生命热量。

### 2. 炫目的彩蛋与高山马球赛
对孩子们而言，诺鲁孜节的主战场是“手绘彩蛋大战”。在前几天的深夜，母亲们会采集高山红茶、郁金香根和紫甘蓝，作为天然染料，把煮熟的土鸡蛋染成五彩斑斓的底色，再用纤细的针尖在其上雕刻出喀喇昆仑的雪花纹、山羊角图案。
到了白天，全村的孩子会齐聚在古石桥下，进行“斗蛋游戏”——两蛋相碰，蛋壳未碎者即为胜出，赢得对方的鸡蛋。而成年男子则会备好高大威猛的高山骏马，不带马鞍，在乱石密布的草场上举行一场充盈了肾上腺素的无鞍马球挑战。

### 3. 敬畏自然的绿色火光
暮色低垂，罕萨和希加尔的每座露台上都会点燃由山地松脂(Isband)扎成的火把。带着药草清香的白烟飘散在空中，村民们在火光四周手拉手跳起世代相袭的长寿舞(Long-life dance)。
人们相信，这种烟雾能净化去年的寒冷与厄运，将崭新、肥沃、温暖的春季绿意带回大山怀抱。这不仅是对历史的缅怀，更是一项教导山地子孙世代敬畏自然、守望相助的可持续人文生存守则。`
        : `While urban Pakistan marks March 21st as a standard calendar equinox, Gilgit-Baltistan recognizes this day as something far grander: the dawn of Navroz — the ancient Persian New Year, preserved for centuries in high-altitude mountain sanctuaries.

It is a season where political and sectarian divides evaporate under fragrant curls of wild rue smoke, replaced by warm embraces, tribal circle dancing, and shared traditional platters.

### 1. The Heritage Savior: Diram Pitti
Walk inside any dry-stone Hunza home on Navroz dawn, and your senses will immediately be enveloped by a rich, deeply caramelized aroma. This is the scent of **Diram Pitti**, the historic, deeply honored culinary soul of the festival.
This labor-intensive dish requires home cooks to sprout heirloom wheat grains inside dark stone cellars for weeks. The sweet, enzyme-rich malt is ground, mixed with pure mountain spring water, and slow-stewed alongside native wild apricot kernel oil in giant iron cauldrons for over 15 hours. No sugar is ever added — its profound sweetness is entirely self-generated by natural grain saccharification. To take a warm bite of Diram Pitti is to consume the pure, sweet energy of alpine earth.

### 2. Egg Skirmishes & Wild Horse Polo
For mountain children, the highpoint of Navroz is the colorful hand-painted egg duels. Using wild forest onion skins, saffron stems, and violet crocus leaves, mothers dye organic eggs in rich organic hues. Children then gather by ancient stonewalls to engage in "egg-tapping" gauntlets — the holder of the last unshattered egg conquers the rest.
Concurrently, the adult horsemen of Gilgit prepare for the "Free-Style Polo Match." Stripped of modern saddles and rules, teams from Nagar and Hunza race across rocky clay pitches at breakneck speeds, keeping alive the Silk Road's cavalry heritage.

### 3. Rites of the Hearth & Pine Smoke
As night blankets the Karakoram valleys, dry-juniper fires are ignited upon historic stone terraces. The aromatic, piney smoke, known locally as Isband, is wafted over children, livestock, and doorways to cleanse homes of winter's stale frost and negative energies.
Standing under a dome of stars as a golden ring of firelights snakes its way down Karimabad's hills, the elders join hands, performing slow, rhythmic traditional dances. It is a stunning, living demonstration of ecological harmony, teaching every mountain generation that humanity is but a minor guest in these towering vertical sanctuaries.`
    },
    {
      id: 'silk-road-echoes',
      title: language === 'zh'
        ? "丝绸之路的回响：罕萨经典收割祭、神牛春犁与消失的高山器乐"
        : "Echoes of the Silk Road: Traditional Festivals and Music of Hunza",
      category: language === 'zh' ? "高山音律 & 绝迹非遗" : "Musicology & History",
      date: language === 'zh' ? "2026年6月10日" : "June 10, 2026",
      readTime: language === 'zh' ? "5 分钟精读" : "5 min read",
      image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80",
      author: {
        name: language === 'zh' ? "卡里姆·罕萨库特" : "Karim Hunzakoot",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        role: language === 'zh' ? "民族音乐学家 & 丝路历史学者" : "Ethnomusicologist & Silk Road Historian"
      },
      excerpt: language === 'zh'
        ? "喀喇昆仑的音响是一个秘密。在丝绸之路驼铃远逝的今天，古拉尼收割祭(Ginani)、神牛春犁祭(Bopfau)依然保留着。罕萨最后的两位八旬高山乐师用一生守护着‘达当鼓’与‘达曼琴’，这些音调曾被用作古长途商队的雪崩报警器..."
        : "The sonic landscape of the Karakorams is a beautiful, fragile secret. Learn about Ginani (harvest) and Bopfau (oxen sowing) festivals, and the rare Hunzakoot instruments like the dadang and dammal. Meet the elder masters keeping these ancient Silk Road rhythms alive.",
      content: language === 'zh'
        ? `丝绸之路的历史并不是一叠发黄的纸张，而是一首飘荡在罕萨大河谷冰川风里的嘹亮高山牧歌。

在这里，历经中亚商旅、波斯帝国与藏地文明的交融磨砺，诞生了全球最奇特、却又处于极度濒危状态之中的高山“器乐萨满文化”。

### 1. 神牛春犁祭 (Bopfau) 与金黄麦穗
每年初夏，当高山冰雪融化，罕萨人就会迎来庄严的一天。村里的圣人们会选出一头毛色纯黑的壮健母牛，将其角上涂抹满新鲜羊奶和香油，套上雕花的双木犁，带上花环。这一天就是“神牛春犁祭(Bopfau)”。
只有等神牛在 Karimabad 皇家梯田上踩下第一踩春泥，普通农户才能开启自家耕作。而在麦穗金黄的六月，**古拉尼(Ginani)收割祭** 随之到来。家家户户会剪下第一束麦穗在松柏烟熏中烘烤干瘪，配上浓稠的酸奶，由家中最长者亲自喂入晚辈的嘴中。

### 2. 震撼生死的双重音浪：达当 (Dadang) 与达曼 (Dammal)
罕萨音乐最勾魂摄魄的部分，来自于乐手们急促、粗犷得能引发高山积雪回响的双头大木鼓**达当鼓(Dadang)** 以及由一大一小、贴有山羊生皮的陶制或铁制双鼓**达曼琴(Dammal)**。
*   **达当鼓 (Dadang):** 象征生命跳动的重音，使用坚硬的桑木掏空，由高海拔猎人手工击打，声音低沉具有极强穿透力。在古代，这种沉闷低昂的声音会顺着岩壁传出数公里，充当暴风雪或敌军入侵预警。
*   **达曼琴 (Dammal):** 象征奔腾不息的溪流。配合尖锐悠扬的**苏尔奈笛(Sururnai)**——一种类似于唢呐的双簧古管乐器，吹奏出的曲调高亢孤拔，仿佛飞掠过帕苏 Cones 的雄鹰。

### 3. 八旬老人与最后一代琴生
今天，因为数字广播和资本文化的冲击，懂古老雅尔扎(Yarsha)宫廷乐理的罕萨老人已寥若晨星。我们支持的罕萨民间音乐学校，正在不遗余力地记录这些乐谱。
西北探索坚定承诺，我们每一次接待定制的人文探索，都会邀请学校八十高龄的老匠师进行专场古典音律展演，并将接待所得的 15% 毫无保留地捐赠给这个濒临失传的高山乐典基金，让那震人心魄的丝路民歌在巍峨挺拔万载的 Rakaposhi 雪峰之下，继续回荡。`
        : `The history of the Silk Road is not a collection of dust-covered parchments, but a living, soaring melody carried by the glacial drafts through the Hunza Valley.

Here, at the crossroad of Tibetan caravans, Persian travelers, and Central Asian traders, lies a unique — yet critically endangered — sonic heritage. Meet the ancient rhythms of Ginani, the sacred winds of the Sururnai flute, and the master drummers keeping high-altitude acoustic folklore alive.

### 1. Oxen Sowing & Ginani Harvest Rituals
Agrarian life in these rugged corridors depends on synchronous cooperation. Each spring, Karimabad celebrates the century-old **Bopfau** festival (first sowing). The community selects a strong black bull, rubbing pure ghee and goat's milk on its horns before strapping a carved wooden spade yoke to its neck. No common household may plow their land until the Mir performs this ancestral first groove.
In mid-summer, when the terraced wheat crop turns amber-gold, the valley joins for the festive **Ginani** harvest. High families cut the first ears of ripe wheat, roasting them in cedar incense drafts, before combining them with fresh yogurt to feed the household's youngest kids, wishing them long lives.

### 2. Sagas of Wood & Hide: Dadang & Dammal
The raw, primal power of Hunzaland folk music resides in its physical pairing of percussion:
*   **The Dadang:** A colossal, double-headed cylindrical wood drum carved from old mulberry heartwood. Hit with thick wild olive sticks, its deep thud can resonate along deep granite gorges for five miles. In feudal centuries, distinct Dadang beats served as early-warning sirens for impending rock-avalanches.
*   **The Dammal:** A pair of small, hemispherical clay-and-hide kettledrums beaten with thin willow switches. Together with the metallic, high-octane screech of the **Sururnai** (a double-reed oboe), they deliver a rapid, dizzying musical storm that mirrors the dramatic vertical rise of the landscape.

### 3. The Quest for Preservation
Today, only a handful of senior octogenarian musicians in Baltistan retain memory of the ancient court ensembles and shamanic melodies.
At Northbound Tours, we actively combat this cultural evaporation. Every single cultural itinerary we coordinate features a private chamber concert performed directly by the masters. Furthermore, 15% of our cultural bookings revenue is directly channeled to the Local Alpine Music Preservation Fund, insuring that the magnificent, roaring echoes of the Silk Route continue to echo beneath the eternal walls of Rakaposhi for generations to come.`
    }
  ];

  const getDayNumberSuffix = (day: number) => {
    if (day === 1) return 'st';
    if (day === 2) return 'nd';
    if (day === 3) return 'rd';
    return 'th';
  };

  const activeArticle = blogArticles.find(a => a.id === selectedArticleId);

  return (
    <div className="py-16 bg-slate-50 min-h-screen text-slate-800" id="cultural-portal-root">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 1: HEADER & IMMERSIVE HERO */}
        <div className="relative rounded-3xl overflow-hidden bg-brand-green text-white py-20 px-8 md:px-16 shadow-2xl mb-16 border border-white/10">
          <div className="absolute inset-0 bg-cover bg-center brightness-[0.25]" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80')` }} />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center space-x-1.5 bg-brand-apricot text-slate-950 px-3.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest">
              <Sparkles className="h-3 w-3 text-slate-950 animate-pulse" />
              <span>{currentText.hero.badge}</span>
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-none tracking-tight">
              {currentText.hero.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans max-w-2xl font-light">
              {currentText.hero.tagline}
            </p>
          </div>
        </div>

        {/* SECTION 2: THE TOUR PACKAGE COMPONENT */}
        <div id="cultural-tour-showcase" className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full">
              <img 
                src="https://plus.unsplash.com/premium_photo-1726833616244-d5a50a0fcd7c?q=80&w=695&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Altlit and Baltit Fort Overview" 
                className="absolute inset-0 h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-6 left-6 bg-brand-green text-white font-mono font-black text-[10px] uppercase py-1 px-3.5 tracking-widest rounded-full">
                {language === 'zh' ? '可持续人文线路认证' : 'Sustainable Heritage Certified'}
              </div>
              <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
                <span className="font-mono text-xs text-brand-apricot block uppercase font-bold tracking-widest">
                  {currentText.tourCard.tag}
                </span>
                <h3 className="font-display font-black text-xl md:text-2xl leading-tight">
                  Heritage & Horizons
                </h3>
                <p className="text-xs text-slate-200 font-sans font-light">
                  {language === 'zh' ? "全面融合罕萨本地器乐、巴尔蒂皇家宫廷驻足与圣湖洗礼之旅" : "Sovereign architectural tours, Shashi music, and private fort curation."}
                </p>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 p-8 md:p-10 space-y-8 flex flex-col justify-between">
              
              {/* Header and description */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-brand-apricot uppercase tracking-widest bg-brand-apricot-light px-3 py-1 rounded-md inline-block font-mono">
                  {language === 'zh' ? "10天 / 9晚 · 罕萨与斯卡杜双星遗钻" : "10 Days / 9 Nights · Double Valley Sovereign Itinerary"}
                </span>
                <h2 className="font-display font-black text-2xl md:text-3xl text-brand-green leading-snug">
                  {currentText.tourCard.title}
                </h2>
                <p className="text-slate-650 text-sm leading-relaxed font-sans font-normal">
                  {currentText.tourCard.desc}
                </p>

                {/* Badges Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs font-sans">
                  <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <div className="h-5 w-5 rounded bg-brand-green-light text-brand-green flex items-center justify-center font-bold text-[10px]">
                      A
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{language === 'zh' ? '难度级别' : 'Difficulty'}</p>
                      <p className="text-[10px] text-slate-500">{currentText.tourCard.difficulty}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Clock className="h-5 w-5 text-brand-apricot shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">{language === 'zh' ? '海拔安全' : 'Altitude Secure'}</p>
                      <p className="text-[10px] text-slate-500">{language === 'zh' ? '全程低海拔，优良睡眠' : 'Gentle heights, peerless rest'}</p>
                    </div>
                  </div>
                </div>
                <p className="text-[10px] font-mono text-emerald-750 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                  {currentText.tourCard.altitudeDetail}
                </p>
              </div>

              {/* Highlights Panel */}
              <div className="space-y-3 bg-slate-50/50 p-6 rounded-2xl border border-slate-100 font-sans">
                <h4 className="font-display font-extrabold text-sm uppercase tracking-wide text-brand-green flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-brand-apricot" />
                  <span>{currentText.tourCard.highlightsTitle}</span>
                </h4>
                <ul className="text-xs text-slate-650 space-y-2.5">
                  {currentText.tourCard.highlights.map((hlt, idx) => (
                    <li key={idx} className="flex items-start space-x-2 leading-relaxed">
                      <Check className="h-4 w-4 text-brand-green mt-0.5 shrink-0 stroke-[3]" />
                      <span>{hlt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Final Transaction Controls */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">
                    {language === 'zh' ? '2026 探险特许全包价格 / 位' : 'Guaranteed 2026 All-Inclusive Rate'}
                  </span>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="font-display font-black text-3xl text-brand-green">
                      {currentText.tourCard.price}
                    </span>
                    <span className="text-sm text-slate-400 line-through font-mono font-medium">
                      {currentText.tourCard.originalPrice}
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-brand-apricot">
                      SAVE 15%
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleBook('heritage-horizons', 'Heritage & Horizons: Hunza & Skardu Cultural Expedition')}
                  id="heritage-horizons-book-now-btn"
                  className="custom-button-action px-8 py-3.5 rounded-xl bg-brand-apricot hover:bg-brand-apricot-dark text-slate-950 font-display font-extrabold text-sm tracking-wide shadow-lg hover:shadow-brand-apricot/20 transition-all cursor-pointer flex items-center space-x-2 w-full sm:w-auto justify-center active:scale-95"
                >
                  <Calendar className="h-4 w-4 text-slate-950" />
                  <span>{currentText.tourCard.bookBtn}</span>
                </button>
              </div>

            </div>
          </div>

          {/* INTERNAL TRIP路书 DETAILED DAILY ROUTE ACCORDION */}
          <div className="border-t border-slate-100 bg-slate-50/50 p-6 sm:p-8 font-sans">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-black text-lg text-brand-green flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-brand-apricot" />
                  <span>{currentText.tourCard.itineraryTitle}</span>
                </h3>
                <p className="text-xs text-slate-400">
                  {currentText.tourCard.expandHint}
                </p>
              </div>
            </div>

            {/* Accordion roster */}
            <div className="space-y-2.5">
              {itineraryData.map((route) => {
                const isExpanded = expandedItineraryDay === route.day;
                return (
                  <div 
                    key={route.day} 
                    className={`bg-white rounded-xl border transition-all overflow-hidden ${
                      isExpanded 
                        ? 'border-brand-green/30 shadow-md ring-1 ring-brand-green/5' 
                        : 'border-slate-150 hover:border-slate-300'
                    }`}
                  >
                    {/* Header trigger */}
                    <button
                      onClick={() => setExpandedItineraryDay(isExpanded ? null : route.day)}
                      id={`itinerary-day-trigger-${route.day}`}
                      className="w-full px-5 py-4 flex items-center justify-between font-sans text-left focus:outline-none cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-800">
                          {route.day}
                        </span>
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-brand-apricot block">
                            {language === 'zh' ? `第 ${route.day} 天` : `Day ${route.day}${getDayNumberSuffix(route.day)}`}
                          </span>
                          <h4 className="font-display font-extrabold text-slate-800 text-sm md:text-base leading-snug line-clamp-1">
                            {route.title}
                          </h4>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 shrink-0">
                        <span className="hidden sm:inline-flex items-center space-x-1 text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span>{route.location}</span>
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-brand-green" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {/* Explanatory details content */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-5 pb-5 pt-1 border-t border-slate-100 bg-slate-50/50 space-y-3">
                            <div className="sm:hidden flex items-center space-x-1 text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded-md w-fit">
                              <MapPin className="h-3 w-3 text-slate-400" />
                              <span>{route.location}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-sans font-normal">
                              {route.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 3: DETAILED CULTURAL BLOGS COMPONENT GRID */}
        <div className="space-y-8" id="cultural-blogs-section">
          
          {/* Header titles */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block">
              {currentText.blog.badge}
            </span>
            <h2 className="font-display font-black text-3xl text-brand-green leading-snug">
              {currentText.blog.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
              {currentText.blog.desc}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {activeArticle ? (
              // FULL SCREEN INDEPENDENT DETAILED ARTICLE READER VIEW
              <motion.article
                key="active-reader"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto border border-slate-150 relative"
              >
                {/* Back controls bar */}
                <div className="px-6 py-4 border-b border-slate-100 bg-white sticky top-0 flex items-center justify-between z-20 font-sans">
                  <button
                    onClick={() => {
                      setSelectedArticleId(null);
                      const root = document.getElementById('cultural-blogs-section');
                      if (root) root.scrollIntoView({ behavior: 'smooth' });
                    }}
                    id="back-to-cultural-blogs-btn"
                    className="flex items-center space-x-2 text-slate-650 hover:text-brand-green font-display font-extrabold text-xs transition-all focus:outline-none cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{language === 'zh' ? '返回编年史清单' : 'Back to Chronicle List'}</span>
                  </button>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={(e) => handleLike(activeArticle.id, e)}
                      className="flex items-center space-x-1.5 text-xs text-slate-500 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Heart className={`h-4.5 w-4.5 ${likedList[activeArticle.id] ? 'fill-red-500 text-red-500' : ''}`} />
                      <span className="font-mono">{likes[activeArticle.id]}</span>
                    </button>
                    <button
                      onClick={(e) => handleShare(activeArticle.title, e)}
                      id="editorial-share-action"
                      className="flex items-center space-x-1.5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors text-xs font-semibold cursor-pointer"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>{language === 'zh' ? '分享' : 'Share'}</span>
                    </button>
                  </div>
                </div>

                {/* Cover Image banner */}
                <div className="relative h-96 w-full bg-slate-100">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 text-white max-w-3xl space-y-2">
                    <span className="bg-brand-apricot text-slate-950 py-1 px-3 rounded-md text-[10px] font-bold font-mono tracking-widest uppercase block w-fit">
                      {activeArticle.category}
                    </span>
                    <h1 className="font-display font-black text-2xl sm:text-3xl md:text-3xl leading-tight">
                      {activeArticle.title}
                    </h1>
                  </div>
                </div>

                {/* Article Writers metadata */}
                <div className="px-8 py-5 border-b border-slate-100 flex flex-wrap items-center justify-between text-slate-500 text-xs bg-slate-50/80 gap-4 font-sans">
                  <div className="flex items-center space-x-3">
                    <img
                      src={activeArticle.author.avatar}
                      alt={activeArticle.author.name}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-green/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-display font-semibold text-slate-800 block leading-tight text-sm">
                        {activeArticle.author.name}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-brand-green font-bold">
                        {activeArticle.author.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-xs font-mono">
                    <span className="flex items-center">
                      <Calendar className="h-3.8 w-3.8 text-slate-400 mr-1.5" />
                      {activeArticle.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3.8 w-3.8 text-slate-400 mr-1.5" />
                      {activeArticle.readTime}
                    </span>
                  </div>
                </div>

                {/* Editorial Body */}
                <div className="px-8 py-10 md:px-12 max-w-none font-sans">
                  <div className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans font-normal antialiased space-y-4">
                    {activeArticle.content}
                  </div>

                  {/* Closure block */}
                  <div className="border-t border-slate-100 pt-8 mt-10 flex flex-col md:flex-row items-center justify-between gap-6 font-sans">
                    <div className="flex items-center space-x-4">
                      <img
                        src={activeArticle.author.avatar}
                        alt={activeArticle.author.name}
                        className="h-12 w-12 rounded-2xl object-cover ring-2 ring-brand-green/25"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h5 className="font-display font-bold text-slate-800 text-xs sm:text-sm">
                          {language === 'zh' ? `撰稿人自述: ${activeArticle.author.name}` : `About ${activeArticle.author.name}`}
                        </h5>
                        <p className="text-xs text-slate-400 mt-1 max-w-md">
                          {language === 'zh' 
                            ? '我们秉持“原住民向导百分百雇佣”计划，作者系西北探索本地签约民俗向导与史学者，致力于保存巴北部喀喇昆仑、喜马拉雅两山人类活态文明。' 
                            : 'An indigenous historian and guide writing from our Skardu head office. Driven by ethical, community-preserving mountain travel.'}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedArticleId(null);
                        const root = document.getElementById('cultural-blogs-section');
                        if (root) root.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white hover:border-brand-green transition-all cursor-pointer"
                    >
                      {language === 'zh' ? '关闭文章阅读' : 'Close Chronicle'}
                    </button>
                  </div>
                </div>
              </motion.article>
            ) : (
              // GRID PRESENTATION UNDERNEATH
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
              >
                {blogArticles.map((art) => (
                  <motion.div
                    key={art.id}
                    onClick={() => {
                      setSelectedArticleId(art.id);
                      setTimeout(() => {
                        const rec = document.getElementById('cultural-blogs-section');
                        if (rec) rec.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    id={`art-card-${art.id}`}
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group cursor-pointer"
                  >
                    
                    {/* Cover image banner */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-4 left-4 bg-brand-green text-white rounded-full px-3 py-1 text-[9px] font-bold font-mono tracking-wider uppercase">
                        {art.category}
                      </span>
                    </div>

                    {/* Meta details */}
                    <div className="p-6 flex flex-col flex-grow font-sans">
                      <div className="flex items-center text-[10px] text-slate-400 font-mono space-x-3 mb-2">
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {art.readTime}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {art.date}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-sm md:text-base text-brand-green group-hover:text-brand-apricot transition-colors line-clamp-2 leading-snug mb-3 capitalize">
                        {art.title}
                      </h3>

                      <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed mb-6 flex-grow font-light">
                        {art.excerpt}
                      </p>

                      {/* Author card footer */}
                      <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                        <div className="flex items-center space-x-2">
                          <img
                            src={art.author.avatar}
                            alt={art.author.name}
                            className="h-7 w-7 rounded-full object-cover ring-2 ring-slate-100"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[10px] font-bold text-slate-700">
                            {art.author.name}
                          </span>
                        </div>

                        <span className="text-[10px] font-bold text-brand-green group-hover:text-brand-apricot transition-colors flex items-center gap-1">
                          <span>{language === 'zh' ? '读特写' : 'Read Essay'}</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>

                    </div>

                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* SECTION 4: ECO-FRIENDLY DISPATCH NEWSLETTER BOX */}
        <div className="bg-brand-green/95 text-white p-8 md:p-12 rounded-3xl max-w-4xl mx-auto shadow-2xl relative overflow-hidden mt-20 border border-white/10 font-sans">
          <div className="absolute top-0 right-0 h-40 w-40 bg-brand-apricot/10 rounded-full filter blur-xl -mr-16 -mt-16" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-7 space-y-2">
              <span className="text-[9px] font-bold text-brand-apricot uppercase tracking-widest block font-mono">
                {language === 'zh' ? '北部守望安全与生态线' : 'NORTHERN STANDARDS NETWORK'}
              </span>
              <h4 className="font-display font-black text-lg sm:text-xl leading-tight">
                {currentText.newsletter.title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                {currentText.newsletter.desc}
              </p>
            </div>

            <div className="md:col-span-5 flex items-center space-x-2 shrink-0">
              <input
                type="email"
                placeholder={currentText.newsletter.placeholder}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-white placeholder-slate-400 text-xs border border-white/15 focus:outline-none focus:ring-1 focus:ring-brand-apricot w-full"
              />
              <button
                onClick={() => alert(currentText.newsletter.successAlert)}
                className="bg-brand-apricot hover:bg-brand-apricot-dark text-slate-950 text-xs font-black px-5 py-2.5 rounded-xl transition-all font-display shrink-0 cursor-pointer active:scale-95"
              >
                {currentText.newsletter.btn}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
