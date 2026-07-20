'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Clock, Mountain, Calendar, ChevronRight, CheckCircle2, 
  Heart, AlertTriangle, ShieldCheck, Activity, MapPin, Sparkles, ExternalLink,
  SlidersHorizontal, RotateCcw
} from 'lucide-react';
import { Tour } from '../types';

import { useBooking } from './providers/BookingProvider';
import { useFavorites } from './providers/FavoritesProvider';
import { useLanguage } from './providers/LanguageProvider';
import { TOURS_DATA } from '@/data/toursData';

interface TrekkingSectionProps {
  language?: 'en' | 'zh';
  onBook?: (tourId: string, tourTitle: string) => void;
  onToggleFavorite?: (tour: Tour) => void;
  favorites?: Tour[];
  tours?: Tour[];
  onSelectTour?: (tour: Tour) => void;
}

export default function TrekkingSection({
  language: propLanguage,
  onBook,
  onToggleFavorite,
  favorites: propFavorites,
  tours: propTours,
  onSelectTour
}: TrekkingSectionProps = {}) {
  const { openBookingModal, openTourDetail } = useBooking();
  const { isFavorite: checkFavoriteHook, toggleFavorite } = useFavorites();
  const { language: contextLanguage } = useLanguage();

  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;
  const handleToggleFavorite = onToggleFavorite || toggleFavorite;
  const handleSelectTour = onSelectTour || openTourDetail;
  const allTours = propTours || TOURS_DATA;
  const [activeTab, setActiveTab] = useState<Record<string, 'overview' | 'itinerary' | 'altitude' | 'safety'>>({
    'rakaposhi-base-camp-trek': 'overview',
    'k2-concordia-trek-14': 'overview',
    'fairy-meadows-nanga-parbat-trek': 'overview',
    'rama-lake-meadows-astore': 'overview',
    'marsur-rock-hike': 'overview'
  });

  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Moderate' | 'Strenuous'>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | 'Hunza' | 'Skardu' | 'Astore/Diamer'>('All');

  const isZh = language === 'zh';

  const handleTabChange = (trekId: string, tab: 'overview' | 'itinerary' | 'altitude' | 'safety') => {
    setActiveTab(prev => ({ ...prev, [trekId]: tab }));
  };

  const copy = {
    header: {
      tag: isZh ? "极地高海拔探险系列" : "Premier High-Altitude Expeditions",
      title: isZh ? "众神漫步的殿堂：巴基斯坦五大经典传奇徒步" : "Walk Among Giants: Pakistan's 5 Iconic Trekking Expeditions",
      desc: isZh 
        ? "巴基斯坦北部不仅是雪峰的汇聚之地，更是全球越野健行者的圣地。我们为您精选5条殿堂级徒步路线，从轻松休闲的家庭高山湖步道，到惊险壮丽的垂直悬崖攀爬与极地冰川远征。配备全方位的安全保障，助您无忧探秘喀喇昆仑与喜马拉雅。"
        : "Northern Pakistan is the ultimate proving ground for alpine purists. Meticulously curated, our five flagship treks span from gentle pine lake family day hikes to gravity-defying cliffside ridges and legendary glacial expeditions, all backstopped by our gold-standard safety network."
    },
    safetyCard: {
      title: isZh ? "北行探险：无可妥协的安全保障体系" : "Northbound Expedition Safety Protocol",
      desc: isZh 
        ? "在空气稀薄的高海拔荒野，安全是由每一个细节堆砌而成的。我们的队伍配有高规格应急保障设备："
        : "At remote altitudes, safety is engineered, not assumed. Every single departure is backed by our rigorous wilderness protocol:",
      points: [
        isZh ? "随队携带双向高频卫星通讯（Garmin inReach），全天候实时追踪与救援响应。" : "Garmin inReach satellite trackers with 24/7 emergency dispatch.",
        isZh ? "配备高压便携式医用纯氧气瓶、专业血氧监测仪与创伤急救箱。" : "High-flow medical oxygen cylinders, pulse oximeters, and trauma kits.",
        isZh ? "由具备数十次喀喇昆仑峰攀登经验的本地高山向导及专业协作领队。" : "Certified local high-altitude guides with extensive Karakoram summits.",
        isZh ? "执行严格的多级水质净化过滤，每日提供精心搭配的高热量代谢膳食。" : "Multi-stage water purification and hot, nutrient-dense metabolic menus."
      ]
    },
    treks: [
      {
        id: 'rakaposhi-base-camp-trek',
        title: isZh ? "探寻雪山王后：拉卡波希大本营轻量徒步" : "Journey to the Queen of Mountains: Rakaposhi Base Camp Trek",
        location: isZh ? "吉尔吉特-巴尔蒂斯坦 · 罕萨/纳加尔" : "Nagar Valley, Hunza Region",
        duration: "5 Days / 4 Nights",
        difficulty: "Moderate",
        difficultyColor: "bg-amber-500 text-white",
        price: "$450",
        originalPrice: "$550",
        maxAltitude: "3,500m (Tagaphari Camp)",
        bestTime: isZh ? "6月 - 9月" : "June to September",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
        desc: isZh
          ? "这是一条极具性价比且风景震撼的轻量探险路线。从古朴的米纳平村庄出发，穿过松树林和漫山遍野的杏树梯田，直达巨大的米纳平冰川边缘，仰望落差高达五千米的拉卡波希雪白绝壁。"
          : "A stunning, highly accessible alpine classic. Starting from the orchard village of Minapin, you will climb through pristine cedar woodlands and emerald grazing pastures to sleep directly on the lateral moraine of Minapin Glacier, nested beneath the monumental 7,788m wall of Rakaposhi.",
        filterRegion: 'Hunza',
        filterDifficulty: 'Moderate',
        specs: {
          startPoint: isZh ? "米纳平村 (Minapin, 2,000m)" : "Minapin Village (2,000m)",
          trekType: isZh ? "高山草甸与冰川边缘徒步" : "Alpine Meadow & Moraine Hiking",
          avgDailyWalk: isZh ? "4 - 5 小时" : "4 - 5 Hours"
        },
        highlights: [
          isZh ? "置身塔加法里草甸，体验冰川与雪峰落差5000米的视觉震撼" : "Camp at Tagaphari meadows directly opposite the ice waves of Minapin Glacier",
          isZh ? "全景观赏拉卡波希峰（7,788米）和迪兰峰（7,266米）" : "Spectacular face-to-face sunrises over Rakaposhi (7,788m) and Diran Peak (7,266m)",
          isZh ? "深度领略纳加尔古村落的原生态樱桃与杏林田野" : "Uncover the pristine, non-commercial farming culture of Nagar's tribal communities",
          isZh ? "路线爬升均匀合理，是零经验徒步者进入高海拔的首选拉练" : "Perfect incremental physical climb, making it an excellent warm-up trek"
        ],
        itinerary: [
          { day: 1, title: isZh ? "吉尔吉特/罕萨 - 米纳平村" : "Gilgit/Karimabad to Minapin Village", desc: isZh ? "乘车前往纳加尔山谷的米纳平。进行装备安全检查，享受香甜果树下的特色瓦罕晚餐。" : "Drive to the orchard-filled village of Minapin in Nagar Valley. Meet your local guides, test gear, and rest in warm village lodges." },
          { day: 2, title: isZh ? "米纳平 - 哈帕昆绿地" : "Minapin to Hapakun Meadows", desc: isZh ? "徒步开始，在古老松林阴凉处穿行，攀登至水草丰美、鲜花盛开的哈帕昆草场（2,800米）。" : "Begin trekking up through shady pine canopy and natural water springs, emerging onto the high summer grazing pastures of Hapakun (2,800m)." },
          { day: 3, title: isZh ? "哈帕昆 - 塔加法里高地" : "Hapakun to Tagaphari Base Camp", desc: isZh ? "沿冰川侧碛斜度攀爬，直达塔加法里大本营（3,500米），这里正好处于拉卡波希雪白绝壁之下。" : "Trek along the sweeping moraine wall of Minapin Glacier. Establish high camp at Tagaphari (3,500m) next to glacial runoffs directly under Rakaposhi face." },
          { day: 4, title: isZh ? "塔加法里高脊探索" : "High Ridge Exploration", desc: isZh ? "徒步登上3800米的高山山脊，360度俯瞰迪兰峰和拉卡波希。下午由向导指导安全的冰川浅尝探索。" : "A breathtaking climb to the high lateral ridge (3,800m) for a 360-degree overlook of Diran and Rakaposhi’s shimmering north ice wall." },
          { day: 5, title: isZh ? "塔加法里 - 米纳平 - 罕萨" : "Descend to Minapin & Drive to Hunza", desc: isZh ? "顺原路轻松下撤至米纳平村，享用热气腾腾的家常庆功午宴。下午乘车前往罕萨主景区。" : "Descend safely back through pine woodland to Minapin village. Enjoy a hot organic feast, say goodbye to porters, and drive to Karimabad Hunza." }
        ],
        altitudePoints: [
          { label: "Minapin", elevation: 2000, day: "Day 1" },
          { label: "Hapakun", elevation: 2800, day: "Day 2" },
          { label: "Tagaphari", elevation: 3500, day: "Day 3" },
          { label: "Ridge Lookout", elevation: 3800, day: "Day 4" },
          { label: "Gilgit", elevation: 1500, day: "Day 5" }
        ],
        readiness: [
          { q: isZh ? "需要专业的攀登技术或绳索经验吗？" : "Do I need technical mountaineering skills?", a: isZh ? "不需要。此路线全部为清晰可见的土路或碎石路，只要身体健康、有普通健行习惯即可。" : "No. This is a non-technical trekking trail consisting of clear dirt paths and stony moraine. High-altitude fitness is required, but no technical climbing skills." },
          { q: isZh ? "高反发生的概率高吗？" : "What about Acute Mountain Sickness (AMS)?", a: isZh ? "由于大本营高度仅为3500米且在哈帕昆（2800米）过渡了一晚，高反发生率极低。我们会随队携带医用血氧仪。" : "With a moderate maximum altitude of 3,500m and an overnight acclimatization stop at 2,800m, AMS risks are minimal. We keep oximeters on site." }
        ]
      },
      {
        id: 'k2-concordia-trek-14',
        title: isZh ? "众神的宽广殿堂：K2 乔戈里峰与 Concordia 冰川远征" : "The Throne Room of the Mountain Gods: K2 Base Camp & Concordia Trek",
        location: isZh ? "喀喇昆仑核心区 · 斯卡杜/巴尔蒂斯坦" : "Karakoram Heart, Skardu Region",
        duration: "14 Days / 13 Nights",
        difficulty: "Strenuous",
        difficultyColor: "bg-red-600 text-white",
        price: "$2,450",
        originalPrice: "$2,800",
        maxAltitude: "5,100m (K2 Base Camp)",
        bestTime: isZh ? "6月中旬 - 9月初" : "June to September",
        image: "https://images.unsplash.com/photo-1549880181-56a44cf8a4a1?auto=format&fit=crop&w=1200&q=80",
        desc: isZh
          ? "这属于地表终极的高空徒步圣地。您将沿波澜壮阔的巴尔托洛冰川逆流而上，穿行在巨石、裂隙与高耸入云的特朗戈巨塔之间，直至抵达三大八千米巨峰汇聚的冰雪圆形剧场——Concordia。"
          : "The legendary crown jewel of high-altitude trekking. Walk along the colossal Baltoro Glacier, navigating pristine moraines and iconic vertical granite spires like Trango Towers, until you emerge at Concordia—the majestic intersection where K2, Broad Peak, and Gasherbrum encircle you in 360-degree absolute grandeur.",
        filterRegion: 'Skardu',
        filterDifficulty: 'Strenuous',
        specs: {
          startPoint: isZh ? "阿斯科里村 (Askole, 3,000m)" : "Askole Village (3,000m)",
          trekType: isZh ? "极地冰川多日负重露营徒步" : "Multi-Day Glacial Wilderness Trek",
          avgDailyWalk: isZh ? "6 - 8 小时" : "6 - 8 Hours"
        },
        highlights: [
          isZh ? "亲临 Concordia，站在“众神宝座”中心环顾喀喇昆仑各大极峰" : "Stand at Concordia, the unique geological nexus of multiple 8,000m peaks",
          isZh ? "近距离直面地表最难攀登、雄伟如几何金字塔的 K2（8,611米）" : "Face K2 (8,611m), the legendary Savage Mountain, at close proximity",
          isZh ? "深度穿越巴尔托洛（Baltoro）与奥斯汀（Godwin-Austen）巨大冰川" : "Traverse the massive Baltoro and Godwin-Austen active glacier networks",
          isZh ? "享有高山随队大厨、宽敞穹顶餐厅帐、卫星追踪器等高标奢野露营配备" : "Luxury basecamp setup: geodesic dome dining tents, warm carpets, and hot shower bags"
        ],
        itinerary: [
          { day: 1, title: isZh ? "斯卡杜报到与战前动员" : "Skardu Arrival & Briefing", desc: isZh ? "抵达斯卡杜。在酒店接受详尽的高山安全宣贯，称重限制托运包，熟悉攀登保障设备。" : "Arrive in Skardu. Complete altitude safety orientation, calibrate gear, and enjoy a welcoming banquet overlooking the Indus river gorge." },
          { day: 2, title: isZh ? "硬核越野：斯卡杜 - 阿斯科里" : "Scenic 4x4 Jeep Ride to Askole", desc: isZh ? "乘四驱越野吉普一路穿越深邃峡谷和悬空吊桥，抵达阿斯科里前哨村庄（3,000米）。" : "Board legendary 4x4 mountain jeeps, winding past Shigar orchards and vertical shale cliffs to reach the isolated trailhead at Askole (3,000m)." },
          { day: 3, title: isZh ? "阿斯科里 - 卓拉营地" : "Trek to Jhola Camp", desc: isZh ? "正式徒步首日。跨越比亚福冰川末端，沿着狂野的布拉杜河行进，在沙地卓拉营地（3,200米）扎营。" : "Step out on the trail! Cross the roaring snout of Biafo Glacier, hiking along Braldu River valley to reach Jhola Sand Camp (3,200m)." },
          { day: 4, title: isZh ? "卓拉 - 派居绿洲" : "Jhola to Paiju Oasis", desc: isZh ? "道路起伏，喀喇昆仑高大白垩岩塔开始显现。下午入住绿意盎然的灌木林派居营地（3,450米）。" : "Trek steadily across rocky river terraces. Witness the giant granite forms of the Karakoram erupt on the skyline. Sleep at Paiju oasis (3,450m)." },
          { day: 5, title: isZh ? "派居高度适应与排险拉练" : "Paiju Rest & Altitude Drills", desc: isZh ? "强制休整与适应日。练习多层防寒保暖、高海拔呼吸技巧，聆听协作队员的传统巴尔蒂民歌。" : "A critical rest and safety drill day. Familiarize yourself with blood-oxygen checks, check your trekking boots, and join our local crew's traditional dancing festival." },
          { day: 6, title: isZh ? "踏上巴尔托洛巨型冰川 - 库布尔塞" : "Step onto Baltoro Glacier to Khoburtse", desc: isZh ? "踏上黑白相间的巴尔托洛冰川。穿过岩石碎石堆，仰望特朗戈巨塔，入住宿营点（3,930米）。" : "Ascend directly onto the terminal moraine of the colossal Baltoro Glacier. Hike surrounded by iconic gothic-like granite pillars to Khoburtse (3,930m)." },
          { day: 7, title: isZh ? "库布尔塞 - 厄尔杜卡斯绿洲" : "Khoburtse to Urdukas Meadow", desc: isZh ? "一小段陡峭攀爬至海拔4130米。这里是冰川之上的一片悬崖草地，可以居高临下看冰河奔流。" : "Climb steep rocky hillsides to Urdukas campsite (4,130m), a pristine hillside terrace featuring fresh springs and epic direct views of Trango Towers." },
          { day: 8, title: isZh ? "热量补充：厄尔杜卡斯 - 戈罗二号冰川营地" : "Urdukas to Goro II Glacier Camp", desc: isZh ? "踩在坚实的万年冰体上，绕过数十米高的冰塔林，当晚睡在巨大的冰体之上（4,350米）。" : "Hike directly on the main glacial highway. Pass spectacular white seracs and ice towers to establish tent camp on Goro II glacier ice (4,350m)." },
          { day: 9, title: isZh ? "抵达 Concordia 众神圆形剧场" : "Arrive at Concordia Nexus", desc: isZh ? "徒步前往Concordia（4,600米）。在金黄色晚霞里，亲眼见证K2如白金之冠般在眼前拔地而起。" : "A memorable hike to the legendary Concordia junction (4,600m). Enjoy 360-degree close-up views of K2, Broad Peak, and Gasherbrum IV." },
          { day: 10, title: isZh ? "圆梦之行：探访 K2 实际大本营" : "Excursion to K2 Base Camp", desc: isZh ? "徒步向北往返K2实际营地（5,100米）和吉尔基遇难登山者纪念碑。晚上返回Concordia。" : "A magnificent optional 10-hour return hike to K2 Base Camp (4,970m) and the poignant Gilkey Memorial. Return to Concordia under a sea of stars." },
          { day: 11, title: isZh ? "Concordia 下撤至厄尔杜卡斯" : "Descend to Urdukas Camp", desc: isZh ? "开始原路下撤，随着海拔降低，含氧量迅速升高，脚步明显感觉轻盈舒畅。" : "Pack and begin descending the Baltoro Glacier, feeling the welcome rush of oxygen as you drop back down to the grassy slopes of Urdukas." },
          { day: 12, title: isZh ? "厄尔杜卡斯 - 派居营地" : "Urdukas to Paiju Oasis", desc: isZh ? "大步下撤，回到气候温暖、植被繁茂的派居。可以享用团队备好的热水进行擦洗。" : "Continue descending off the hard ice back to the comfortable shrubs of Paiju. Rehydrate and enjoy fresh hot dishes prepared by our camp chef." },
          { day: 13, title: isZh ? "派居 - 阿斯科里前哨" : "Paiju back to Askole Outpost", desc: isZh ? "最后的徒步路段。返回文明世界第一站阿斯科里村，与辛劳的高山向导及马帮开篝火庆祝会。" : "Complete the final trekking leg back to Askole. Share gifts and hold an emotional celebration bonfire with your local Balti porters." },
          { day: 14, title: isZh ? "乘越野车返回斯卡杜 - 庆功宴" : "Jeep Ride back to Skardu & Farewell", desc: isZh ? "搭乘吉普车回到斯卡杜，洗去一身风尘。在精致酒廊举办颁发登顶证书仪式。" : "Drive back to Skardu in 4x4 jeeps. Wash off glacier dust with a hot shower, followed by an official ceremony with high-altitude trek completion certificates." }
        ],
        altitudePoints: [
          { label: "Skardu", elevation: 2230, day: "Day 1" },
          { label: "Askole", elevation: 3000, day: "Day 2" },
          { label: "Paiju", elevation: 3450, day: "Day 4" },
          { label: "Urdukas", elevation: 4130, day: "Day 7" },
          { label: "Concordia", elevation: 4600, day: "Day 9" },
          { label: "K2 Base", elevation: 5100, day: "Day 10" },
          { label: "Urdukas", elevation: 4130, day: "Day 11" },
          { label: "Skardu", elevation: 2230, day: "Day 14" }
        ],
        readiness: [
          { q: isZh ? "对体能和登山经验有何具体要求？" : "What is the physical training requirement?", a: isZh ? "属于高强度高海拔露营。建议出发前3-6个月进行规律耐力训练（负重爬楼梯、长跑）。需要熟练使用登山杖，能适应连续两周无移动信号的极地野营。" : "This is a strenuous multi-week glacial trek. You must be in excellent aerobic shape. Daily training (climbing stairs, loaded rucksacks, running) for 3-6 months prior is highly recommended." },
          { q: isZh ? "我们在冰川上睡在哪里？" : "Where do we sleep on the glacier?", a: isZh ? "我们统一提供优质抗暴风雪高山帐篷，并铺设防寒防潮双层充气地垫。营地中心设有大型穹顶防风餐厅帐，配有高山马帮随同运送物资。" : "We provide top-tier four-season mountaineering tents, heavy thermal foam mats, and high-loft down sleeping bags. A standing-height geodesic dome serves as our dining and social hub." }
        ]
      },
      {
        id: 'fairy-meadows-nanga-parbat-trek',
        title: isZh ? "童话圆形剧场：仙女草甸与南迦帕尔巴特大本营" : "The Fairytale Amphitheater: Fairy Meadows & Nanga Parbat Base Camp",
        location: isZh ? "吉尔吉特-巴尔蒂斯坦 · 戴米尔/阿斯托尔" : "Raikot Valley, Diamer Region",
        duration: "4 Days / 3 Nights",
        difficulty: "Moderate",
        difficultyColor: "bg-teal-500 text-white",
        price: "$390",
        originalPrice: "$480",
        maxAltitude: "3,967m (Nanga Parbat Base)",
        bestTime: isZh ? "5月 - 10月" : "May to October",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        desc: isZh
          ? "步入现实版的人间童话。仙女草甸是一片隐秘于雪山环抱中的翠绿高山牧场，坐落在世界第九高峰——南迦帕尔巴特峰（8,126米）壮丽的雷科特冰川绝壁之下。探险之旅始于令人肾上腺素飙升的悬崖越野吉普车体验，随后在郁郁葱葱的松林中徒步前往香气扑鼻的高山原木木屋。徒步至贝雅尔营地和大本营，近距离直面那面巍峨的“杀手之山”垂直冰壁。"
          : "Step into a living fairy tale. Fairy Meadows is a lush alpine green pasture situated directly beneath the sheer Raikot Face of Nanga Parbat (8,126m), the world's 9th highest peak. Your adventure starts with an adrenaline-filled, gravity-defying 4x4 jeep ride through the Indus River gorge, followed by a rewarding pine-scented trek to cosy wooden alpine cabins. Hike to Beyal Camp and Nanga Parbat Base Camp to witness the spectacular, massive wall of ice and rock of the 'Killer Mountain' up close.",
        filterRegion: 'Astore/Diamer',
        filterDifficulty: 'Moderate',
        specs: {
          startPoint: isZh ? "雷科特大桥 (Raikot Bridge, 1,400m)" : "Raikot Bridge (1,400m)",
          trekType: isZh ? "高山草甸与松林峡谷徒步" : "Alpine Meadows & Pine Forest Hiking",
          avgDailyWalk: isZh ? "3 - 5 小时" : "3 - 5 Hours"
        },
        highlights: [
          isZh ? "体验举世闻名、惊险绝伦的悬崖绝壁4x4越野吉普车路段" : "The legendary 4x4 cliffside jeep adventure, one of the world's most thrilling roads",
          isZh ? "入住带有柴火炉、饱览雪山全景的原生态香木高山木屋" : "Stay in cozy, rustic wooden log cabins featuring wood-burning stoves and tea patios",
          isZh ? "穿过贝雅尔营地的白桦林，直达南迦帕尔巴特峰高达4000米的垂直冰壁脚下" : "Trek through silver birch forests of Beyal Camp to stand at the foot of Nanga Parbat's 4,000m vertical ice face",
          isZh ? "在万籁俱寂的夜晚，仰望被璀璨星空与皎洁月光照亮的皑皑雪峰" : "Witness awe-inspiring starlit nights with Nanga Parbat's snowy peak illuminated by moonlight"
        ],
        itinerary: [
          { day: 1, title: isZh ? "雷科特桥 - 仙女草甸" : "Raikot Bridge to Fairy Meadows", desc: isZh ? "抵达雷科特大桥。体验震撼的悬崖越野吉普车至 Tato 村。随后在古老雪松松林中向上徒步约 2-3 小时，入住仙女草甸高山木屋（3,300米）。" : "Arrive at Raikot Bridge. Experience the spectacular, hair-raising 4x4 jeep adventure to Tato village. Trek 2-3 hours through fragrant pine forests to reach Fairy Meadows (3,300m)." },
          { day: 2, title: isZh ? "贝雅尔营地与南迦帕尔巴特大本营探索" : "Excursion to Beyal Camp & Base Camp", desc: isZh ? "沿着冰川侧碛穿过贝雅尔营地（3,500米）的静谧桦木林。精力充沛者可继续挺进至南迦帕尔巴特大本营（3,967米），享受迎面而来的冰川风暴。" : "Hike along the edge of the active Raikot Glacier to the tranquil birch forest of Beyal Camp (3,500m). Continue to Nanga Parbat Base Camp (3,967m) for a monolithic wall of ice." },
          { day: 3, title: isZh ? "仙女草甸自由漫步" : "Reflection Day at Fairy Meadows", desc: isZh ? "在草甸悠闲休整。在清晨静水中拍摄南迦帕尔巴特的绝美倒影。晚上围着柴火炉，与当地向导交流喜马拉雅山民的传奇故事。" : "Relax at the meadows. Capture early-morning reflections of Nanga Parbat in pristine alpine reflection pools. Enjoy a traditional campfire with stories from local Balti/Shina guides." },
          { day: 4, title: isZh ? "下撤 Tato 乘车返回" : "Trek Down & Return Drive", desc: isZh ? "轻松下撤至 Tato 村，重新搭乘四驱吉普回到雷科特桥。随后乘专车前往吉尔吉特或契拉斯休整。" : "Hike back down through cedar slopes to Tato village. Reboard your 4x4 jeeps back to Raikot Bridge, then drive onward to Gilgit or Chilas." }
        ],
        altitudePoints: [
          { label: "Raikot Bridge", elevation: 1400, day: "Day 1" },
          { label: "Tato Village", elevation: 2300, day: "Day 1" },
          { label: "Fairy Meadows", elevation: 3300, day: "Day 1" },
          { label: "Beyal Camp", elevation: 3500, day: "Day 2" },
          { label: "Nanga Parbat Base", elevation: 3967, day: "Day 2" },
          { label: "Fairy Meadows", elevation: 3300, day: "Day 3" },
          { label: "Raikot Bridge", elevation: 1400, day: "Day 4" }
        ],
        readiness: [
          { q: isZh ? "第一段的悬崖越野吉普车安全吗？" : "How challenging is the initial jeep ride?", a: isZh ? "这是一段极其刺激但高度职业化运营的路段，所有司机均隶属于雷科特本地合作社，拥有数千次往返经验。车辆限速极低，执行严苛的安全安检，确保有惊无险。" : "It is a thrilling, narrow mountain road managed strictly by experienced, certified local drivers of the Raikot cooperative. While heart-pounding, safety is strictly controlled with low speed limits and verified vehicle checks." },
          { q: isZh ? "对普通游客或家庭友好吗？" : "What is the hiking difficulty for families?", a: isZh ? "从塔托村到仙女草甸的徒步约需3小时，坡度较平缓。沿途可随时租用当地马匹，非常适合家庭度假或入门健行。" : "The trek from Tato to Fairy Meadows is easy to moderate, with a steady incline of 3 hours. Horses are readily available for rent locally if you or your children prefer to ride." }
        ]
      },
      {
        id: 'rama-lake-meadows-astore',
        title: isZh ? "翡翠秘境：拉玛高山湖与森林牧场小径" : "The Emerald Valley: Rama Lake & Meadows Trail",
        location: isZh ? "吉尔吉特-巴尔蒂斯坦 · 阿斯托尔山谷" : "Astore Valley Region",
        duration: "3 Days / 2 Nights",
        difficulty: "Easy",
        difficultyColor: "bg-emerald-500 text-white",
        price: "$290",
        originalPrice: "$350",
        maxAltitude: "3,400m (Rama Lake)",
        bestTime: isZh ? "6月 - 10月" : "June to October",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        desc: isZh
          ? "漫步在阿斯托尔深处幽静无瑕的绿色天堂。这是一条极其适合家庭与新手的轻健行路线。穿越巴基斯坦境内最茂密的冷杉、针叶与杜松古林，跨过清澈见底的冰川溪流，直达如翡翠般镶嵌在崇格拉雪山下的拉玛湖。湖水清莹、野花烂漫，在苍翠森林与雪峰金字塔的掩映下展现出难以言喻的超然宁静。"
          : "Wander through the untouched emerald serenity of Rama Valley in Astore. This family-friendly paradise guides you through some of Pakistan's thickest conifer and juniper pine forests, over crystal-clear glacial creeks, and up to the majestic, glacier-fed Rama Lake. Sitting quietly beneath the soaring walls of Chongra Peak (part of the Nanga Parbat massif), the lake's mirror-like waters offer a peaceful retreat from the rugged Karakoram highways.",
        filterRegion: 'Astore/Diamer',
        filterDifficulty: 'Easy',
        specs: {
          startPoint: isZh ? "阿斯托尔镇 (Astore Town, 2,300m)" : "Astore Town (2,300m)",
          trekType: isZh ? "松林灌木与高原冰川湖轻健行" : "Pine Forest & Alpine Meadow Lake Trail",
          avgDailyWalk: isZh ? "2 - 3 小时" : "2 - 3 Hours"
        },
        highlights: [
          isZh ? "徒步穿越阿斯托尔峡谷中遮天蔽日的百年雪松与香松古林" : "Hike through towering, scent-rich cedar and pine forests of the wild Astore Valley",
          isZh ? "探访海拔3400米处、颜色随阳光变换的深翠绿色拉玛冰川湖" : "Reach the vibrant, deep-cyan waters of glacier-fed Rama Lake at 3,400m",
          isZh ? "躺在山谷原木别墅的露台上，近距离直面崇格拉峰（6,448米）巍峨山体" : "Enjoy sweeping, unobstructed views of Chongra Peak (6,448m) directly from your valley resort",
          isZh ? "在野花漫山的高原牧场上，偶遇悠闲吃草的牦牛群与当地Shina牧民" : "Spot local shepherds grazing yaks and sheep in wildflower-strewn glacial meadows"
        ],
        itinerary: [
          { day: 1, title: isZh ? "阿斯托尔山谷 - 拉玛草甸" : "Astore Valley to Rama Meadows", desc: isZh ? "驱车穿过深邃的阿斯托尔大峡谷，盘山而上进入松林掩映的拉玛草甸。入住森林之中的高山舒适度假木屋。" : "Drive through the steep, narrow Astore gorge to Rama Meadows. Settle into a rustic high-mountain lodge surrounded by towering pine trees." },
          { day: 2, title: isZh ? "探访翡翠绿拉玛湖" : "Trek to Rama Lake & Glacial Moraine", desc: isZh ? "开始轻松愉快的徒步，穿越繁花似锦的高原湿地与溪流，约2小时抵达如绿色水晶般的拉玛湖（3,400米）。静享野餐，眺望崇格拉巨型雪壁。" : "A beautiful, easy 2-hour hike through wild meadows and stream crossings to Rama Lake (3,400m). Enjoy a picnic lunch by the emerald glacial water under Chongra Peak." },
          { day: 3, title: isZh ? "森林清晨漫步与启程" : "Forest Explorations & Departure", desc: isZh ? "清晨在弥漫着松香的森林中健行。享用营养丰盛的早餐后，驱车离开阿斯托尔，返回吉尔吉特或前往迪奥赛国家公园。" : "Take a morning nature walk through cedar woodlands. Depart Rama Meadows, driving back down to the Karakoram Highway or onward to Deosai Plains." }
        ],
        altitudePoints: [
          { label: "Astore", elevation: 2300, day: "Day 1" },
          { label: "Rama Meadows", elevation: 2900, day: "Day 1" },
          { label: "Rama Lake", elevation: 3400, day: "Day 2" },
          { label: "Meadows Loop", elevation: 3100, day: "Day 2" },
          { label: "Astore", elevation: 2300, day: "Day 3" }
        ],
        readiness: [
          { q: isZh ? "这条路线对小孩和老人合适吗？" : "Is this hike suitable for young children and elders?", a: isZh ? "非常合适！拉玛草甸的步道非常宽平缓，几乎没有陡峭上升。吉普车甚至能直接开到距离湖水极近的地方，体能较弱者也能轻松拥抱高山湖泊。" : "Yes! The trails around Rama Meadows are wide, gentle, and have minimal steep climbs. Jeeps can drive very close to the lake, allowing everyone to enjoy the scenery regardless of physical endurance." },
          { q: isZh ? "沿途的住宿条件如何？" : "What is the typical accommodation here?", a: isZh ? "我们为您安排拉玛草甸的高山景观度假木屋，配备私享卫浴、热水淋浴、充足的电暖气与精致的本地餐饮服务。" : "We provide a blend of scenic PTDC Alpine Cottages and comfortable private log lodges, ensuring hot running water, clean private bathrooms, and cozy heaters for the chilly mountain nights." }
        ]
      },
      {
        id: 'marsur-rock-hike',
        title: isZh ? "恶魔之舌：马苏尔悬空巨石垂直拉练" : "The Trolltunga of Pakistan: Marsur Rock Hike",
        location: isZh ? "吉尔吉特-巴尔蒂斯坦 · 斯卡杜胡塞纳巴德" : "Hussainabad, Skardu Region",
        duration: "1 Day / Steep Day Hike",
        difficulty: "Strenuous",
        difficultyColor: "bg-orange-500 text-white",
        price: "$150",
        originalPrice: "$200",
        maxAltitude: "3,800m (Marsur Rock)",
        bestTime: isZh ? "4月 - 11月" : "April to November",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
        desc: isZh
          ? "直面悬空于天地之间的极度震撼。从斯卡杜的胡塞纳巴德村开始，这趟陡峭陡急的单日拉练将带您登顶巴基斯坦版的“恶魔之舌”——马苏尔石（Marsur Rock），一处凌空探出数百米深渊的悬崖巨石。艰苦的陡峭攀登将换来绝无仅有的极致风景：俯瞰整个斯卡杜盆地的荒漠绿洲，印度河如碧绿丝带般在谷底沙丘间蜿蜒，四周是被狂风雕琢的巨型金字塔山体。"
          : "Stand suspended between earth and sky. Climbing steeply out of Hussainabad village in Skardu, the Marsur Rock Hike leads to Pakistan's legendary 'Trolltunga'—a gravity-defying, horizontal stone ledge jutting out into thin air. This strenuous single-day ascent rewards your grit with an absolute jaw-dropping, uninterrupted panorama of the Skardu Valley floor, the winding turquoise channels of the mighty Indus River, and the high-altitude cold deserts below, surrounded by naked, gargantuan Karakoram pyramids.",
        filterRegion: 'Skardu',
        filterDifficulty: 'Strenuous',
        specs: {
          startPoint: isZh ? "胡塞纳巴德村 (Hussainabad, 2,200m)" : "Hussainabad Village (2,200m)",
          trekType: isZh ? "垂直山脊峭壁极速攀爬" : "Steep Ridge Line Climb",
          avgDailyWalk: isZh ? "6 - 8 小时" : "6 - 8 Hours"
        },
        highlights: [
          isZh ? "站在举世闻名、凌空伸出的马苏尔悬崖岩石边缘，留下极具震撼力的照片" : "Stand on the world-famous, gravity-defying cliffside ledge of Marsur Rock for the ultimate photo",
          isZh ? "单日垂直爬升近1000米的硬核心肺挑战，攀登者的肾上腺素盛宴" : "A rewarding, high-intensity aerobic climb that scales 1,000 meters of pure elevation gain in one day",
          isZh ? "高空鸟瞰视角：冷艳奇诡的沙丘荒漠与印度河绿洲在谷底交织的异域景观" : "Stunning birds-eye perspectives of the Katpana Cold Desert meeting the turquoise Indus River",
          isZh ? "全程由斯卡杜本地资深高山向导护送，携带专业保护绳索，保障崖边拍摄安全" : "Accompanied by veteran Skardu guides with technical safety ropes for cliffside spots"
        ],
        itinerary: [
          { day: 1, title: isZh ? "胡塞纳巴德村 - 马苏尔悬崖 - 原路返回" : "Hussainabad Trailhead to Marsur Rock & Return", desc: isZh ? "清晨从斯卡杜出发前往胡塞纳巴德村口。开始沿着极具倾斜度的陡坡山脊向上攀爬，连续爬升 3.5 - 4 小时抵达马苏尔石（3,800米）。在安全绳索保护下进行悬崖摄影。下午饱览夕阳斜照斯卡杜盆地后，陡急下行3小时返回，享用丰盛的Balti传统烤肉晚餐。" : "Start early from Hussainabad village. Climb a steep mountain path for 3-4 hours, gaining 1,000m of elevation. Summit Marsur Rock, take incredible ledge photographs with safety line anchors, and descend safely for a hot Balti village lunch." }
        ],
        altitudePoints: [
          { label: "Skardu Town", elevation: 2200, day: "Start" },
          { label: "Hussainabad", elevation: 2300, day: "0 hr" },
          { label: "Midway Ridge", elevation: 3000, day: "2 hrs" },
          { label: "Marsur Rock", elevation: 3800, day: "4 hrs" },
          { label: "Hussainabad", elevation: 2300, day: "7 hrs" }
        ],
        readiness: [
          { q: isZh ? "站在马苏尔石上危险吗？" : "How dangerous is standing on Marsur Rock?", a: isZh ? "马苏尔巨石本身结构非常坚固，但其下方是落差数百米的悬崖峭壁，没有任何护栏。我们的向导会携带安全腰带与保护主绳。对于任何想要走上岩石拍照的游客，均会提供贴身安全牵引保护，严防高空跌落。" : "The ledge is solid granite and structurally sound, but there are sheer vertical drops of hundreds of meters with no guardrails. Our professional guides use safety harnesses and security ropes for anyone who wishes to step out onto the rock for photography. High caution is required." },
          { q: isZh ? "徒步道路状况如何？" : "What is the trail condition like?", a: isZh ? "全程为碎石和陡峭沙土山脊组成的连续爬坡，对膝盖和心肺耐力是一次不小的考验。建议穿着抓地性能极佳的登山鞋、携带双登山杖，并自备至少3升饮用水。" : "It is a continuous, steep uphill climb on gravel and sand ridges. You will experience significant leg fatigue and lung expansion. Sturdy hiking boots with excellent grip, trekking poles, and at least 3 liters of water per person are strictly mandatory." }
        ]
      }
    ]
  };

  // Dynamically filter treks based on user selection
  const filteredTreks = copy.treks.filter(trek => {
    const matchesDifficulty = difficultyFilter === 'All' || trek.filterDifficulty === difficultyFilter;
    const matchesRegion = regionFilter === 'All' || trek.filterRegion === regionFilter;
    return matchesDifficulty && matchesRegion;
  });

  const handleResetFilters = () => {
    setDifficultyFilter('All');
    setRegionFilter('All');
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen space-y-12 animate-fade-in" id="trekking-collection-root">
      
      {/* HEADER SECTION */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-apricot/10 border border-brand-apricot/20 text-[10px] font-bold text-brand-apricot uppercase tracking-widest font-mono">
            <Mountain className="h-3.5 w-3.5" />
            {copy.header.tag}
          </span>
          <h1 className="font-display font-black text-3xl md:text-5xl text-brand-green leading-tight tracking-tight">
            {copy.header.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
            {copy.header.desc}
          </p>
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 md:p-6 flex flex-col md:flex-row gap-5 items-center justify-between">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="p-2 bg-brand-green/10 rounded-xl text-brand-green">
              <SlidersHorizontal className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                {isZh ? "高级筛选" : "Filter Expeditions"}
              </span>
              <span className="text-[10px] text-slate-500 font-sans">
                {isZh ? `找到 ${filteredTreks.length} 个经典项目` : `Found ${filteredTreks.length} premium routes`}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center w-full md:w-auto md:justify-end">
            {/* Region Filter */}
            <div className="space-y-1 w-full sm:w-auto">
              <label className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
                {isZh ? "按地理区域" : "By Region"}
              </label>
              <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/50 text-xs font-mono">
                {(['All', 'Hunza', 'Skardu', 'Astore/Diamer'] as const).map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setRegionFilter(reg)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all text-center cursor-pointer text-[11px] ${
                      regionFilter === reg
                        ? 'bg-brand-green text-white shadow-md shadow-brand-green/10'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                    }`}
                  >
                    {isZh 
                      ? (reg === 'All' ? '全部' : reg === 'Hunza' ? '罕萨' : reg === 'Skardu' ? '斯卡杜' : '阿斯托尔')
                      : (reg === 'Astore/Diamer' ? 'Astore' : reg)}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="space-y-1 w-full sm:w-auto">
              <label className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
                {isZh ? "按挑战级别" : "By Difficulty"}
              </label>
              <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/50 text-xs font-mono">
                {(['All', 'Easy', 'Moderate', 'Strenuous'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficultyFilter(diff)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all text-center cursor-pointer text-[11px] ${
                      difficultyFilter === diff
                        ? 'bg-brand-green text-white shadow-md shadow-brand-green/10'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                    }`}
                  >
                    {isZh 
                      ? (diff === 'All' ? '全部' : diff === 'Easy' ? '轻松' : diff === 'Moderate' ? '中等' : '硬核')
                      : diff}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {filteredTreks.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10"
            >
              {filteredTreks.map((trek) => {
                const currentActiveTab = activeTab[trek.id] || 'overview';
                const matchedGlobalTour = allTours.find(t => t.id === trek.id);
                const isFav = matchedGlobalTour ? (propFavorites ? propFavorites.some(f => f.id === matchedGlobalTour.id) : checkFavoriteHook(matchedGlobalTour.id)) : false;

                return (
                  <motion.div
                    key={trek.id}
                    layoutId={`trek-card-layout-${trek.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-3xl border border-slate-100 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col h-full"
                    id={`trek-card-${trek.id}`}
                  >
                    {/* Visual Cover */}
                    <div className="relative h-64 md:h-72 overflow-hidden bg-slate-900 shrink-0">
                      <img
                        src={trek.image}
                        alt={trek.title}
                        className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                      
                      {/* Absolute metadata badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-brand-green text-white text-[10px] font-extrabold uppercase font-mono tracking-wider flex items-center gap-1.5 shadow-sm">
                          <Clock className="h-3 w-3 text-brand-apricot" />
                          {trek.duration}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-white text-[10px] font-extrabold uppercase font-mono tracking-wider shadow-sm ${trek.difficultyColor}`}>
                          {isZh 
                            ? (trek.difficulty === 'Easy' ? '轻度舒适' : trek.difficulty === 'Moderate' ? '中等挑战' : '极限硬核') 
                            : trek.difficulty}
                        </span>
                      </div>

                      <button
                        onClick={() => matchedGlobalTour && handleToggleFavorite(matchedGlobalTour)}
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white hover:text-red-500 transition-all cursor-pointer backdrop-blur-sm border border-white/10"
                        title={isZh ? "加入愿望清单" : "Add to Saved Treks"}
                      >
                        <Heart className={`h-4 w-4 transition-transform active:scale-125 ${isFav ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                      </button>

                      <div className="absolute bottom-4 left-4 right-4 space-y-1.5 text-white">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-brand-apricot font-extrabold tracking-wider uppercase bg-brand-apricot/10 border border-brand-apricot/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                          <MapPin className="h-3 w-3 text-brand-apricot" />
                          {trek.location}
                        </span>
                        <h3 className="font-display font-black text-lg md:text-xl leading-tight">
                          {trek.title}
                        </h3>
                      </div>
                    </div>

                    {/* Quick Info Grid Bar */}
                    <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50 py-3 text-center text-xs font-mono">
                      <div className="border-r border-slate-200/60">
                        <span className="text-[10px] text-slate-400 block font-sans font-medium">{isZh ? "最高海拔" : "Max Altitude"}</span>
                        <span className="font-bold text-slate-700">{trek.maxAltitude}</span>
                      </div>
                      <div className="border-r border-slate-200/60">
                        <span className="text-[10px] text-slate-400 block font-sans font-medium">{isZh ? "最佳季节" : "Best Season"}</span>
                        <span className="font-bold text-slate-700">{trek.bestTime}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-sans font-medium">{isZh ? "费用预算" : "Intro Price"}</span>
                        <span className="font-bold text-brand-green text-sm">{trek.price}</span>
                      </div>
                    </div>

                    {/* Interactive Navigation Tabs */}
                    <div className="flex border-b border-slate-100 text-xs text-slate-500 font-mono overflow-x-auto shrink-0 scrollbar-none">
                      {[
                        { id: 'overview', label: isZh ? "徒步概述" : "Highlights" },
                        { id: 'itinerary', label: isZh ? "行程时间" : "Timeline" },
                        { id: 'altitude', label: isZh ? "海拔曲线" : "Altitude Profile" },
                        { id: 'safety', label: isZh ? "准备须知" : "Safety & Prep" }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => handleTabChange(trek.id, tab.id as any)}
                          className={`flex-1 min-w-[90px] py-3.5 text-center font-bold tracking-tight border-b-2 transition-all cursor-pointer ${
                            currentActiveTab === tab.id
                              ? 'border-brand-green text-brand-green bg-brand-green/[0.02]'
                              : 'border-transparent hover:text-slate-800 hover:bg-slate-50/50'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Tab Window Content Container */}
                    <div className="p-6 flex-grow flex flex-col overflow-y-auto max-h-[360px] min-h-[280px] scrollbar-thin scrollbar-thumb-slate-200">
                      <AnimatePresence mode="wait">
                        
                        {/* TAB: OVERVIEW & SPECS */}
                        {currentActiveTab === 'overview' && (
                          <motion.div
                            key="overview"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4 flex-grow flex flex-col justify-between"
                          >
                            <div className="space-y-4">
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                                {trek.desc}
                              </p>

                              {/* Highlights bullet list */}
                              <div className="space-y-2 pt-1">
                                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                                  {isZh ? "探险核心亮点" : "Expedition Highlights"}
                                </h4>
                                <ul className="space-y-2">
                                  {trek.highlights.map((highlight, index) => (
                                    <li key={index} className="flex items-start space-x-2 text-xs text-slate-700 leading-normal">
                                      <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Specs Footer Badge Line */}
                            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-50 mt-4 text-[11px] text-slate-500 bg-slate-50/50 p-3 rounded-xl">
                              <div>
                                <span className="font-semibold block text-slate-400 font-sans mb-0.5">{isZh ? "集合地点" : "Start Point"}</span>
                                <span className="text-slate-700 font-semibold font-mono">{trek.specs.startPoint}</span>
                              </div>
                              <div>
                                <span className="font-semibold block text-slate-400 font-sans mb-0.5">{isZh ? "徒步类型" : "Trail Type"}</span>
                                <span className="text-slate-700 font-semibold font-sans">{trek.specs.trekType}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* TAB: TIMELINE ITINERARY */}
                        {currentActiveTab === 'itinerary' && (
                          <motion.div
                            key="itinerary"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4"
                          >
                            <div className="relative border-l-2 border-brand-green/20 pl-4 ml-2.5 py-1 space-y-6">
                              {trek.itinerary.map((item, idx) => (
                                <div key={idx} className="relative">
                                  {/* Glowing node point */}
                                  <span className="absolute -left-[27px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border-2 border-brand-green shadow-sm">
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
                                  </span>
                                  
                                  <div className="space-y-1">
                                    <span className="inline-block px-2 py-0.5 rounded bg-brand-green/10 text-[9px] font-black text-brand-green font-mono uppercase">
                                      {isZh ? `第 ${item.day} 天` : `Day ${item.day}`}
                                    </span>
                                    <h4 className="text-xs font-bold text-slate-800 font-sans leading-tight">
                                      {item.title}
                                    </h4>
                                    <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                                      {item.desc}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {/* TAB: ALTITUDE PROFILE */}
                        {currentActiveTab === 'altitude' && (
                          <motion.div
                            key="altitude"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-5"
                          >
                            <div className="bg-slate-900 rounded-2xl p-4 text-white space-y-4 relative overflow-hidden shadow-inner">
                              <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none" />
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold tracking-widest text-brand-apricot uppercase font-mono flex items-center gap-1.5">
                                  <Activity className="h-3.5 w-3.5 text-brand-apricot animate-pulse" />
                                  {isZh ? "高程剖面图" : "Elevation Curve"}
                                </span>
                                <span className="text-[10px] font-mono text-slate-400">Unit: Meters (m)</span>
                              </div>

                              {/* Beautiful SVG Altitude Slope Graph */}
                              <div className="h-32 w-full pt-4 relative">
                                <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                                  {/* Gradient definition */}
                                  <defs>
                                    <linearGradient id={`grad-${trek.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                                    </linearGradient>
                                  </defs>
                                  
                                  {/* Draw the path slope based on altitudePoints elevations scaled */}
                                  {(() => {
                                    const minE = 1000;
                                    const maxE = 5200;
                                    const pointsStr = trek.altitudePoints.map((pt, index) => {
                                      const x = (index / (trek.altitudePoints.length - 1)) * 100;
                                      const y = 35 - ((pt.elevation - minE) / (maxE - minE)) * 25;
                                      return `${x},${y}`;
                                    }).join(' ');

                                    return (
                                      <>
                                        {/* Fill Area */}
                                        <polygon
                                          points={`0,40 ${pointsStr} 100,40`}
                                          fill={`url(#grad-${trek.id})`}
                                        />
                                        {/* Slope Line */}
                                        <polyline
                                          fill="none"
                                          stroke="#ff9800"
                                          strokeWidth="1.5"
                                          points={pointsStr}
                                        />
                                        {/* Circle nodes */}
                                        {trek.altitudePoints.map((pt, idx) => {
                                          const x = (idx / (trek.altitudePoints.length - 1)) * 100;
                                          const y = 35 - ((pt.elevation - minE) / (maxE - minE)) * 25;
                                          return (
                                            <g key={idx}>
                                              <circle cx={x} cy={y} r="1.5" fill="#ffffff" stroke="#ff9800" strokeWidth="1" />
                                            </g>
                                          );
                                        })}
                                      </>
                                    );
                                  })()}
                                </svg>

                                {/* Axis Labels positioning */}
                                <div className="absolute inset-0 flex justify-between pointer-events-none px-1 text-[8px] font-mono text-slate-400">
                                  {trek.altitudePoints.map((pt, idx) => {
                                    const isExtremeLabel = idx === 0 || idx === trek.altitudePoints.length - 1 || pt.elevation === Math.max(...trek.altitudePoints.map(p => p.elevation));
                                    if (!isExtremeLabel && trek.altitudePoints.length > 5) return null;
                                    return (
                                      <div
                                        key={idx}
                                        className="absolute flex flex-col items-center justify-end h-full text-center"
                                        style={{
                                          left: `${(idx / (trek.altitudePoints.length - 1)) * 90}%`,
                                          bottom: '0px'
                                        }}
                                      >
                                        <span className="font-bold text-white text-[9px] mb-8 bg-slate-800/90 px-1 py-0.5 rounded shadow-sm">{pt.elevation}m</span>
                                        <span className="text-[7px] text-slate-450 translate-y-2 tracking-tighter truncate max-w-[50px]">{pt.label}</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Extra Altitude Text */}
                            <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-3 text-[11px] text-amber-800 flex items-start gap-2 font-sans leading-relaxed">
                              <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                              <p>
                                {isZh 
                                  ? "安全高反控制：我们的行程执行科学合理的海拔阶梯过渡，单日净海拔攀升限制在500m以内，最大限度保障心肺系统的血液高含氧适应性。"
                                  : "Acclimatization safety protocol: All routes feature highly calculated sleep elevations, limiting daily net gains to under 500m to ensure dynamic oxygen conversion."}
                              </p>
                            </div>
                          </motion.div>
                        )}

                        {/* TAB: SAFETY & PREP CHECKLIST */}
                        {currentActiveTab === 'safety' && (
                          <motion.div
                            key="safety"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4"
                          >
                            <div className="space-y-4">
                              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                                {isZh ? "常见疑问 & 战前整备" : "Safety & Preparation Q&A"}
                              </h4>
                              
                              <div className="space-y-3">
                                {trek.readiness.map((qa, index) => (
                                  <div key={index} className="p-3 bg-slate-50 rounded-xl space-y-1 border border-slate-100">
                                    <span className="font-bold text-slate-800 text-[11px] flex items-center gap-1.5 font-sans leading-tight">
                                      <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600 font-mono text-[9px]">Q</span>
                                      {qa.q}
                                    </span>
                                    <p className="text-[11px] text-slate-550 pl-6 leading-relaxed font-sans">
                                      {qa.a}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              <div className="p-3.5 rounded-xl border border-brand-green/20 bg-brand-green/5 text-[11px] text-brand-green-dark space-y-1 flex items-start gap-2.5">
                                <ShieldCheck className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                                <div className="leading-normal">
                                  <span className="font-bold block text-brand-green font-sans">{isZh ? "北行探险统一提供：" : "Expedition Gear Provided:"}</span>
                                  <p className="text-[10px] text-slate-500 mt-0.5">
                                    {isZh 
                                      ? "优质防暴风高山双人帐、双层超厚保暖防潮睡垫、高山纯净多重过滤水源、每日热腾腾高能量营养营地三餐、应急血氧仪。您仅需携带个人保暖衣物（冲锋衣羽绒服）、专业睡袋、坚固高帮徒步鞋与登山杖。"
                                      : "Professional heavy-duty stormproof tents, dual-layer thermal mats, triple-filtered drinking water, nutrient-packed camp chef meals, and medical supplies. You only bring personal layers, broken-in boots, trekking poles, and a comfort sleeping bag."}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                      </AnimatePresence>
                    </div>

                    {/* Card CTA Footer Actions */}
                    <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-450 font-mono line-through tracking-wider block">
                          {trek.originalPrice}
                        </span>
                        <span className="font-display font-black text-xl text-brand-green">
                          {trek.price} <span className="text-[10px] font-bold text-slate-400 font-mono">/ {isZh ? "人起" : "PAX"}</span>
                        </span>
                      </div>

                      <div className="flex gap-2">
                        {matchedGlobalTour && (
                          <button
                            onClick={() => matchedGlobalTour && handleSelectTour(matchedGlobalTour)}
                            className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-650 hover:text-slate-900 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
                            title={isZh ? "查看详细攻略行程" : "View Complete Details"}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => handleBook(trek.id, trek.title)}
                          className="px-5 py-2.5 rounded-xl bg-brand-apricot text-white font-display text-xs font-black shadow-md hover:bg-brand-apricot-dark transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-brand-apricot/15"
                        >
                          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                          <span>{isZh ? "预订远征" : "Book Trek"}</span>
                        </button>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-100 p-12 text-center max-w-lg mx-auto space-y-4 shadow-sm"
            >
              <div className="p-4 bg-slate-50 text-slate-400 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                <Compass className="h-8 w-8 animate-spin-slow" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-black text-lg text-brand-green">
                  {isZh ? "未找到符合条件的徒步项目" : "No Expeditions Match Your Filters"}
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  {isZh 
                    ? "当前所选的区域与挑战级别组合无相应产品，建议重置筛选，开启全新探索。" 
                    : "Try adjusting your combinations of regions or difficulty parameters to discover matching legendary treks."}
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold font-mono transition-all cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isZh ? "重置所有筛选" : "Reset Filters"}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* COMPREHENSIVE SAFETY ASSURANCE CALLOUT CARD */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-10 rounded-3xl bg-brand-green text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-20 -translate-y-20 blur-2xl pointer-events-none" />
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest bg-white/10 px-2.5 py-1 rounded-full text-brand-apricot font-extrabold border border-white/5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-apricot" />
              {isZh ? "极地全功能救援机制" : "Northbound Premium Wilderness Safety Net"}
            </span>
            <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight">
              {copy.safetyCard.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {copy.safetyCard.desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {copy.safetyCard.points.map((pt, index) => (
                <div key={index} className="flex items-start space-x-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-brand-apricot shrink-0 mt-0.5 animate-pulse" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0 relative z-10">
            <a
              href="https://wa.me/923455544099"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white text-brand-green hover:bg-slate-100 transition-all font-display font-black text-xs text-center shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              {isZh ? "咨询高山总监 WhatsApp" : "Speak to Expedition Director"}
            </a>
            <span className="text-[10px] font-mono text-center text-slate-300">
              {isZh ? "*已签署全天候直升机紧急救援空域协议" : "*Signed military helicopter rescue dispatch airspace protocol"}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
