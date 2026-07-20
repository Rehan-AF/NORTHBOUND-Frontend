'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sparkles, MapPin, Compass, Calendar, Music, Ship, Camera,
  Car, Hotel, Gift, Check, ArrowRight, User, Phone, Mail, Send, CheckCircle2,
  ChevronRight, Star, Quote, Award
} from 'lucide-react';

import { useBooking } from './providers/BookingProvider';
import { useLanguage } from './providers/LanguageProvider';

interface HoneymoonSectionProps {
  language?: 'en' | 'zh';
  onBook?: (tourId: string, tourTitle: string) => void;
}

export default function HoneymoonSection({ language: propLanguage, onBook }: HoneymoonSectionProps = {}) {
  const { openBookingModal } = useBooking();
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;
  const isZh = language === 'zh';

  // State for the interactive Itinerary timeline
  const [activeDay, setActiveDay] = useState<number>(1);

  // State for the multi-step customization form
  const [formStep, setFormStep] = useState<number>(1);
  const [vibe, setVibe] = useState<string>('lakeside');
  const [tier, setTier] = useState<string>('elite');
  const [duration, setDuration] = useState<string>('7');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [month, setMonth] = useState<string>('');
  const [specialNote, setSpecialNote] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleNextStep = () => {
    if (formStep < 3) {
      setFormStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (formStep > 1) {
      setFormStep(prev => prev - 1);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert(isZh ? '请填写姓名、邮箱和联系电话' : 'Please fill in your Name, Email, and Phone number.');
      return;
    }
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormStep(1);
    setName('');
    setEmail('');
    setPhone('');
    setMonth('');
    setSpecialNote('');
    setIsSubmitted(false);
  };

  const copy = {
    hero: {
      tag: isZh ? "蜜月高山传奇 · 极致浪漫" : "The Karakoram Romance • Bespoke Honeymoons",
      title: isZh ? "云端深处的誓言" : "Love in the Peaks",
      subtitle: isZh ? "在喀喇昆仑的雪白神殿，镌刻此生不渝的爱" : "Unforgettable Honeymoons in the Majestic Karakoram",
      desc: isZh 
        ? "逃离喧嚣，执手步入地球上最壮丽的高山圆形剧场。罕萨碧绿的杏花林、阿塔巴德湖深邃的蓝宝石水波、以及斯卡杜令人屏息的金色冷沙丘，将成为你们爱情物语中最奢侈的背景。我们为追求极致舒适、私密与尊贵体验的伴侣，量身打造无可挑剔的蜜月定制行。"
        : "Escape the ordinary and celebrate your love inside the world's most spectacular alpine sanctuaries. The soft apricot blooms of Hunza, the turquoise waters of Attabad Lake, and the surreal desert dunes of Skardu offer a majestic backdrop to your love story. Crafted for couples seeking ultimate privacy, flawless comfort, and alpine elegance."
    },
    tiersSection: {
      title: isZh ? "量身订制的高山蜜月礼遇" : "Curated Honeymoon Collections",
      desc: isZh 
        ? "我们深知，完美的蜜月需要在冒险与舒适之间取得完美的平衡。从温馨质朴的浪漫探索，到奢华到极致的高空尊享，选择最适合你们的爱情乐章。"
        : "Every couple's love story is unique. Whether you desire a cozy, budget-conscious mountain hideaway, an upscale boutique retreat, or our gold-standard ultra-luxury private expedition, find your perfect alpine sanctuary below."
    },
    tiers: [
      {
        id: "standard",
        name: isZh ? "标准浪漫 · Standard Romance" : "Standard Romance",
        subtitle: isZh ? "温馨相伴，风景入怀" : "Scenic Charm on a Budget",
        price: "$1,150",
        unit: isZh ? "每对伴侣" : "per couple",
        vibe: isZh ? "经济实用又不失浪漫细节，专注于纯粹的自然奇观" : "Budget-conscious yet deeply memorable, exploring magnificent natural peaks without compromise.",
        transport: isZh ? "舒适空调轿车 / BR-V 越野车" : "Comfortable Toyota Sedan / Honda BR-V",
        stays: isZh ? "精选3星级温馨观景酒店（如：Karimabad Hilltop Stays）" : "Charming, cozy 3-star standard hotels with direct mountain views",
        perks: [
          isZh ? "全天候专属中文/英文向导及经验丰富的当地司机" : "Dedicated bilingual local private driver-guide",
          isZh ? "迎宾花环与高山迎宾鲜榨果汁" : "Welcome flower garlands & fresh mountain juice",
          isZh ? "罕萨传统下午茶，俯瞰拉卡波希雪峰" : "Traditional local afternoon tea overlooking Rakaposhi Peak",
          isZh ? "进入所有国家公园及文化古堡的VIP门票" : "Entry tickets to all historical forts and scenic parks"
        ],
        highlight: false,
        badge: isZh ? "超值优选" : "Great Value"
      },
      {
        id: "deluxe",
        name: isZh ? "精致轻奢 · Deluxe Blossom" : "Deluxe Blossom",
        subtitle: isZh ? "春意盎然，浪漫升级" : "Upgraded Premium Comfort",
        price: "$1,890",
        unit: isZh ? "每对伴侣" : "per couple",
        vibe: isZh ? "享受更私密、豪华的SUV座驾与独具高山风情的奢华精品酒店" : "Private high-clearance SUV transport combined with handpicked upscale mountain boutique hotels.",
        transport: isZh ? "专属私人 SUV (起亚 Sportage / 现代 Tucson)" : "Private premium SUV (Sportage / Tucson)",
        stays: isZh ? "精选知名精品度假村 (如: Roomy Daastaan Hunza / Skardu Mountain Lodge)" : "Premium boutique properties (Roomy Resorts / Hunza Elites / Mountain Lodge Skardu)",
        perks: [
          isZh ? "首晚蜜月主题浪漫客房铺床服务（玫瑰花瓣与蜡烛）" : "Honeymoon room setup with fresh rose petals, chocolates and candles",
          isZh ? "私享烛光双人晚餐，俯瞰巴基斯坦最美星空" : "Private candlelit couple's dinner featuring a customized 3-course menu",
          isZh ? "阿塔巴德湖私人专属快艇游览体验" : "Private speedboating excursion across Attabad Lake",
          isZh ? "高山樱桃/杏花林下午茶，尊享私人惬意时光" : "Scenic afternoon tea picnic inside Hunza's historic royal orchards"
        ],
        highlight: false,
        badge: isZh ? "极力推荐" : "Popular Choice"
      },
      {
        id: "elite",
        name: isZh ? "极奢至臻 · Elite Luxury" : "Elite Luxury",
        subtitle: isZh ? "众神宝座旁的终极梦幻" : "The Signature Royal Package",
        price: "$3,450",
        unit: isZh ? "每对伴侣" : "per couple",
        vibe: isZh ? "北行旅游的旗舰蜜月王牌。顶级豪华丰田霸道、最尊贵的高奢套房以及皇家级的私人礼遇。" : "Our flagship masterpiece. Unparalleled 5-star mountain suites, elite V8 Prada transport, and high-society bespoke services.",
        transport: isZh ? "奢华硬核 4x4 丰田霸道 (Toyota Prado) 配资深私属司机" : "Premium 4x4 Toyota Prado with elite professional mountaineer-driver",
        stays: isZh ? "5星级奢华度假村至尊蜜月湖景套房 (如: Luxus Hunza, Himmel Skardu, Wyndham Gilgit)" : "Ultra-luxury 5-star Honeymoon Suites (Luxus Hunza at Attabad Lake, Himmel Skardu, Ramada Wyndham Gilgit)",
        perks: [
          isZh ? "全程皇家VIP通道，斯卡杜/吉尔吉特机场专车机坪接送" : "Bypass queues with VIP airport apron welcome and luxury baggage escort",
          isZh ? "阿塔巴德湖畔星空下，专属萨克斯风伴奏/烛光晚宴" : "Custom lakeside candlelit canopy dinner accompanied by live local musicians",
          isZh ? "专业伴侣摄影师半日随行，在帕苏圆锥峰前记录绝美瞬间" : "Professional portrait photography session at Passu Cones & Attabad Lake",
          isZh ? "尊享阿塔巴德湖奢华游艇巡航与水上摩托摩托艇探险" : "Private VIP Yacht cruise and guided jet-ski adventure at Attabad Lake",
          isZh ? "专属定制高档羊绒披肩（Pashmina）及蜜月金质纪念册" : "Exquisite complimentary hand-woven Kashmiri Pashmina shawls"
        ],
        highlight: true,
        badge: isZh ? "北行至尊·强烈推荐" : "The Signature Package"
      }
    ],
    itinerarySection: {
      title: isZh ? "执手云端：七日山盟海誓经典游" : "Written in the Stars: 7-Day Classic Romance Itinerary",
      desc: isZh 
        ? "这是一条经过上百对情侣验证的完美蜜月路线。既能领略罕萨山谷的中世纪异国情调，又能感受斯卡杜冷沙丘的奇幻，而且每天的行程都留有充足的独处和放松时间。"
        : "Perfectly balancing high-altitude wonder and deeply relaxing intimate leisure. Traverse the medieval majesty of Hunza and the otherworldly cold deserts of Skardu with private luxury coordination.",
      days: [
        {
          day: 1,
          title: isZh ? "初见吉尔吉特 & 迎宾峡谷公路" : "Gilgit Arrival & The Karakoram Highway",
          details: isZh 
            ? "降落在雄伟的吉尔吉特机场。您的私人Prado越野车和司机早已恭候多时。驱车踏上举世闻名的喀喇昆仑公路。中午在拉卡波希峰（7788米）正下方的悬崖河谷享用迎宾午宴。午后抵达罕萨Karimabad，下榻山景精品套房。傍晚时分，在古老神殿下执手共赏金色落日余晖，夜晚享用罕萨传统浪漫烛光晚餐。"
            : "Land at Gilgit Airport to the view of snow-capped mountains. Your private Prado and personal driver await you with cold towels and refreshments. Drive up the stunning Karakoram Highway, pausing directly under the monumental Rakaposhi Peak (7,788m) for a scenic river lunch. Arrive at Hunza Valley to watch the sunset paint the valley gold. Cozy up for your first candlelight dinner."
        },
        {
          day: 2,
          title: isZh ? "罕萨皇家古堡与长寿谷慢生活" : "Royal Forts & Karimabad Hidden Patios",
          details: isZh 
            ? "清晨在雪山的雪白反光中醒来。享用丰盛的阳台海景观早餐。随后，在专属导游的陪同下，私享探访中世纪的巴尔蒂特古堡（Baltit Fort）与阿特伊特古堡（Altit Fort），深入了解古瓦罕皇室的传奇爱情故事。下午在 Karimabad 的石板路小巷漫步，品尝地道的杏仁咖啡，并在皇家果园的树荫下享受静谧的午后下午茶。"
            : "Wake up to panoramic peaks framing your glass balcony. Visit the historic 800-year-old Baltit and Altit Forts, walking through royal chambers where former kings lived. In the afternoon, wander hand-in-hand down Karimabad’s cobble-stoned alleys, sipping hand-pressed mountain apricot coffee and enjoying a private luxury tea picnic within the royal orchards."
        },
        {
          day: 3,
          title: isZh ? "碧蓝阿塔巴德湖：蓝宝石水上的二人世界" : "Attabad Lake: Yachting & Lakeside Love",
          details: isZh 
            ? "驱车前往令人惊叹的阿塔巴德湖——那是一汪镶嵌在裸露石山之间的深邃蓝宝石。今天我们将包下一艘私家游艇，在碧绿如镜的水面上悠闲巡航。对于追求刺激的情侣，可以体验湖上双人摩托艇。随后入住奢华的 Luxus Hunza 湖景套房，露台正对着波光粼粼的湖面。傍晚，在湖畔享受私属萨克斯风演奏与专属浪漫烛光晚宴。"
            : "Journey to the world-famous Attabad Lake, a deep turquoise gem nestled amidst limestone giants. Board your private luxury boat for an exclusive cruise. For thrill-seekers, a high-octane jet-ski ride awaits. Check-in to your lakeside villa at Luxus Hunza. As dusk falls, enjoy a lakeside customized dining canopy under a sheet of stars, with a private musician playing soft local strings."
        },
        {
          day: 4,
          title: isZh ? "飞越帕苏：跨越惊险吊桥与帕苏圆锥峰" : "Passu Cones: Bridges, Peaks & Fine Portraits",
          details: isZh 
            ? "清晨，阳光直射在帕苏圆锥峰（Passu Cones）刀锋般的尖顶上。在帕苏大吊桥（Hussaini Suspension Bridge）上执手拍照，让风掠过发梢，证明你们跨越千山万水的爱。下午，专业蜜月摄影师将随行，在雄伟的帕苏冰川与锯齿状的圆锥峰下为你们拍摄独家蜜月大片。夜晚在冰川溪流旁的温暖小木屋中，品尝特制核桃馅饼。"
            : "Drive towards the spectacular gothic spires of the Passu Cones. Brave the thrilling Hussaini Suspension Bridge hand-in-hand over the roaring Hunza River. In the afternoon, join our professional couples' portrait photographer for a dedicated private shoot against the monumental Passu cathedral peaks. End your day inside a warm lodge with traditional walnut pies."
        },
        {
          day: 5,
          title: isZh ? "驶向斯卡杜：飞瀑、悬崖与印度河" : "Journey to Skardu: Waterfalls & Indus Gorges",
          details: isZh 
            ? "告别罕萨，前往巴尔蒂斯坦的明珠——斯卡杜。这是一段穿越地球最深峡谷的史诗级越野旅程。沿途驻足观看印度河与吉尔吉特河汇合处的“三山汇聚”奇观。中途在隆隆作响的曼托卡瀑布旁享用丰盛的高山鳟鱼午餐。傍晚抵达斯卡杜，入住极具禅意的 Himmel Skardu 奢华山地度假村，私享面向冷沙丘与印度河的落地窗景。"
            : "Bid farewell to Hunza as you head to the raw, rugged kingdom of Skardu, Baltistan. This epic drive snakes through deep gorges where the Indus River cuts through the earth. Pause to witness the tri-mountain junction where the Himalaya, Karakoram, and Hindu Kush meet. Arrive in Skardu and check into your suite at Himmel Skardu, looking out over cold sand dunes."
        },
        {
          day: 6,
          title: isZh ? "香格里拉湖之恋 & 卡特帕纳冷沙漠夕阳" : "Shangrila Paradise & Katpana Cold Desert Sunset",
          details: isZh 
            ? "清晨游览著名的下卡楚拉湖（香格里拉湖），心形红顶木屋在镜面般的湖水中倒映出无与伦比的童话美景。携手划一艘中式红色小木船，在宁静的湖面随风漂流。下午前往卡特帕纳高海拔冷沙漠（Katpana Desert），这里的白色沙丘与背后雪山交织出荒凉而奇幻的景象。在沙丘之巅品尝热气腾腾的玛莎拉茶，看夕阳缓缓沉入雪山脊线。"
            : "Spend a magical morning at Lower Kachura Lake (Shangrila Resort), famous for its heart-shaped shoreline and vivid red-roofed villas. Row a wooden boat together on the glassy waters. In the late afternoon, stand together atop the freezing dunes of the Katpana Cold Desert. Watch the sun sink behind bare Karakoram pyramids while sipping piping-hot spiced Kashmiri Chai."
        },
        {
          day: 7,
          title: isZh ? "难忘今宵：高山告别 & 返程航线" : "Sweet Farewell: Scenic Flight over the Giants",
          details: isZh 
            ? "在鸟鸣与印度河的涛声中享受最后一个高山早晨。斯卡杜机场以绝美风景闻名，如果天气晴朗，您在返航伊斯兰堡的航班上能隔窗近距离俯瞰世界第九高峰南迦帕尔巴特峰（8126米）的巨幅雪白冰壁。带走的是满满一箱珍贵的蜜月照片，留下的是在喀喇昆仑群峰见证下，此生最浪漫、最坚贞的高山回忆。"
            : "Enjoy a final luxurious breakfast overlooking the Indus Valley. Transfer to Skardu Airport for your scenic mountain flight back to Islamabad—which, on a clear day, flies directly past the monumental walls of Nanga Parbat (8,126m). Take home a heart full of wild mountain memories and a bond forged under the gaze of the eternal peaks."
        }
      ]
    },
    inquiry: {
      title: isZh ? "镌刻你们的云端恋歌" : "Design Your Eternal Mountain Escape",
      subtitle: isZh ? "专业蜜月定制规划服务" : "A Bespoke Planning Experience for Discriminating Couples",
      desc: isZh 
        ? "每一个爱情故事都应该以最合适的方式被纪念。告诉我们您的心愿，我们的资深蜜月顾问将在24小时内为您奉上一份专属于你们的高山私密蜜月行程单。"
        : "Let us curate the ultimate testament to your love. Share your desires, and our expert destination designers will weave an intimate, custom itinerary within 24 hours.",
      steps: [
        isZh ? "1. 选择爱情基调" : "1. Select Vibe",
        isZh ? "2. 订制规格" : "2. Select Luxury Tier",
        isZh ? "3. 恋人信息" : "3. Couples Info"
      ],
      vibes: [
        { id: 'lakeside', title: isZh ? "湖畔静谧仙境" : "Lakeside Serenity", desc: isZh ? "主打阿塔巴德湖水疗度假、星空晚宴与划船漫步" : "Focus on Attabad spa resorts, yachting, and lakeside violin serenades." },
        { id: 'adventure', title: isZh ? "巅峰执手冒险" : "Peak-Side Adventure", desc: isZh ? "轻量徒步、冰川吊桥探秘与越野霸道公路旅行" : "Focus on easy glacier treks, cable suspension bridges, and iconic jeep roads." },
        { id: 'heritage', title: isZh ? "古堡皇室历史" : "Royal Forts & Heritage", desc: isZh ? "探秘中世纪古堡、当地民俗音乐下午茶与果园漫步" : "Focus on centuries-old castle private tours, palace dining, and local folk history." }
      ],
      successTitle: isZh ? "尊贵邀请已发出" : "Your Royal Invitation is Initialized",
      successDesc: isZh 
        ? "我们已收到您的蜜月定制需求。北行探险的特属蜜月设计师（首席设计师 Wasim）已开始为您规划。一份印有精美蜡封和高山植物标本的高水准行程草案已在准备中。我们将尽快通过电话或邮件联系您。"
        : "Your bespoke honeymoon request has been registered in our premier queue. Lead designer Wasim is already sketching your custom routing. A beautiful, handcrafted proposal with high-end chalet options will be delivered to your inbox shortly.",
      ctaButton: isZh ? "量身定制专属蜜月" : "Customize Your Honeymoon"
    }
  };

  return (
    <div className="bg-[#FAF7F2] text-slate-900 min-h-screen py-0 font-sans" id="honeymoon-root">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-green text-white py-24 md:py-32" id="honeymoon-hero">
        <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=80')` }} />
        
        {/* Decorative ambient gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green/20 via-brand-green/50 to-brand-green" />
        
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-apricot/20 border border-brand-apricot/30 text-xs font-mono font-extrabold tracking-widest text-brand-apricot uppercase"
          >
            <Heart className="h-4 w-4 fill-brand-apricot animate-pulse" />
            <span>{copy.hero.tag}</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-7xl tracking-tight text-white leading-tight"
          >
            {isZh ? "云端深处的誓言" : "Love in the Peaks"}
            <span className="block text-brand-apricot font-serif italic font-normal text-3xl md:text-5xl mt-2">
              {isZh ? "喀喇昆仑极奢浪漫定制系列" : "Unforgettable Honeymoons in the Karakoram"}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-sm md:text-base text-slate-200 leading-relaxed font-light"
          >
            {copy.hero.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-4 flex justify-center gap-4"
          >
            <a 
              href="#honeymoon-custom-form"
              className="px-8 py-3.5 rounded-full bg-brand-apricot text-white font-display text-sm font-bold shadow-xl hover:bg-brand-apricot-dark transition-all transform hover:-translate-y-0.5"
            >
              {isZh ? "定制我的蜜月行程" : "Design Our Escape"}
            </a>
            <a 
              href="#honeymoon-itinerary"
              className="px-8 py-3.5 rounded-full bg-white/10 text-white font-display text-sm font-semibold border border-white/20 hover:bg-white/20 transition-all"
            >
              {isZh ? "查看七日行程" : "Explore 7-Day Route"}
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. THE THREE HONEYMOON CATEGORIES (TIERS GRID) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl space-y-16" id="honeymoon-tiers">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green/10 text-[10px] font-mono font-bold text-brand-green uppercase tracking-widest">
            <Star className="h-3 w-3 text-brand-apricot fill-brand-apricot" />
            {isZh ? "尊享规格" : "Luxurious Options"}
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green tracking-tight">
            {copy.tiersSection.title}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            {copy.tiersSection.desc}
          </p>
        </div>

        {/* 3-Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {copy.tiers.map((t) => (
            <div
              key={t.id}
              className={`relative rounded-3xl border transition-all flex flex-col justify-between overflow-hidden bg-white ${
                t.highlight 
                  ? 'border-brand-apricot shadow-2xl ring-2 ring-brand-apricot/30 scale-102 lg:scale-105 z-10' 
                  : 'border-slate-100 shadow-lg hover:shadow-xl'
              }`}
            >
              {t.highlight && (
                <div className="absolute top-0 right-0 left-0 bg-brand-apricot text-white text-[10px] uppercase font-mono font-black text-center py-1.5 tracking-widest flex items-center justify-center gap-1.5">
                  <Sparkles className="h-3 w-3 fill-white" />
                  <span>{t.badge}</span>
                  <Sparkles className="h-3 w-3 fill-white" />
                </div>
              )}

              <div className="p-8 space-y-6 flex-grow">
                {/* Header info */}
                <div className="space-y-2 pt-4">
                  {!t.highlight && (
                    <span className="inline-block px-2.5 py-0.5 text-[9px] font-bold font-mono tracking-wider rounded-md bg-brand-green/5 text-brand-green border border-brand-green/10">
                      {t.badge}
                    </span>
                  )}
                  <h3 className="font-display font-black text-xl md:text-2xl text-brand-green flex items-center gap-1.5">
                    {t.name}
                  </h3>
                  <p className="text-xs font-serif italic text-brand-apricot-dark">
                    {t.subtitle}
                  </p>
                </div>

                {/* Price tag */}
                <div className="pb-4 border-b border-slate-100">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-3xl md:text-4xl text-brand-green">{t.price}</span>
                    <span className="text-xs text-slate-400 font-mono">/ {t.unit}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-light mt-2 line-clamp-2">
                    {t.vibe}
                  </p>
                </div>

                {/* Main components */}
                <div className="space-y-4 text-xs font-sans">
                  {/* Transport card */}
                  <div className="p-3 bg-slate-50 rounded-xl flex items-start gap-2.5">
                    <Car className="h-4 w-4 text-brand-apricot shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">{isZh ? "专属交通" : "Luxury Transfer"}</span>
                      <span className="font-semibold text-slate-700">{t.transport}</span>
                    </div>
                  </div>

                  {/* Stay card */}
                  <div className="p-3 bg-slate-50 rounded-xl flex items-start gap-2.5">
                    <Hotel className="h-4 w-4 text-brand-apricot shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">{isZh ? "奢华住宿" : "Honeymoon Suite"}</span>
                      <span className="font-semibold text-slate-700">{t.stays}</span>
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block tracking-wider">
                      {isZh ? "专属特属礼遇" : "Bespoke Couple Privileges"}
                    </span>
                    <ul className="space-y-2.5">
                      {t.perks.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-600 font-light leading-relaxed">
                          <Check className="h-3.5 w-3.5 text-brand-green shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-8 bg-slate-50/50 border-t border-slate-100 mt-auto shrink-0">
                <button
                  onClick={() => handleBook(t.id, `${isZh ? '蜜月旅行 - ' : 'Honeymoon Package - '}${t.name}`)}
                  className={`w-full py-3.5 rounded-xl font-display text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm ${
                    t.highlight
                      ? 'bg-brand-apricot text-white hover:bg-brand-apricot-dark'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{isZh ? "立即申请此规格" : "Select This Package"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SAMPLE 7-DAY CULTURAL & ROMANTIC ITINERARY SUMMARY */}
      <section className="py-20 bg-brand-green text-white" id="honeymoon-itinerary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-apricot/20 border border-brand-apricot/30 text-[10px] font-mono font-bold text-brand-apricot uppercase tracking-widest">
              <Compass className="h-3.5 w-3.5 text-brand-apricot" />
              {isZh ? "浪漫心迹" : "Curated Path"}
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
              {copy.itinerarySection.title}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {copy.itinerarySection.desc}
            </p>
          </div>

          {/* Interactive timeline interface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Days Tabs (Left 4 cols) */}
            <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none">
              {copy.itinerarySection.days.map((d) => (
                <button
                  key={d.day}
                  onClick={() => setActiveDay(d.day)}
                  className={`w-full text-left shrink-0 lg:shrink px-4 py-3.5 rounded-2xl border transition-all flex items-center gap-4 cursor-pointer min-w-[200px] lg:min-w-0 ${
                    activeDay === d.day
                      ? 'bg-white text-slate-900 border-white shadow-xl translate-x-2'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center font-mono font-black text-xs shrink-0 ${
                    activeDay === d.day ? 'bg-brand-apricot text-white' : 'bg-white/10 text-white'
                  }`}>
                    {d.day}
                  </div>
                  <div className="truncate">
                    <span className="text-[9px] font-mono opacity-60 uppercase block">Day {d.day}</span>
                    <span className="text-xs font-bold font-display tracking-tight block truncate">{d.title}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Display panel (Right 8 cols) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {copy.itinerarySection.days.map((d) => {
                  if (d.day !== activeDay) return null;
                  return (
                    <motion.div
                      key={d.day}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="bg-white text-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl border border-white/5 space-y-6 relative overflow-hidden"
                    >
                      {/* Romantic design corner watermark */}
                      <Heart className="absolute -bottom-8 -right-8 h-40 w-40 text-rose-50 opacity-10 pointer-events-none" />

                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-extrabold text-brand-apricot uppercase tracking-widest block">
                            Milestone Highlight
                          </span>
                          <h3 className="font-display font-black text-xl md:text-2xl text-brand-green">
                            Day {d.day}: {d.title}
                          </h3>
                        </div>
                        <div className="px-4 py-1.5 rounded-full bg-brand-apricot/10 text-brand-apricot text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm border border-brand-apricot/10">
                          <Gift className="h-3.5 w-3.5" />
                          <span>Included Couple Special</span>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <p className="text-slate-600 font-sans text-sm leading-relaxed font-light">
                          {d.details}
                        </p>

                        {/* Interactive dynamic sub-perks for this specific day to enrich UI */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          <div className="p-4 bg-[#FAF7F2] rounded-2xl space-y-1">
                            <span className="text-[9px] font-mono font-bold text-brand-apricot uppercase block">
                              {isZh ? "今日亮点特写" : "Aesthetic Snapshot"}
                            </span>
                            <p className="text-xs text-slate-700 font-medium">
                              {d.day === 1 && (isZh ? "克什米尔鲜杏茶与Rakaposhi落日" : "Local Chai picnic & Rakaposhi views")}
                              {d.day === 2 && (isZh ? "中世纪皇室阳台秘境漫步" : "Private fort ramparts stroll & tea")}
                              {d.day === 3 && (isZh ? "碧蓝游艇巡游与星空湖畔小夜曲" : "Attabad sunset cruise & lakeside violin")}
                              {d.day === 4 && (isZh ? "帕苏峰前专业伴侣写真大片" : "Professional photography session at Passu")}
                              {d.day === 5 && (isZh ? "曼托卡双流汇聚瀑布鳟鱼宴" : "Private scenic waterfalls picnic")}
                              {d.day === 6 && (isZh ? "香格里拉心形湖红木船二人摇橹" : "Heart-shaped Shangrila private boating")}
                              {d.day === 7 && (isZh ? "高空隔窗俯瞰南迦帕尔巴特极白壁" : "Window seat flight views over Nanga Parbat")}
                            </p>
                          </div>

                          <div className="p-4 bg-[#FAF7F2] rounded-2xl space-y-1">
                            <span className="text-[9px] font-mono font-bold text-brand-apricot uppercase block">
                              {isZh ? "私密私享保障" : "Privacy Level"}
                            </span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-brand-apricot text-brand-apricot" />
                              <Star className="h-3 w-3 fill-brand-apricot text-brand-apricot" />
                              <Star className="h-3 w-3 fill-brand-apricot text-brand-apricot" />
                              <Star className="h-3 w-3 fill-brand-apricot text-brand-apricot" />
                              <Star className="h-3 w-3 fill-brand-apricot text-brand-apricot" />
                              <span className="text-xs text-slate-500 font-mono ml-1">100% Private Car</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Next Day Navigation */}
                      <div className="flex justify-end pt-2">
                        <button
                          onClick={() => setActiveDay(prev => (prev % 7) + 1)}
                          className="text-xs text-brand-green font-bold flex items-center gap-1.5 hover:text-brand-apricot transition-colors font-mono cursor-pointer"
                        >
                          <span>{isZh ? "解锁下一天浪漫行程" : "Preview Next Day Romance"}</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 4. CUSTOMIZE YOUR HONEYMOON - MULTI-STEP INQUIRY FORM */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2]" id="honeymoon-custom-form">
        <div className="mx-auto max-w-4xl bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Side Banner Panel (4 cols) */}
          <div className="md:col-span-4 bg-brand-green text-white p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-25" 
                 style={{ backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80')` }} />
            
            <div className="relative space-y-6">
              <Heart className="h-10 w-10 text-brand-apricot fill-brand-apricot" />
              <div className="space-y-2">
                <h4 className="font-display font-black text-lg md:text-xl text-white">
                  {copy.inquiry.title}
                </h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {copy.inquiry.desc}
                </p>
              </div>
            </div>

            <div className="relative pt-8 space-y-4 text-xs font-mono text-slate-300 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-brand-apricot" />
                <span>100% Fully Tailored</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-brand-apricot fill-brand-apricot" />
                <span>Premier 5-Star Challanges</span>
              </div>
            </div>
          </div>

          {/* Core Interactive Form (8 cols) */}
          <div className="md:col-span-8 p-8 md:p-10">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form-container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Step indicators */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex gap-4">
                      {copy.inquiry.steps.map((stepLabel, idx) => {
                        const stepNum = idx + 1;
                        const isCurrent = formStep === stepNum;
                        const isPassed = formStep > stepNum;
                        return (
                          <div key={idx} className="flex items-center gap-1.5">
                            <span className={`h-5 w-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
                              isCurrent ? 'bg-brand-apricot text-white' : isPassed ? 'bg-brand-green text-white' : 'bg-slate-100 text-slate-400'
                            }`}>
                              {isPassed ? '✓' : stepNum}
                            </span>
                            <span className={`text-[10px] font-bold hidden sm:inline ${
                              isCurrent ? 'text-slate-900' : isPassed ? 'text-brand-green' : 'text-slate-400'
                            }`}>
                              {stepLabel}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Step {formStep} of 3</span>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    
                    {/* STEP 1: CHOOSE THE VIBE */}
                    {formStep === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4 animate-fade-in"
                      >
                        <div className="space-y-1">
                          <h3 className="font-display font-black text-lg text-brand-green">
                            {isZh ? "选择您的蜜月底色" : "What is your desired honeymoon focus?"}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {isZh ? "我们将以此基调为中心设计你们的每一天" : "We'll design the itinerary rhythm around your emotional archetype."}
                          </p>
                        </div>

                        <div className="space-y-3">
                          {copy.inquiry.vibes.map((v) => (
                            <label
                              key={v.id}
                              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 hover:border-brand-green/30 ${
                                vibe === v.id
                                  ? 'border-brand-green bg-brand-green/[0.02] shadow-sm'
                                  : 'border-slate-100 bg-white'
                              }`}
                            >
                              <input
                                type="radio"
                                name="vibe"
                                value={v.id}
                                checked={vibe === v.id}
                                onChange={() => setVibe(v.id)}
                                className="mt-1 accent-brand-green"
                              />
                              <div>
                                <span className="text-xs font-bold text-slate-800 block">{v.title}</span>
                                <span className="text-[11px] text-slate-500 font-light mt-1 block leading-normal">{v.desc}</span>
                              </div>
                            </label>
                          ))}
                        </div>

                        <div className="flex justify-end pt-4">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="px-6 py-2.5 rounded-xl bg-brand-green text-white font-display text-xs font-bold shadow-md hover:bg-brand-green-dark transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>{isZh ? "下一步" : "Next Step"}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: DETAILS (TIER & DURATION) */}
                    {formStep === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4 animate-fade-in"
                      >
                        <div className="space-y-1">
                          <h3 className="font-display font-black text-lg text-brand-green">
                            {isZh ? "偏好规格与天数" : "Preference & Duration"}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {isZh ? "选择您的蜜月奢享等级以及在群山间逗留的长短" : "Configure your absolute luxury standard and length of stay."}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {isZh ? "奢享等级" : "Luxury Level"}
                            </label>
                            <select
                              value={tier}
                              onChange={(e) => setTier(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-250 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-brand-green outline-none text-slate-800 font-semibold"
                            >
                              <option value="standard">{isZh ? "标准舒适 - Standard Romance ($1,150)" : "Standard Romance ($1,150)"}</option>
                              <option value="deluxe">{isZh ? "精致轻奢 - Deluxe Blossom ($1,890)" : "Deluxe Blossom ($1,890)"}</option>
                              <option value="elite">{isZh ? "极奢至臻 - Elite Luxury ($3,450)" : "Elite Luxury ($3,450)"}</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {isZh ? "预计天数" : "Expedition Length"}
                            </label>
                            <select
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-250 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-brand-green outline-none text-slate-800 font-semibold"
                            >
                              <option value="5">5 {isZh ? "天" : "Days"} / 4 {isZh ? "晚" : "Nights"}</option>
                              <option value="7">7 {isZh ? "天" : "Days"} / 6 {isZh ? "晚" : "Nights"}</option>
                              <option value="10">10 {isZh ? "天" : "Days"} / 9 {isZh ? "晚" : "Nights"}</option>
                              <option value="14">14 {isZh ? "天" : "Days"} / 13 {isZh ? "晚" : "Nights"}</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                            {isZh ? "首选月份" : "Preferred Travel Month"}
                          </label>
                          <input
                            type="text"
                            placeholder={isZh ? "例如: 2026年9月 (杏花季/春枫季)" : "e.g., September 2026 (Autumn Foliage)"}
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                          />
                        </div>

                        <div className="flex justify-between pt-4">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-display text-xs font-bold hover:bg-slate-50 transition-all cursor-pointer"
                          >
                            {isZh ? "上一步" : "Back"}
                          </button>
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="px-6 py-2.5 rounded-xl bg-brand-green text-white font-display text-xs font-bold shadow-md hover:bg-brand-green-dark transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>{isZh ? "下一步" : "Next Step"}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: CONTACT & SUBMISSION */}
                    {formStep === 3 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4 animate-fade-in"
                      >
                        <div className="space-y-1">
                          <h3 className="font-display font-black text-lg text-brand-green">
                            {isZh ? "浪漫誓言人联系信息" : "Couples Information"}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {isZh ? "我们的资深设计师将和您私密电话沟通细节" : "Your details are guarded with absolute confidentiality."}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                                {isZh ? "姓名 *" : "Full Name *"}
                              </label>
                              <input
                                type="text"
                                placeholder={isZh ? "例: 陆川 & 晓雪" : "e.g., Liam & Emma"}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800 font-semibold"
                                required
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                                {isZh ? "联系电话 *" : "Phone Number *"}
                              </label>
                              <input
                                type="tel"
                                placeholder="+86 138-xxxx-xxxx"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800 font-semibold"
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {isZh ? "电子邮件 *" : "Email Address *"}
                              </label>
                            <input
                              type="email"
                              placeholder="couples@romance.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                              required
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {isZh ? "特殊爱情心愿 / 备注" : "Special Requests / Secret Wishes"}
                            </label>
                            <textarea
                              rows={3}
                              placeholder={isZh ? "例: 想要在帕苏圆锥峰前为爱人准备一个求婚惊喜，或者想要全湖景阳台的套房..." : "e.g., I'm planning to surprise my partner with a proposal in front of the Passu Cones, or we'd love a balcony suite..."}
                              value={specialNote}
                              onChange={(e) => setSpecialNote(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                            />
                          </div>
                        </div>

                        <div className="flex justify-between pt-4">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-display text-xs font-bold hover:bg-slate-50 transition-all cursor-pointer"
                          >
                            {isZh ? "上一步" : "Back"}
                          </button>
                          
                          <button
                            type="submit"
                            className="px-8 py-2.5 rounded-xl bg-brand-apricot text-white font-display text-xs font-extrabold uppercase tracking-wider shadow-md hover:bg-brand-apricot-dark transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>{isZh ? "发送蜜月邀约需求" : "Send Honeymoon Request"}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </form>
                </motion.div>
              ) : (
                /* SUCCESS SCREEN - HANDCRAFTED ROYAL INVITATION STYLE */
                <motion.div
                  key="success-container"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8 space-y-6 animate-scale-in"
                >
                  <div className="h-16 w-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="h-10 w-10 stroke-[1.5]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl text-brand-green">
                      {copy.inquiry.successTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      Request ID: NBT-ROMANCE-{Math.floor(1000 + Math.random() * 9000)}
                    </p>
                  </div>

                  {/* Letter Box mockup */}
                  <div className="p-6 bg-slate-50/70 border border-slate-100 rounded-2xl max-w-md mx-auto relative overflow-hidden text-left shadow-inner">
                    <Quote className="absolute -top-2 -left-2 h-16 w-16 text-slate-200 opacity-20" />
                    <p className="text-xs text-slate-600 italic font-serif leading-relaxed text-center">
                      "{copy.inquiry.successDesc}"
                    </p>
                    <div className="mt-4 border-t border-slate-200/50 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Recipient: {name}</span>
                      <span>Planner Desk: Wasim</span>
                    </div>
                  </div>

                  <button
                    onClick={resetForm}
                    className="px-6 py-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    {isZh ? "返回重新定制" : "Configure Another Dream"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

    </div>
  );
}
