export interface TranslatedItinerary {
  day: number;
  title: string;
  description: string;
}

export interface TranslatedTour {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  itinerary: TranslatedItinerary[];
}

export interface TranslatedBlog {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
}

export interface TranslatedVehicleSpec {
  label: string;
  value: string;
}

export interface TranslatedVehicle {
  id: string;
  name: string;
  categoryLabel: string;
  description: string;
  highlights: string[];
  specs: TranslatedVehicleSpec[];
}

export const TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      destinations: "Destinations",
      itineraries: "Tours & Itineraries",
      exploreAdventures: "Explore Adventures",
      trekking: "Trekking Tours",
      honeymoon: "Honeymoon Tours",
      mountaineering: "Alpinism & Ice",
      cultural: "Cultural Tours",
      festivals: "Festivals Tour",
      buddhist: "Buddhist Pilgrimage",
      camping: "Bonfire & Camping Retreats",
      women: "Women-Only Trips",
      weather: "Maps & Weather",
      gpx: "GPX Maps & Offline Itineraries",
      visa: "Visa & NOC Guide",
      builder: "Custom Trip Builder",
      map: "Interactive Trek Map",
      vehicles: "Our Fleet",
      blog: "Travel Guide Blog",
      vloggerHub: "Guest Stories & Vlogger Hub",
      contact: "Contact Us",
      navSub: "Northern Pakistan",
      support: "24h Desk: +92 345 554 4099",
      favorites: "Wishlist",
      activeBookings: "Active Bookings"
    },
    common: {
      bookNow: "Book Now",
      viewDetails: "View Details",
      learnMore: "Learn More",
      close: "Close Window",
      all: "All",
      loading: "Loading adventure...",
      days: "Days"
    },
    hero: {
      badge: "The Throne Room of the Mountain Gods",
      title1: "Discover the Giants of",
      gradientText: "Northern Pakistan",
      tagline: "Experience safe, meticulously engineered expeditions and bespoke cultural tours across Gilgit, Hunza, and the massive glacial valleys of Skardu.",
      finderTitle: "Interactive Expedition Finder",
      byRegion: "Region",
      byKeyword: "Keyword",
      byDifficulty: "Difficulty",
      selectRegion: "Any Region",
      selectDiff: "Any Difficulty",
      keywordPlaceholder: "Search peaks, passes, valleys...",
      submitSearch: "Search Expeditions",
      statsTours: "Verified Itineraries",
      statsSuccess: "Peak Success Rate",
      statsRescue: "Rescue Security"
    },
    whyUs: {
      badge: "The Northbound Standards",
      title: "Why Elite Travelers Choose Us",
      desc: "Spearheading high-octane adventure and luxury escape operations safely off-the-grid.",
      card1Title: "A-Grade Alpine Safety",
      card1Desc: "Satellite messengers, redundant portable oxygen cylinders, custom medical kits, and real-time mountain altitude tracking.",
      card2Title: "100% Indigenous Crews",
      card2Desc: "Our high-altitude porters and cooks are native Balti and Hunzai mountaineering experts paid excellent ethical wages.",
      card3Title: "Bespoke Glamping & Comfort",
      card3Desc: "High-spec multi-layer geodesic dome domes, heated dining tents, and seasoned chefs serving hot organic regional delicacies."
    },
    destinations: {
      badge: "Explore Sacred Valleys",
      title: "The Three Sacred Hubs",
      desc: "Northern Pakistan is anchored by three legendary mountain gatehouses, each offering unique vertical access, history, and distinct alpine microclimates.",
      overviewTab: "Overview of region",
      weatherTitle: "Live Alpine Climate Estimate",
      skarduDesc: "Skardu is the legendary base camp town leading to the Karakoram’s most dramatic giant summits, including K2, Broad Peak, and the Masherbrums. Surrounded by pristine alpine fresh-water lakes, cold high-altitude sand dunes, and deep mountain forts.",
      hunzaDesc: "Hunza is a mesmerizing valley of towering poplar groves, ancient walnut orchards, and terraced fields beneath Rakaposhi. Known worldwide for the longevity of its welcoming community, deep medieval forts, and modern, highly progressive mountain culture.",
      gilgitDesc: "Gilgit is the historical, bustling commercial capital of the north along the Silk Route. It acts as the gateway to the stunning Fairy Meadows meadows, the magnificent alpine pastures under Nanga Parbat (the Naked Mountain), and the ancient tribal valleys of Hindukush."
    },
    tours: {
      badge: "Handpicked Expeditions",
      title: "Featured Tours & Itineraries",
      desc: "These premium routes represent the absolute pinnacle of trekking, photography, and cultural immersion in Gilgit-Baltistan.",
      price: "Price",
      originalPrice: "Original",
      duration: "Duration",
      difficulty: "Difficulty",
      bookBtn: "Book Secure Spot",
      detailsBtn: "Detailed Itinerary",
      wishlistAdded: "Saved to wishlist!",
      wishlistRemoved: "Removed from wishlist",
      noResults: "No expeditions match your parameters. Try broadening your keywords!"
    },
    fleet: {
      badge: "Integrated Mountain Transport",
      title: "High-Altitude Spec Rugged Fleet",
      desc: "Our private vehicles are fully integrated into our standard expeditions. We also offer private direct charter hire with elite mountain-vetted drivers who double as terrain guides.",
      categoryLabel: "Fleet Vehicle Class",
      allFleet: "All Fleet",
      luxurySuv: "Luxury SUVs",
      commuters: "Commuters & Vans",
      offroad: "Off-Road Jeeps",
      tourCoaches: "Tourist Coaches",
      rate: "Rate",
      day: "day",
      fullSpecs: "Full Specs",
      bookRental: "Book Rental",
      trustTitle: "Strict Pro-Level Mountain Maintenance Standards",
      trustDesc: "Unlike local transport unions whose cars are rented raw, our fleet undergoes an exclusive 48-item mechanical checklist before every mountain route assignment. We monitor brake fluid water boiling points, dual transfer-gear fluids, high-altitude cooling system gaskets, and specify only premium off-road tread-depth tires.",
      trustBadge: "Safety Vetting Certificate",
      trustCheck1: "Spare Parts redundancy",
      trustCheck2: "Redundant GPS trackers",
      trustCheck3: "24/7 Satellite rescue linkup",
      formBadge: "Flexible Rental Inquiry",
      formTitle: "Charter Fleet Booking Engine",
      formDesc: "Enter details below. Our transit division desk reaches out via email/WhatsApp within 4 hours with final logistics proposals.",
      selectVehicle: "Select Fleet Vehicle *",
      fullName: "Full Name *",
      email: "Email Address *",
      phone: "WhatsApp Contact *",
      startDate: "Departure Date *",
      rentalLength: "Rental Length",
      targetValleys: "Target Valleys *",
      driverPreference: "Driver Services Preference",
      withPilot: "With Certified Mountain Pilot",
      withPilotDesc: "Highly recommended. Extreme high altitude tracks demand specialized local reflexes. Driver board and meals handled fully by us.",
      selfDrive: "Self-Drive Vetted Vehicle Hire",
      selfDriveDesc: "Requires verified off-road active license submission, local security deposit, and structured orientation vetting before keys are handed over.",
      specialCargo: "Special Cargo / Itinerary specifications",
      submitRequest: "Submit Fleet Charter Request",
      charterLogged: "Charter Request Logged!",
      voucherTitle: "Voucher Code Reference",
      selectedVehicleLabel: "Selected Vehicle",
      targetValleysLabel: "Valleys target",
      voucherDuration: "Voucher duration",
      guidanceLabel: "Guidance services",
      dispatchedMsg: "Our dispatcher will ring or text your WhatsApp number within 4 hours. Thank you!",
      configureAnother: "Configure another vehicle"
    },
    tourDetail: {
      title: "Expedition Master Itinerary",
      highlightsTitle: "Expedition Highlights",
      itineraryTimeline: "Day-by-Day Timeline Guide",
      difficultyRating: "Terrain Difficulty",
      closeDetails: "Close Details"
    },
    booking: {
      title: "Secure Booking Reservation",
      submitBtn: "Submit Secure Reservation",
      successTitle: "Reservation Placed Successfully!",
      successDesc: "Your high-altitude itinerary has been locked. The logistics coordination desk is preparing your permits, mountain guides assignments, and safety protocols.",
      voucherRef: "Reservation Reference ID",
      fullNameLabel: "Primary Traveler",
      valleysLabel: "Expedition Route",
      durationLabel: "Standard Duration",
      vettedLabel: "Vetting Class",
      vettedVal: "Indigenous mountain guides & cooks verified",
      contactNotice: "A secure invoice, passport ledger portal, and packing validation checklist have been dispatched to your email address.",
      totalDue: "Estimated Deposit Due",
      closeWindow: "Close Window",
      formSubtitle: "Please fill in your primary traveler documentation details to register your Karakoram or Pamir passage permit."
    },
    blog: {
      badge: "Travel Guide Blog",
      title: "The Expedition Archives",
      desc: "Inside accounts, altitude adaptation research, gear reviews, and landscape portfolios prepared by Karakoram veterans.",
      searchPlaceholder: "Search guide archive...",
      authorPrefix: "Written by",
      readMore: "Read Complete Guide",
      shareBtn: "Share Article",
      shareSuccess: "Link copied to clipboard!",
      noBlogs: "No articles found matching that archive search."
    },
    contact: {
      badge: "Get in Touch",
      title: "The Transit Control Desk",
      desc: "Reach our command office 24 hours a day for direct custom route requests, emergency heli-evacuation coordination, or general questions.",
      telephoneSupport: "Telephone Support",
      telDesc: "Call us for urgent rescue dispatch, permit tracking, or direct booking.",
      telDetail: "+92 345 554 4099",
      emailQueries: "Electronic Queries",
      emailDesc: "Send custom itineraries, corporate booking requests, or media items.",
      emailDetail: "info@northboundtours.pk",
      registeredOffice: "Northern HQ Office",
      officeDesc: "Command headquarters, transit fleet yard, and permit liaison office.",
      officeLocation: "Shigar Road gateway, Skardu, Gilgit-Baltistan, Pakistan",
      formSubtitle: "Secure Integrated Route Inquiry Portal",
      formDesc: "Have a customized trekking project or corporate expedition? Detail your dream valley nodes below.",
      fullName: "Full Name *",
      email: "Email Address *",
      subject: "Inquiry Subject *",
      message: "Your Message *",
      submit: "Submit Integrated Route Inquiry",
      successTitle: "Electronic Form Transmitted!",
      successDesc: "Your mountain routing query has been parsed by our regional desk. A senior guide coordinator will follow up on WhatsApp or Email within 4 hours.",
      refLabel: "Transmission ID",
      backBtn: "Submit Another Inquiry"
    },
    footer: {
      desc: "Northbound Tours is Northern Pakistan’s premier, award-winning destination management agency. We safely spearhead expeditions, cultural tracks, and family honeymoons across Gilgit-Baltistan’s iconic valleys.",
      license: "License No: GB-DFS-79021-T",
      quickLinks: "Quick Navigation",
      contactInfo: "Transit Command Info",
      accreditation: "Pakistan Tourism Board (PTDC) Accredited Operator",
      allRights: "Northbound Tours Pakistan. Developed with elegant React capabilities. All rights reserved.",
      madeWith: "Made with"
    }
  },
  zh: {
    nav: {
      home: "首页",
      destinations: "旅游目的地",
      itineraries: "精选路线 & 攻略",
      exploreAdventures: "极限探险",
      trekking: "登山徒步",
      honeymoon: "蜜月奢享",
      mountaineering: "雪峰攀登 & 攀冰",
      cultural: "人文探索",
      festivals: "传统节日",
      buddhist: "佛教朝圣",
      camping: "篝火与露营",
      women: "女性专属行程",
      weather: "地图与天气",
      gpx: "离线行程 & GPX地图",
      visa: "签证与NOC指南",
      builder: "定制行程",
      map: "交互式徒步地图",
      vehicles: "专业车队",
      blog: "旅行指南博文",
      vloggerHub: "游客故事与Vlogger中心",
      contact: "联系我们",
      navSub: "巴基斯坦北部",
      support: "24小时客服: +92 345 554 4099",
      favorites: "愿望清单",
      activeBookings: "我的预订清单"
    },
    common: {
      bookNow: "立即预订",
      viewDetails: "查看详情",
      learnMore: "了解更多",
      close: "关闭窗口",
      all: "全部",
      loading: "正在加载探索之旅...",
      days: "天"
    },
    hero: {
      badge: "众神宝座：喀喇昆仑大本营远征入口",
      title1: "探索自然神圣的奇迹",
      gradientText: "巴基斯坦北部巨峰",
      tagline: "体验安全、精心策划的专业登山远征，以及深入吉尔吉特、罕萨和斯卡杜壮丽冰川峡谷的轻奢文化体验之旅。",
      finderTitle: "交互式远征路线检索",
      byRegion: "地区分布",
      byKeyword: "关键字搜索",
      byDifficulty: "难度评级",
      selectRegion: "所有区域",
      selectDiff: "所有难度",
      keywordPlaceholder: "搜索山峰、山口、峡谷或村庄...",
      submitSearch: "探索发现远征路线",
      statsTours: "条验证成熟路线",
      statsSuccess: "登顶/徒步成功率",
      statsRescue: "卫星定位救援保障"
    },
    whyUs: {
      badge: "北部之旅的标准",
      title: "为什么高端探险家选择我们",
      desc: "即使身处完全与世隔绝的高海脉搏地带，也能安全高效地保障极限探险与奢华露营体验。",
      card1Title: "顶级高空安全保障",
      card1Desc: "配备卫星双向通讯机、备用便携式高容量氧气瓶、专业创伤医疗箱及全程高度监测监控。",
      card2Title: "100% 当地向导团队",
      card2Desc: "我们的高海拔挑夫、协作及厨师团队均为土生土长的巴尔蒂和罕萨登山探险专家，福利待遇丰厚合法。",
      card3Title: "荒野奢享豪华露营",
      card3Desc: "全进口多层保暖球形穹顶帐、加热双层就餐帐，以及特聘主厨烹调热腾腾的当地有机养生佳肴。"
    },
    destinations: {
      badge: "探索神圣高地",
      title: "三大传奇枢纽核心",
      desc: "巴基斯坦北部由三大传奇的山区枢纽构成，每一个枢纽都提供独特的海拔入口、波澜历史和截然不同的高山微气候。",
      overviewTab: "区域全景概览",
      weatherTitle: "当前高山实时气候预估",
      skarduDesc: "斯卡杜是前往喀喇昆仑山脉最雄伟巨峰（包括K2、布洛阿特峰和马 sherbrum 峰）的必经基地。这里被壮丽的冷水高山湖、斯加尔浩瀚冰川沙丘和古老山巅要塞合围，极其震撼。",
      hunzaDesc: "罕萨峡谷被美誉为现实中的香格里拉。白杨林在蓝天白云下熠熠生辉，杏花与红叶在 Rakaposhi 雪山巨大的冰壁投影下叠层生长。这里的山民因长寿、大方与热情而闻名，充满进取的当代高原氛围。",
      gilgitDesc: "吉尔吉特是连接古丝绸之路的历史、商业枢纽和行政中心。它是前往令人神往的仙女木屋草甸（Fairy Meadows）、南迦帕尔巴特峰（裸山）巨大冰川牧场以及兴都库什山脉古老部落深谷的唯一前哨站。"
    },
    tours: {
      badge: "精心为你定制",
      title: "精选路线 & 探险游记",
      desc: "这些世界顶级的高海拔远征、摄影创作以及文化人文探索路线，代表吉尔吉特-巴尔蒂斯坦的极高水准。",
      price: "预算费用",
      originalPrice: "原价",
      duration: "行程周期",
      difficulty: "难度系数",
      bookBtn: "安全预订席位",
      detailsBtn: "具体每日日程",
      wishlistAdded: "已加入愿望清单！",
      wishlistRemoved: "已从愿望清单中移除",
      noResults: "未找到符合过滤条件的远征活动。请尝试减少或更换您的关键字！"
    },
    fleet: {
      badge: "全地域山区智能交通",
      title: "全天候、高排量、非凡越野车队",
      desc: "我们的专车车队已无缝嵌入常规团队游中，同时也向个人、科考队或摄影团队提供搭载精练山区老司机的包车业务。",
      categoryLabel: "车队车辆级别",
      allFleet: "全部越野车辆",
      luxurySuv: "豪华越野 SUV",
      commuters: "多功能商旅接驳客车",
      offroad: "极限四驱拉力野吉普",
      tourCoaches: "中大型高端旅游中巴",
      rate: "参考价格",
      day: "天",
      fullSpecs: "车辆技术明细",
      bookRental: "预订此款车辆",
      trustTitle: "严苛到每一个螺丝的保障标准",
      trustDesc: "与本地散乱车辆不同，我们的越野和客车在执行每一次高海拔山区任务前均需通过48项极其周密的机械检修。包括分析制动液沸点、机械四驱分动器和耐高压缸盖密封垫圈，并且我们强制更换全新的深胎纹全地形轮胎。",
      trustBadge: "车辆安全认证证书",
      trustCheck1: "常备红利级零配件储备",
      trustCheck2: "双冗余防丢 GPS 跟踪模块",
      trustCheck3: "24/7 全时卫星求援联动",
      formBadge: "非预设路线包车询价",
      formTitle: "专属包车及定制询价系统",
      formDesc: "填写下方表格，我们的北部物流交通调度中心将在4小时内通过电子邮件或 WhatsApp 主动联系您，提供最具性价比的出行路线包车建议。",
      selectVehicle: "请选择所需车型 *",
      fullName: "主联系人姓名 *",
      email: "电子邮件地址 *",
      phone: "WhatsApp 联系电话 *",
      startDate: "包车启程日期 *",
      rentalLength: "租赁总时长",
      targetValleys: "意向游玩峡谷节点 *",
      driverPreference: "是否需要配置司机",
      withPilot: "配置金牌高山特种驾控员（强烈推荐）",
      withPilotDesc: "强烈推荐。巴基斯坦北部悬崖砂石盘山路极其险峻，要求极其特殊的高山路感与紧急避险身体记忆。司机的随车吃住全由我们解决，无需游客承担。",
      selfDrive: "裸车自驾租赁",
      selfDriveDesc: "仅接受深度山地驾驶执照核验，需缴纳当地一笔大额保证金，且行前需参加为期2小时的高山实地急转特训通过后方可移交钥匙。",
      specialCargo: "特别货物装载、科考雷达设备或多语言司机要求...",
      submitRequest: "提交越野包车租赁申请",
      charterLogged: "越野租赁申请已入库！",
      voucherTitle: "租赁确认凭证号",
      selectedVehicleLabel: "预约租赁车型",
      targetValleysLabel: "服务目标区域",
      voucherDuration: "预订租赁天数",
      guidanceLabel: "驾驶向导服务",
      dispatchedMsg: "物流交通调度主任将在4小时内通过 WhatsApp 电话或海外短信与您直接确认。非常感谢！",
      configureAnother: "重新配置及租用其他车型"
    },
    tourDetail: {
      title: "远征及文化游主日程安排表",
      highlightsTitle: "精彩体验核心亮点",
      itineraryTimeline: "每日深度活动细化timeline指南",
      difficultyRating: "地形挑战评估",
      closeDetails: "关闭日程表"
    },
    booking: {
      title: "喀喇昆仑/喜马拉雅通行通行预定",
      submitBtn: "提交远征位置预订申请",
      successTitle: "贵宾席位及特许证预定锁定！",
      successDesc: "您的神圣之旅日程已录入。我们的北部特许证件事务部、金牌高山向导科及后勤组已启动该路线对应的协作分配及军方/旅游局许可证代办手续。",
      voucherRef: "电子确认凭证凭单统一编号",
      fullNameLabel: "首要登记旅客",
      valleysLabel: "远征路线名称",
      durationLabel: "标准活动周期",
      vettedLabel: "后勤标准核定",
      vettedVal: "全队配发特种急救包、卫星通讯，持证原籍向导协作已排班",
      contactNotice: "预定细节确认书、护照扫描上传窗口以及高山保暖服装装备包建议清单已发送至您的电子邮箱。",
      totalDue: "待付款估算押金 (美元)",
      closeWindow: "关闭弹窗",
      formSubtitle: "请如实并精确输入您护照或身份证上的信息，以便用于办理进入吉尔吉特-巴尔蒂斯坦边防、K2军事特区及罕萨敏感边境管理区的预审材料登记。"
    },
    blog: {
      badge: "旅行指南博文",
      title: "远征档案馆与科学游记",
      desc: "由多名完成了多次喀喇昆仑八千米攀登、大本营穿越的老登山家撰写的装备评测、高反安全适应及风景摄影札记。",
      searchPlaceholder: "在博文档案馆内搜索...",
      authorPrefix: "作者：",
      readMore: "阅读博文全篇",
      shareBtn: "分享此篇指南",
      shareSuccess: "博文分享链接已复制到剪贴板！",
      noBlogs: "在档案馆中未找到符合关键词的专栏博文。"
    },
    contact: {
      badge: "联系我们",
      title: "北部指挥调度总台",
      desc: "如果遇到突发险情需直升机救援配合，或有非常规科考路线定制、军警联络通行证事务，请24小时直接联系我们的斯卡杜及伊斯兰堡联络处。",
      telephoneSupport: "紧急电话呼叫中心",
      telDesc: "用于突发落石险情、野外接送调度、特许许可证紧急状态跟踪确认。",
      telDetail: "+92 345 554 4099",
      emailQueries: "电子邮件咨询",
      emailDesc: "用于接收复杂的多节点高空飞行定制路线图、商务团建及多媒体拍摄申请书。",
      emailDetail: "info@northboundtours.pk",
      registeredOffice: "北部运营中心地址",
      officeDesc: "斯卡杜大本营后勤保障基地、重型特种车队总车场、协作联络科。",
      officeLocation: "Pak-China Silk Road Complex, Shigar Road gateway, Skardu, Gilgit-Baltistan, Pakistan",
      formSubtitle: "高海拔探险/深度文化定制线路直联入口",
      formDesc: "是否有特定的科学考察规划或徒步挑战抱负？告诉我们您的时间跨度及目标主峰山头。",
      fullName: "尊称姓名 *",
      email: "电子邮件 *",
      subject: "咨询事务主题 *",
      message: "详情阐述 *",
      submit: "提交北部线路定制、越野定制申请",
      successTitle: "探险信息已加密发送！",
      successDesc: "您的定制方案已被斯卡杜总部常驻协调官接手。我们的高级登山策划主任会在4小时内通过 WhatsApp 聊天软件为您发送第一版草拟大纲与预算清单。",
      refLabel: "本次联络编号 ID",
      backBtn: "提交另一份定制咨询表单"
    },
    footer: {
      desc: "Northbound Tours 是巴基斯坦北部屡获殊荣的领先级地接社及特种登山探险策划机构。我们安全高效地领导了数百次喀喇昆仑、喜马拉雅雪峰攀登、高原荒野野营、蜜月自驾文化长廊游等高品质行程。",
      license: "巴基斯坦经营许可证号: GB-DFS-79021-T",
      quickLinks: "系统中心快速导航",
      contactInfo: "应急与保障通信通道",
      accreditation: "巴基斯坦国家旅游局（PTDC）白名单金牌指定旅行探险及救援保障承包商",
      allRights: "巴基斯坦 Northbound Tours 探险管理机构。基于 React 模块化开发。保留所有权利。",
      madeWith: "执着匠心研发"
    }
  }
};

export const TOURS_DATA_TRANSLATIONS: Record<'en' | 'zh', TranslatedTour[]> = {
  en: [
    {
      id: "k2-base-camp",
      title: "K2 Base Camp Concordia Trek",
      shortDescription: "Trek into the heart of the Karakoram Range to Concordia, where four of the world’s 8,000-meter peaks meet in a spectacular amphitheater of ice.",
      longDescription: "The K2 Base Camp Trek via Concordia is widely considered one of the world’s top mountain expeditions. Starting from Skardu and driving to Askole, you will hike alongside the roaring Braldu River and step onto the massive Baltoro Glacier. Witness legendary peaks like Broad Peak, Gasherbrum, and the pristine, majestic pyramid of K2 itself. This trek is demanding but offers the ultimate reward for serious mountaineers and adventurers seeking raw Alpine wilderness.",
      highlights: [
        "Stand at Concordia, the 'Throne Room of the Mountain Gods'",
        "Gaze upon K2 (8,611m), Broad Peak, Gasherbrum I & II close up",
        "Walk across the mighty Baltoro and Godwin-Austen Glaciers",
        "Explore the ancient gateway town of Skardu and the Shigar Valley",
        "Experience authentic Balti culture and camp under a canopy of pristine stars"
      ],
      itinerary: [
        { day: 1, title: 'Arrival in Islamabad & Briefing', description: 'Arrive in Islamabad. Receive tour briefing at the tourism ministry. Dinner at Monal with panoramic city views.' },
        { day: 2, title: 'Spectacular Flight to Skardu', description: 'Take a thrilling scenic flight over the Himalayas and Karakorams to Skardu (2,230m). Spend the afternoon exploring the local bazaar and Kharpocho Fort.' },
        { day: 3, title: 'Acclimatization & Shigar Valley Drive', description: 'Acclimatize in Skardu. Drive to Shigar Valley to see the iconic 400-year-old Shigar Fort. Check gear and prepare bags.' },
        { day: 4, title: 'Jeep Drive to Askole Terminal', description: 'Depart Skardu in 4x4 rugged jeeps, traveling through deep mountain gorges, cross rope bridges, and arrive at Askole (3,000m), the last outpost of civilization.' },
        { day: 5, title: 'Trek from Askole to Jhola', description: 'Begin the trek. Hike along the Braldu River bank, crossing the foot of the Biafo Glacier. Arrive and camp at Jhola (3,200m).' },
        { day: 6, title: 'Trek from Jhola to Paiju', description: 'A steady climb up the valley. Catch your first glimpsed view of Masherbrum (7,821m). Rest and camp at Paiju (3,450m), nestled under leafy willows.' },
        { day: 7, title: 'Rest & Acclimatization at Paiju', description: 'A necessary rest day for acclimatization and health checks. Safe water protocols, basic trekking exercises, and a cultural feast of traditional Balti music by our local crew.' },
        { day: 8, title: 'Step onto the Baltoro Glacier to Khoburtse', description: 'Step onto the snout of the Baltoro Glacier. Negotiate moraines to reach Khoburtse (3,930m) with spectacular views of Great Trango Towers.' },
        { day: 9, title: 'Trek to Urdukas High Camp', description: 'A relatively short but demanding hike over rocky glacier paths. Arrive at Urdukas (4,130m), a dramatic grassy campsite perched high above the lateral glacier swell.' },
        { day: 10, title: 'Trek to Goro II', description: 'Hike directly onto the glacier core. Pass the massive ice towers called seracs. Sleep at Goro II (4,350m), surrounded by giant walls of white granite.' },
        { day: 11, title: 'Arrival at Concordia', description: 'Hike to Concordia (4,600m). Witness K2 rise from the valley in peerless, towering geometry. Enjoy unbelievable sunrise and sunset views.' },
        { day: 12, title: 'Excursion to K2 Base Camp', description: 'An optional, intense 10-hour round trip hike to K2 Base Camp (4,970m) and the Art Gilkey Memorial. Return to Concordia campsite by evening.' },
        { day: 13, title: 'Begin Descent back to Goro II', description: 'Begin your return journey. Feel the welcome swell of thicker air as you descend back to Goro II.' },
        { day: 14, title: 'Descent to Urdukas', description: 'Retrace paths back to the Urdukas campsite. Relax on solid soil.' },
        { day: 15, title: 'Trek to Paiju', description: 'Descend through glaciers to the campsite of Paiju.' },
        { day: 16, title: 'Trek to Jhola', description: 'Return trek to Jhola along the Braldu River.' },
        { day: 17, title: 'Walk back to Askole', description: 'Final day of trekking. Walk back to Askole village, celebrate successful trek with team.' },
        { day: 18, title: 'Jeep Ride to Skardu', description: 'Board the 4x4 jeeps and ride back to Skardu. Hot showers and comfortable beds await!' },
        { day: 19, title: 'Skardu Sightseeing & Rest', description: 'Relax in Skardu. Visit Satpara Lake, Kachura Lake (Shangrila Resort), and the breathtaking Cold Desert of Shigar.' },
        { day: 20, title: 'Fly back to Islamabad', description: 'Fly back to Islamabad (weather permitting). Backup road travel window if flights are grounded.' },
        { day: 21, title: 'Departure & Farewells', description: 'Airport transfers for flight departures home. End of legendary Karakoram journey.' }
      ]
    },
    {
      id: "hunza-cultural-tour",
      title: "Hunza Valley & Khunjerab Pass Cultural Tour",
      shortDescription: "Immerse yourself in spectacular Alpine scenery, ancient history, and the vibrant, welcoming culture of the progressive Hunza Valley.",
      longDescription: "The Hunza Valley is often celebrated as a real-life Shangri-La. Flanked by imposing mountains like Rakaposhi, Ultar Sar, and Ladyfinger Peak, this cultural tour takes you along the modern KaraKoram Highway (KKH). Explore medieval forts, stroll through lush apricot orchards, and journey to the world’s highest paved border cross at Khunjerab Pass (4,693m) bordering China. Known for longevity and hospitality, the people of Hunza will make you feel at home in their mountain paradise.",
      highlights: [
        "Explore the UNESCO-listed Baltit Fort and ancient Altit Fort",
        "Watch sunrise over Rakaposhi (7,788m) and Golden Peak from Duiker",
        "Cross the thrilling Hussaini Suspension Bridge over the Hunza River",
        "Boat ride on the magnificent, turquoise Attabad Lake",
        "Travel to Khunjerab Pass, the highest paved road border in the world"
      ],
      itinerary: [
        { day: 1, title: 'Islamabad to Chilas via KKH', description: 'Drive along the Karakoram Highway from Islamabad, passing through the Besham gorge and arriving at the riverside town of Chilas.' },
        { day: 2, title: 'Chilas to Karimabad, Hunza', description: 'Drive north. Stop at the Junction Point of three great mountain ranges (Himalayas, Karakorams, Hindu Kush) and view Rakaposhi Peak from the KKH. Arrive in Karimabad.' },
        { day: 3, title: 'Altit Fort, Baltit Fort & Karimabad Bazaar', description: 'Visit the 700-year-old Baltit Fort and the 900-year-old Altit Fort. Stroll through the cobblestone streets of Karimabad, sampling fresh Hunza walnut cake.' },
        { day: 4, title: 'Sunrise in Duiker & Hopar Glacier', description: 'Catch the brilliant sunrise over 11 mountain peaks from Duiker viewpoint. In the afternoon, cross to the Nagar Valley to explore the Hopar Glacier.' },
        { day: 5, title: 'Attabad Lake & Hussaini Suspension Bridge', description: 'Experience the striking blue Attabad Lake. Take a boat ride and navigate through the tunnels. Later, test your balance on Hussaini Suspension Bridge.' },
        { day: 6, title: 'Passu Cones Cathedral & Passu Glacier', description: 'Explore the scenic village of Passu. Hike to the viewing deck of the jaw-dropping Passu Cathedral Cones and the Passu Glacier snout.' },
        { day: 7, title: 'Sost Outpost to Khunjerab Pass Border', description: 'Drive to Pak-China Border at Khunjerab Pass (4,693m). Walk around the world’s highest ATM and spot Siberian ibex or Himalayan yaks. Return to Karimabad.' },
        { day: 8, title: 'Hunza Valley to Naran Valley', description: 'Begin journey back. Drive along KKH, turning into Babusar Pass (4,173m) with panoramic views. Descend into the green Naran Valley.' },
        { day: 9, title: 'Lake Saif-ul-Mulook & Islamabad Drive', description: 'Take 4x4 jeeps to the legendary, glass-like Lake Saif-ul-Mulook. Afterward, drive back to Islamabad for a celebratory completion dinner.' },
        { day: 10, title: 'Depart Islamabad', description: 'Check out of your hotel and transfer to Islamabad International Airport for your international departure flights.' }
      ]
    },
    {
      id: "fairy-meadows-trek",
      title: "Fairy Meadows & Nanga Parbat Base Camp Trek",
      shortDescription: "Journey to the mythical Fairy Meadows, a lush alpine pasture offering front-row views of the absolute vertical face of Nanga Parbat, the Killer Mountain.",
      longDescription: "Fairy Meadows (locally known as Joot) is an idyllic pine-scented pasture nestled under the gaze of the 8,126-meter-high Nanga Parbat. This tour combines an adventurous jeep ride on one of the world’s most famous mountain cliff trails with a gentle trek through fragrant pine woods. Waking up in comfortable wooden cabins to watch the dawn paint the massive snowy face of Nanga Parbat amber and pink is an experience that stays with you forever. From Fairy Meadows, hike to Beyal Camp and the base camp for a closer Alpine embrace.",
      highlights: [
        "Take the legendary, adrenaline-fueled 4x4 Jeep ride to Tato village",
        "Trek through lush green pine forests with streams of glacial meltwater",
        "Camp in cosy pine cabins at Fairy Meadows with clear views of 'Killer Mountain'",
        "Hike to Beyal Camp and Nanga Parbat’s Alfred Mummery Viewpoint (3,900m)",
        "Sit around glowing evening bonfires with locals under the Karakoram stars"
      ],
      itinerary: [
        { day: 1, title: 'Arrive in Gilgit / Drive to Raikot Bridge', description: 'Fly from Islamabad to Gilgit. Board 4x4 vehicles and drive to Raikot Bridge on the Karakoram Highway. Overnight at Raikot.' },
        { day: 2, title: 'Legendary Jeep Ride & Trek to Fairy Meadows', description: 'Engage in a thrilling 2-hour jeep ride on the legendary Raikot cliff road to Tato Village. Begin a lovely 3-hour trek (hike or horseback) under pine trees to Fairy Meadows (3,300m).' },
        { day: 3, title: 'Wandering the Fairy Pastures', description: 'A relaxing day to explore the beautiful meadows. Walk to the quiet reflection pools that mirror Nanga Parbat’s massive north face. Overnight in wooden alpine cabins.' },
        { day: 4, title: 'Day Trek to Beyal Camp & Nanga Parbat Viewpoint', description: 'Trek further up valley to Beyal Camp (3,500m) and onward to the Alfred Mummery Ridge Viewpoint (3,900m). Watch avalanches safely rumble off the massive mountain face. Return to Fairy Meadows.' },
        { day: 5, title: 'Trek Down to Tato & Drive to Gilgit City', description: 'Hike back down to Tato village. Drive by jeeps back to Raikot Bridge, then luxury vehicle transfer to Gilgit. Explore Gilgit’s bazaar and the Cargo Suspension Bridge.' },
        { day: 6, title: 'Gilgit City Exploration & Historical Rock Carvings', description: 'Discover Gilgit including the 7th-century Kargah Buddha carved deep into a rock cliff, and relax by the Gilgit River.' },
        { day: 7, title: 'Return Journey to Islamabad via Naran', description: 'Enjoy a scenic, sweeping drive across the high Babusar Pass back down to Islamabad.' },
        { day: 8, title: 'Final Farewells & Airport Departure', description: 'Transfer to airport for your departures home. End of legendary pastures adventure.' }
      ]
    },
    {
      id: "heritage-horizons",
      title: "Heritage & Horizons: The Ultimate Hunza & Skardu Cultural Tour",
      shortDescription: "Uncover the majestic cultural archives, ancient castles, and acoustic folklore of Hunza and Skardu.",
      longDescription: "An unparalleled cultural pilgrimage across the roof of the world. Connect with hereditary valley guardians, trace defensive fortresses, and experience the warmth of indigenous Balti and Hunza hospitality.",
      highlights: [
        "UNESCO Baltit and Altit Fort private tours with specialized curators",
        "Overnight stay inside the 400-year-old historic Shigar Fort Estate",
        "Peaceful sunset reflections at Lower and Upper Kachura Lake",
        "Authentic acoustic concert with traditional dadang and dammal drums",
        "A culinary cooking school class featuring Diram Pitti"
      ],
      itinerary: [
        { day: 1, title: 'Arrival in Skardu & Local Ancient Forts', description: 'Arrive in Skardu. Receive initial briefings and see the historic high-rising Kharpocho Fort over the Indus.' },
        { day: 2, title: 'Shigar Palace Journey', description: 'Cross dry sand deserts to the legendary Shigar Fort. Dine on heirloom orchard crops.' },
        { day: 3, title: 'Chaqchan Mosque Curation', description: 'Explore the 700-year-old interlocking timber Chaqchan Mosque of Khaplu Valley.' },
        { day: 4, title: 'Kachura Lakes Expedition', description: 'Walk around Upper Kachura waters. Spend night in Shangrila Resort gardens.' },
        { day: 5, title: 'Silk Road Run to Karimabad', description: 'Join the Karakoram Highway (KKH), heading into Karimabad Hunza with majestic views of Rakaposhi.' },
        { day: 6, title: 'Citadels of Baltit & Altit', description: 'Full day exploration of the high hanging UNESCO Baltit Fort and Altit Fort gardens.' },
        { day: 7, title: 'Soundscapes of the Shaman', description: 'Climb to Duiker. Take part in a private concert of traditional dadang drums.' },
        { day: 8, title: 'Boat Cruise on Turquoise Attabad', description: 'Boat cruise on Attabad Lake, and wander the historic suspension bridge of Hussaini.' },
        { day: 9, title: 'Continental Heights of Khunjerab', description: 'Ascend to Pak-China border at 4,693m. Spot yaks and wild ibex before returning.' },
        { day: 10, title: 'Capital Returns & Farewell', description: 'Scenic high-altitude flight back to Islamabad. Stroll Benazir handicraft bazaars.' }
      ]
    }
  ],
  zh: [    {
      id: "k2-base-camp",
      title: "K2 乔戈里峰 Concordia 冰川大本营远征",
      shortDescription: "深入喀喇昆仑山脉核心，抵达著名的干城章嘉协和广场 (Concordia)。这里是四座世界最顶级的八千米雪峰交汇的壮丽冰川舞台。",
      longDescription: "沿着 Baltoro 冰川徒步至 K2 乔戈里峰大本营被举世公认为地球上最震撼的荒野远征路线。从斯卡杜出发，乘坐重型越野吉普行至 Askole 越野终点，步入汹涌咆哮的布拉多河谷，踩上庞大的 Baltoro 冰川。你将亲身环绕布洛阿特峰、加舒尔布鲁木峰以及神圣完美、高耸入云的 K2 冰雪金字塔。此徒步极具挑战，但对寻找高海拔纯粹震撼体验的探险家而言是终极一生的巅峰馈赠。",
      highlights: [
        "驻足著名的 Concordia 协和广场，仰望全球‘众神宝座中心庭院’",
        "360度近距离对视 K2 乔戈里峰 (8,611m)、布洛阿特峰和加舒尔布鲁木一/二峰",
        "行军跨越庞大庄严的 Baltoro 大冰川与 Godwin-Austen 动人冰河",
        "环游拥有数百年丝路文明的历史边陲门户斯卡杜小镇与静谧的希加尔深谷",
        "体验原汁原味的巴尔蒂(Balti)民族土著歌舞，在不可思议的零光害星空穹顶下入梦"
      ],
      itinerary: [
        { day: 1, title: '抵达伊斯兰堡 & 行前通报会', description: '抵达巴基斯坦首都伊斯兰堡。在国家旅游部举行行前许可证及安全通报。晚上在 Monal 山顶餐厅享用欢迎晚宴，俯瞰全城霓虹。' },
        { day: 2, title: '飞往斯卡杜的高空雪山画卷航线', description: '搭乘罕见的极高空险峻航班。飞机将擦过南迦帕尔巴特峰等喜马拉雅及喀喇昆仑巨厚雪峰，降落于斯卡杜（海拔2,230米）。下午逛当地巴尔蒂集市和古老的城堡。' },
        { day: 3, title: '高度适应性训练 & 希加尔古堡之旅', description: '在斯卡杜进行海拔阻氧过渡，驱车前往希加尔谷观摩400年历史的希加尔古堡（由阿卡汗基金会修复）。清点高山重型行李，打包分发。' },
        { day: 4, title: '重型越野吉普深入 Askole 野外终点', description: '乘坐4x4越野硬派吉普，穿过陡峭、狭窄且不断落石的峡谷，穿过两岸悬崖荡悠悠的索桥，抵达徒步总起点 Askole 村（海拔3,000米）。这里是现代文明的最后前哨。' },
        { day: 5, title: 'Askole 启程徒步自 Jhola 营地', description: '背上行囊正式踏上远征。沿着咆哮的布拉多河卵石石滩向上攀登，并横穿索拉等冰川蛇形舌。在 Jhola 营地（海拔3,200米）扎营野餐。' },
        { day: 6, title: 'Jhola 向上挺进至 Paiju 绿洲营地', description: '在荒凉的石滩上稳步爬升。午后，Masherbrum (玛夏布鲁姆神峰，7,821米) 巨大的白璧将在两山夹缝中震撼现身。傍晚抵达被高山柳树环抱的 Paiju 营地（海拔3,450米）宿营。' },
        { day: 7, title: 'Paiju 营地休整 & 高海拔过渡适应', description: '法定的休息休整日。在这里，高山向导组将执行严格的水过滤监测、血氧测试、安全登山拉练。晚上，当地巴尔蒂向导协作会生起篝火，敲起手鼓，载歌载舞。' },
        { day: 8, title: '步入 Baltoro 庞大冰川核心至 Khoburtse', description: '在此告别泥土，正式踩上黑白交织、冰缝肆虐的 Baltoro 大冰川。越过复杂起伏的终碛垄，下午抵达 Khoburtse 营地（3,930米），著名的川口塔群（Trango Towers）如擎天石矛般挺立天际。' },
        { day: 9, title: '穿越冰川碎石攀登 Urdukas 悬壁高山营地', description: '今天路程虽短但极考验平衡。沿着堆满大碎石的斜坡爬上 Urdukas 营地（海拔4,130米）。这是一个罕见的、生长有高山野草的高台，正面俯瞰整条 Baltoro 冰川的波澜壮阔。' },
        { day: 10, title: '挺进 Goro II 冰上营地', description: '切入冰川中轴线，绕过一排排乳白色的巨型冰塔（Seracs）。今夜我们将扎营在坚硬多孔的 Goro II 核心层（海拔4,350米），四周完全被白色花岗岩雪脉和冰雪合围。' },
        { day: 11, title: '进驻 Concordia 协和广场（众神之神大厅）', description: '徒步4-5小时越过白垩交汇带抵达 Concordia（海拔4,600米）。在河谷正前方，一尊无可匹敌、气势吞天的冰雪金字塔——K2（乔戈里峰，8611米）将完整拔地而起。欣赏震撼终生的高山落日余晖。' },
        { day: 12, title: 'K2 冰川大本营绝命徒步远征 (可选)', description: '往返长达10小时的极限拉伸。我们将沿 Godwin-Austen 冰川向北走到 K2 登山大本营（4,970米）以及著名的纪念碑，向长眠在此的英烈致敬。傍晚返回 Concordia。' },
        { day: 13, title: '踏上返程，下撤回归 Goro II 营地', description: '惜别 Concordia。虽然仍踩在冰上，但由于重返低海拔，气压渐渐升高，氧气吸入会明显舒缓，肌肉疲劳感减半。' },
        { day: 14, title: '下撤至 Urdukas 草甸台地', description: '按原路折返，从冰川返抵 Urdukas。重新踩在绿草和松软的泥土上，享受踏实的地表宿营。' },
        { day: 15, title: '下撤并返抵 Paiju 绿洲营地', description: '连续跋涉下行，穿过泥石流缓冲区重新抵达温暖的 Paiju。' },
        { day: 16, title: '折返徒步抵达 Jhola 营地', description: '沿着河道下行，在舒缓的海拔中愉快步行回 Jhola 营地。' },
        { day: 17, title: '最后一公里徒步，荣耀重回 Askole', description: '最后一段徒步，重返 Askole 村落。晚上举办盛大的烤全羊暨答谢庆功宴，感谢与拥抱陪同我们同甘共苦的当地挑夫军团。' },
        { day: 18, title: '驱车折返斯卡杜大理石山庄', description: '重新登上越野四驱吉普，经历半天的颠簸，返抵斯卡杜。热水林浴和柔软的大床在等待着勇士！' },
        { day: 19, title: '斯卡杜高山圣景大环线奢游', description: '休整并休闲游览。造访 Satpara 高山天池、Shangrila 香格里拉 Resort 所在地 Kachura 湖、以及萨尔法兰加（Sarfaranga）奇妙的冷沙漠。' },
        { day: 20, title: '高空飞回伊斯兰堡', description: '如天气清朗，搭机飞回伊斯兰堡。如遇雷暴等恶劣阻航，则转为由豪华考斯特中巴沿 Karakoram 公路连夜陆路撤离。' },
        { day: 21, title: '告别巴国 & 飞返出发地', description: '专车送往伊斯兰堡国际机场。协助办理行李直挂，依依惜别巴基斯坦北部的喀喇昆仑壮志雄风。' }
      ]
    },
    {
      id: "hunza-cultural-tour",
      title: "罕萨风之谷与红其拉甫中巴国境口岸心印人文之旅",
      shortDescription: "浸润在如同梦幻阿尔卑斯般的杏花森林、波澜壮阔的千年丝绸之路史诗、以及巴北部最开放进取的罕萨民族纯朴民风中。",
      longDescription: "罕萨谷地（Hunza）被称为喜马拉雅和喀喇昆仑群山深处真正的香格里拉遗落草堂。这里被 Rakaposhi (雷克波西，7788米) 等一系列如刀刻般的恐怖冰雪刀脊紧紧抱合。我们的文化观光线路主要沿着被誉为‘世界第八大奇迹’的中巴友谊喀喇昆仑公路（KKH）推进，探索千年石头古堡，穿梭在无边无际的杏树森林，并朝圣世界上海拔最高的高山公路国界口岸——中巴红其拉甫山口（海拔4,693米）。",
      highlights: [
        "拜谒被联合国教科文组织(UNESCO)列入文化遗产、守望整个深谷的 Baltit 石头要塞和古老的 Altit 城堡",
        "在 Duiker 鹰巢居高临下守候 Rakaposhi (7,788m) 庞大雪壁被万道晨光染红的罕见景观",
        "在 Hussaini（胡塞尼）巨大的吊索拉力悬桥上摇晃，挑战你的胆识与平衡极限",
        "乘坐快艇巡游 Attabad（阿塔巴德）神话般宝石蓝的巨大高山堰塞堰塞湖",
        "巡礼中巴红其拉甫国境界碑，参观世界上海拔最高并可正常使用的自动柜员机(ATM)"
      ],
      itinerary: [
        { day: 1, title: '伊堡出发沿 KKH 挺进 Chilas', description: '从伊斯兰堡驱车启航。沿着举世闻名的喀喇昆仑公路向北进发，越过贝沙姆恐怖大峡谷，傍晚抵达位于印度河两岸干旱绝壁之中的 Chilas 哨所小镇。' },
        { day: 2, title: 'Chilas 北上进驻罕萨核心 Karimabad', description: '今天公路风景渐入佳境。下午，中巴公路将停靠在著名的‘三山汇聚点’（喜马拉雅、喀喇昆仑、兴都库什在印度河畔的历史碰撞节点），并在 Rakaposhi 峰巨大的垂直落差路标前打卡。傍晚抵达罕萨首府 Karimabad。' },
        { day: 3, title: '两千年石头古堡深度探索 & 古老街道尝鲜', description: '深度探秘700年历史的 Baltit 宫殿和900年历史的 Altit 水利要塞。下午在 Karimabad 卵石街道漫步， sampling fresh 罕萨著名的核桃蜂蜜派，同温雅的当地妇女攀谈。' },
        { day: 4, title: 'Duiker 绝天鹰巢日出 & 霍帕尔黑冰川', description: '清晨5:00登上 Duiker 地，守望群山金光破晓。下午横穿罕萨河进入隔壁纳加尔（Nagar）深谷， 观察如黑巨兽一般、仍在不断隆隆运动的 Hopar 活土石冰川。' },
        { day: 5, title: 'Attabad 梦幻蓝湖巡航 & 惊悚 Hussaini 悬索吊桥', description: '造访因公元2010年山体大滑坡而在河床内突然坍塌汇聚成的 Attabad 绿松石堰塞湖，搭快艇在峭壁间飞驰。随后，体验全球闻名的 Hussaini 悬空绳吊桥。' },
        { day: 6, title: 'Passu Cones 特写机位 & 帕苏老冰川探秘', description: '探访淳朴的帕苏。这里是整个巴奔最出片的区域，一排排如教堂管风琴般的帕苏锥峰（Passu Cones，冰雪大教堂）直插云霄。我们将徒步至帕苏冰川的舌尖边缘拍照。' },
        { day: 7, title: '中巴边界口岸红其拉甫山口国界巡礼', description: '驱车越过巴奔最后一镇 Sost，向上爬升至红其拉甫山口（海拔4,693米）。在中巴界碑前同驻守在这的官兵拍照，在世界最高 ATM 寄送明信片，原路驱车返回罕萨。' },
        { day: 8, title: '罕萨谷地翻越 Babusar high 山口拉松回纳兰', description: '踏上归途。沿公路通过海拔4,173米的 Babusar 高山垭口， 鸟瞰雪山脊背，随之盘旋下降到松树森林、大河湍急的纳兰山区（Naran Valley）。' },
        { day: 9, title: 'Saif-ul-Mulook 传奇精灵天池 & 伊斯兰堡', description: '清晨转乘当地吉普车登上 Saif-ul-Mulook 神话湖。随后由纳兰驱车，告别高山，今晚返抵伊斯兰堡举办团聚总结大餐。' },
        { day: 10, title: '伊斯兰堡酒店退房 & 国际乘机离境', description: '收拾好您的喀喇昆仑纪念羊皮、干果和珍贵相机内存卡。送往伊堡国际机场。行程完美告捷！' }
      ]
    },
    {
      id: "fairy-meadows-trek",
      title: "仙女木屋木场与南迦帕尔巴特峰（死神之墙）惊异穿越",
      shortDescription: "深入探秘喜马拉雅西段起点南迦帕尔巴特峰，栖身芬芳四溢的松树仙女牧草场，推窗即可对视世界最恐怖、高达四千米的超巨垂直冰壁大银幕。",
      longDescription: "仙女木屋牧场（Fairy Meadows，当地语 Joot）是一个隐匿在海拔3300米的高原松林天堂。这条路线首先安排游客体验公认世界上最险、也最刺激的 Tato cliff 岩壁四驱吉普飞驰，之后带你漫步在清泉潺潺、落叶落红的松针泥地上。清晨推窗，看晨曦将巍峨突兀、被登山界称为‘杀手峰’的南迦帕尔巴特山（海拔8,126米）正面大冰壁涂成瑰丽柔美的金色、粉色与玫瑰紫。在这里我们将拉练至 Beyal 营地近看冰川坍塌落石。",
      highlights: [
        "挑战全球极限‘疯狂自媒体宠儿’ Tato 绝壁 4x4 Jeep 砂石漂移",
        "漫步在高山融雪汇聚出的清澈溪流和松鼠奔跑的喜马拉雅巨杉丛林中",
        "入住 Fairy Meadows 松木观景小栈，推窗对望喜马拉雅终极垂直 4,500 米落差死神正面墙",
        "日行跋涉至 Beyal 幽静小营地，朝圣传奇登山家Alfred Mummery（穆默里）的绝壁冰川观景脊(3,900米)",
        "在夜晚零光害星空和刺骨冷风下，同当地伊斯玛仪和巴尔蒂乐手一道围拢在大堂壁炉旁烤火唱歌"
      ],
      itinerary: [
        { day: 1, title: '飞抵吉尔吉特机场 / 驱车向 Raikot 索桥合围', description: '搭乘伊斯兰堡飞往吉尔吉特的支线双引擎飞机（风景极佳）。在吉尔吉特汇合，驱车沿 KKH 下行，傍晚在 Raikot Bridge 印度河河畔安营扎寨或入住汽车宾馆。' },
        { day: 2, title: '惊魂越野吉普漂移 & 仙女牧场针叶林徒步', description: '乘坐当地高山司机的 4x4 无门吉普，进行长达2小时的 Tato Cliff 盘山挂壁路肾上腺素漂移。在 Tato 温泉卸包，开始为期 3 小时的高氧针叶林漫步（可骑马）直至豁然开朗的仙女牧场（3,300米）。' },
        { day: 3, title: '仙女牧场与倒影天池微度假', description: '上午在草场上无所事事地晒太阳，下午探访可以倒影南迦帕尔巴特整个裸峰白色身影的微型静湖。夜晚入住温暖的实木小木屋。' },
        { day: 4, title: 'Beyal 营地拉练 & 南迦帕尔巴特 3900 米巨浪特写', description: '沿着山谷平缓上升，徒步至 Beyal 寂静营地（3,500米），之后穿越冷冽的冰碛碎裂带，登临著名的 Mummery 观景纪念脊。近听万吨冰川由于自重从悬崖上断裂崩溃产生的隆隆闷雷。傍晚返回仙女木屋。' },
        { day: 5, title: '下撤至 Tato 乘车重返吉尔吉特商业重地', description: '踩着落叶下行重返 Tato，重新换乘吉普下山到大桥。随后乘坐豪华保障轿车拉回北方首府吉尔吉特。参观连接古老要塞、在大河上摇曳的巨型绳桥。' },
        { day: 6, title: '吉尔吉特老城集市 & 卡尔加断崖七世纪浮雕石佛', description: '造访雕刻在悬崖深处的 7 世纪 Kargah 卡尔加摩崖雕花大佛。观察在多民族宗教征服中，这里神奇保留下来的人类佛教艺术绝响。' },
        { day: 7, title: '飞回或翻越 Babusar 垭口折回伊斯兰堡', description: '优先安排高空航班离港回京。如遭遇夏日侧风禁航，保驾专车将翻越 Babusar high road 将您稳妥送达伊斯兰堡。' },
        { day: 8, title: '离境返航', description: '提供专车送离酒店，协助航空公司贵宾值机。结束难忘的喜马拉雅巨木仙镜探索之行。' }
      ]
    },
    {
      id: "heritage-horizons",
      title: "遗珍与视界：罕萨与斯卡杜终极人文探索之旅",
      shortDescription: "深度解密罕萨与斯卡杜宏伟的自然遗珍、古老城堡和丝绸之路上的罕见乐理非遗。",
      longDescription: "一趟名副其实的世界屋脊精神朝圣。您将亲密对话罕萨王室家族掌故、抚摸古老土库堡垒的斑驳石墙，并深度融入巴尔蒂与胡扎原住民淳朴、长寿的山地生活哲学。",
      highlights: [
        "联合国教科文组织(UNESCO)登榜名构：巴尔蒂特、阿尔蒂特古堡特专享高级中文讲解",
        "入眠于数百载恢弘之希加尔老堡垒（皇家精品度假村），对话喜马拉雅与藏式石木结构营造精粹",
        "日落黄昏时分，于静谧的卡丘拉圣湖（Shangrila度假区）畔漫步，抓拍雪山倒影之空灵寂静",
        "专专场精修：由罕萨民俗音乐学校继承人，当场演奏濒临失传的古典鲁巴琴与苏尔奈木笛",
        "高山秘境厨房私塾：跟胡扎老婆婆学习压榨百年杏仁油，动手捂制象征新生与春分的‘迪拉姆·皮蒂’"
      ],
      itinerary: [
        { day: 1, title: '安抵斯卡杜：见对印度河畔古堡回响', description: '降落斯卡杜机场，迎面而来的是干燥凉爽的高原冷空气。下午游览宏伟的卡尔波乔古堡(Kharpocho Fort)。' },
        { day: 2, title: '静谧希加尔谷大老堡之约', description: '驱车驶入风景如画的希加尔皇家河谷。晚间入住由阿迦汗文化基金会修复的希加尔王府酒店。' },
        { day: 3, title: '恰克昌古老清真寺藏式榫卯', description: '瞻仰哈普鲁河谷拥有逾700年历史的恰克昌清真寺(Chaqchan Mosque)。它是本地区最古老的伊斯兰教建筑。' },
        { day: 4, title: '卡丘双湖镜面漫步与神仙传说', description: '游览令人窒息的卡丘拉双湖，同长寿老人们围炉煮热茶聊天。' },
        { day: 5, title: '翻越三山交汇奔赴罕萨首府', description: '沿着雄奇喀喇昆仑公路飞驰进入长寿之乡——罕萨谷 Karimabad。' },
        { day: 6, title: '巴巴特与阿尔蒂两千年堡垒对视', description: '探秘巴尔蒂特古堡(Baltit Fort)，研究历代罕萨米尔王冠；黄昏漫步阿尔蒂特堡果林。' },
        { day: 7, title: '大山音律拯救沙龙 & 萨满祭舞', description: '加冕台 Duiker 观金光群峰出。傍晚特约原作者传人为我们演奏达当鼓、达曼琴。' },
        { day: 8, title: '阿特巴德翡翠湖乘艇与胡塞悬索桥', description: '泛舟碧绿堰塞湖上，并小心步过著名的胡塞尼(Hussaini)空中吊桥。' },
        { day: 9, title: '世界极端高海拔 ATM 边疆山口朝圣', description: '挺进中巴边境红其拉甫山口(4,693米)，看界碑，寻觅野棕熊与山岩羚羊踪迹。' },
        { day: 10, title: '观景雪航班飞回首都与国际出港', description: '从吉尔吉特飞回伊堡，走进最后集市采购，带着一生的精彩回忆乘机回国。' }
      ]
    }
  ]
};

export const BLOGS_DATA_TRANSLATIONS: Record<'en' | 'zh', TranslatedBlog[]> = {
  en: [
    {
      id: "platform-feature-vr",
      title: "Platform Features: AR/VR Trek Previews and 360° Virtual Walkthroughs",
      category: "Platform Updates",
      excerpt: "Explore real landscapes in Hunza, Skardu, and Gilgit before you arrive with our new AR/VR Trek Previews and 360° Virtual Walkthroughs.",
      content: `## Step Into the Wild: AR/VR Trek Previews and 360° Virtual Walkthroughs

Welcome to the future of adventure travel. We are thrilled to announce our latest platform feature designed to bring the Karakoram directly to you: **AR/VR Trek Previews and 360° Virtual Walkthroughs**.

### Explore Real Landscapes Before You Arrive

Why simply read about the majestic Hunza Valley or the rugged peaks of Skardu when you can stand there virtually?
*   **Immersive 360° Views:** Pan, tilt, and explore high-definition 360° panoramas of iconic locations across Gilgit-Baltistan.
*   **AR Terrain Models:** Launch Augmented Reality directly from your mobile device to visualize the topographical scale of the trails and mountains right on your living room floor.
*   **Destinations Included:** From the Eagle's Eye view over Karimabad to the pristine alpine meadows of Fairy Meadows, get a true sense of scale and atmosphere before you book your ticket.

[📸 Insert 360° Interactive View of: Hunza Valley from Duikar Viewpoint]

### Virtual Camp Walkthroughs: Know Your Base

We understand that high-altitude trekking requires serious preparation. Our new Virtual Camp Walkthroughs remove the guesswork from your expedition:
*   **Inside the Dome:** Step inside a high-altitude expedition tent at 4,600m under K2. See exactly how your sleeping quarters, mess tent, and gear setups will look.
*   **Interactive Hotspots:** Click on specific gear and facilities within the virtual camp to learn about our remote Starlink setups, solar charging stations, and thermal insulation protocols.
*   **Peace of Mind:** See the exact quality of our base camp infrastructure, ensuring you feel secure and prepared for the harsh Karakoram environment.

[📸 Insert 360° Interactive View of: Concordia Expedition Base Camp under K2]

### Unmatched Preparation and Transparency

Our raw, authentic digital previews are more than just a visual treat; they are an essential tool for your expedition preparation.
*   **No Surprises:** We believe in absolute transparency. What you see in our VR previews is exactly what you will experience on the ground.
*   **Better Packing:** Visualizing the terrain and camp setups helps you make smarter decisions about what to pack and what to leave behind.
*   **Share the Adventure:** Show your family and friends exactly where you'll be trekking and camping, giving them peace of mind while you conquer the Savage Mountain.

[📸 Insert 360° Interactive View of: Alpine Sunset at Fairy Meadows]

Prepare for your Karakoram adventure with unprecedented clarity. Scroll down to try our interactive VR Preview widget and step into the wild today!`
    },
    {
      id: "karakoram-packing-guide",
      title: "The Ultimate Guide to Trekking in Karakoram: What to Pack",
      category: "Preparation & Gear",
      excerpt: "Trekking in the wilderness of Baltistan demands meticulous preparation. Find our expert packing list covering gear, insulation layers, hydration, and safety protocols for high altitudes.",
      content: `Trekking in the mighty Karakoram range is a lifetime dream for adventurers worldwide. However, unlike standard Alpine routes in Europe, the trails around Concordia, Baltoro, or Fairy Meadows are highly isolated, extreme, and completely off-grid. If you forget critical equipment, there are no outdoor shops nearby to bail you out.

Here is our ultimate packing checklist compiled by our chief mountain guides:

### 1. The Multi-Layer Thermal System
Temperatures on the glacier range from a sunny 20°C (68°F) during daytime climbs to -15°C (5°F) at night. We recommend the three-layer system:
*   **Base Layer:** Moisture-wicking merino wool or synthetic compression shirts. Avoid cotton at all costs; once wet, it remains cold.
*   **Insulation Layer:** A high-loft fleece jacket or active-fill synthetic jacket, followed by a heavy 800+ down parka for evenings at camp.
*   **Outer Shell:** A breathable, fully waterproof, and windproof GORE-TEX jacket and trousers to withstand sudden blizzards.

### 2. High-Altitude Footwear
Your feet are your vehicle. Don’t trust low-cut hiking shoes.
*   **Trekking Boots:** Stiff-soled, waterproof, ankle-high leather boots (broken in at least 3 months prior).
*   **Camp Shoes:** Soft, breathable down-filled booties or sturdy sandals with wool socks to air out your feet at night.
*   **Socks:** Multiple pairs of heavy-duty wool socks and thin liner socks to prevent friction blisters.

### 3. Sleeping and Camp Comfort
We spend weeks on glaciers. Good sleep translates to muscle recovery:
*   **Sleeping Bag:** Rated down to -20°C (-4°F). Down feathers pack smaller and offer superior heat-to-weight ratios.
*   **Matress:** Combining a closed-cell foam pad with an inflatable thermal mattress is essential to block the ground-frost rising from Baltoro Glacier.

### 4. Hydration & Safety Gear
*   **Water Filtration:** Bring dual-chamber flasks plus Katadyn filters or Chlorine tablets. Drinking raw glacier meltwater is a recipe for stomach complications.
*   **Solar Charger:** High-power solar panels (at least 21W) to charge cameras and satellite communicators in the bright mountain sun.

Preparation is key. Ensure your duffel bag remains under the porter limit of 15kg to respect the health and labor rights of our incredible mountain crew, and you are ready to meet the Throne Room of the Gods!`
    },
    {
      id: "autumn-in-hunza-photographer",
      title: "Autumn in Hunza: A Photographer’s Paradise",
      category: "Travel Guide & Culture",
      excerpt: "Each October, Hunza transforms into a breathtaking tapestry of fiery orange, gold, and crimson leaves juxtaposed against snowy summits. Learn how to capture this seasonal wonderland.",
      content: `When autumn arrives in Northern Pakistan, a profound silence falls over the valley of Hunza. The summer tourists return home, the crisp mountain air sharpens, and the entire landscape—from Karimabad to Passu—explodes into shades of deep amber, apricot gold, and rich crimson.

If you are a photographer, there is simply no place on Earth that rivals Hunza between mid-October and mid-November.

### The Golden Palette of Terraced Orchards
What makes Hunza unique is the farming culture. Over centuries, the residents have carved steep mountain slopes into terraced orchards of apricot, cherry, apple, and walnut trees. As winter approaches, these trees shut down their chlorophyll cycle in distinct stages, resulting in levels of yellow, orange, and red stacked vertically on the mountain walls.

When framed against the deep, turquoise rivers and the stark, white peaks of Rakaposhi (7,788m) or the jagged Passu Cones, the color contrast is absolutely mesmerizing.

### Top Photographic Viewpoints
1.  **Duiker Viewpoint (The Roof of Hunza):** Set up your tripod here at 5:30 AM. As the sun rises, it will strike the summit of Golden Peak and Rakaposhi long before the valley lightens. Your foreground will be golden-yellow trees covered in morning frost.
2.  **Attabad Lake Bridge:** Reflect the golden poplars lining the banks onto the glassy, deep-cyan glacier water.
3.  **Karimabad Cobblestone Streets:** Capture the village elders sitting outside, sorting dried apricots and walnuts under the shade of ancient orange poplars.

### Recommended Settings & Gear
*   **Lenses:** A versatile 24-75mm is great for street portraits and terraced orchards. But bring a telephoto lens (such as a 70-200mm or 100-400mm) to compress the massive peaks against the delicate, golden autumn branches.
*   **Filters:** A Circular Polarizer is non-negotiable. It cuts water glare on Attabad and pumps the contrast of the orange poplar leaves against the deep, high-altitude blue skies.

Hunza’s autumn is short, fragile, and intensely beautiful. It teaches us the grace of seasons transitioning. Book your ticket, pack your warmer jacket, and let the Karakoram colors inspire your soul!`
    }
  ],
  zh: [
    {
      id: "platform-feature-vr",
      title: "平台功能：AR/VR 徒步预览与 360° 营地全景漫游",
      category: "平台动态",
      excerpt: "体验全新 AR/VR 徒步预览与 360° 全景漫游功能，在抵达之前，身临其境地探索罕萨、斯卡杜和吉尔吉特的真实地貌。",
      content: `## 踏入荒野：AR/VR 徒步预览与 360° 全景漫游

欢迎来到探险旅行的未来。我们非常激动地宣布一项全新的平台功能，将喀喇昆仑的壮阔直接呈现在您眼前：**AR/VR 徒步预览与 360° 全景漫游**。

### 出发前探索真实地貌

当您可以虚拟站在那里时，为何仅限于阅读关于罕萨河谷的壮丽或斯卡杜的崎岖山峰的文字？
*   **沉浸式 360° 视图：** 尽情平移、倾斜，探索整个吉尔吉特-巴尔蒂斯坦标志性地点的高清 360° 全景图。
*   **AR 地形模型：** 直接从您的移动设备启动增强现实功能，在您的客厅地板上即可直观感受步道和山脉的地形规模。
*   **涵盖的热门目的地：** 从卡里马巴德的雄鹰视角，到仙女牧场纯净的高山草甸，让您在预订前就能真实感受环境与规模。

[📸 插入 360° 互动视图：从 Duikar 观景台俯瞰罕萨河谷]

### 虚拟营地漫游：提前了解您的“大本营”

我们深知高海拔徒步需要严密的准备。我们全新的虚拟营地漫游功能，为您扫除探险前的未知：
*   **走进穹顶帐篷：** 步入位于 K2 峰下 4600 米的高海拔探险帐篷。清楚了解您的睡眠区、餐厅帐篷和装备的实际布置。
*   **交互式热点：** 点击虚拟营地内的特定装备和设施，了解我们配备的偏远地区 Starlink 网络、太阳能充电站以及保温御寒协议。
*   **安心无忧：** 直观查看我们大本营基础设施的精准质量，确保您在这严酷的喀喇昆仑环境中感到安全与从容。

[📸 插入 360° 互动视图：K2 Concordia 探险大本营]

### 无与伦比的准备工作与透明度

我们未经修饰、真实呈现的数字预览，不仅是一场视觉盛宴，更是您探险准备不可或缺的工具。
*   **没有意外：** 我们信仰绝对的透明。您在 VR 预览中看到的，就是您在实地所将体验的。
*   **更聪明的打包策略：** 直观了解地形和营地设施，能帮助您更好地决定该带什么、留下什么。
*   **分享探险喜悦：** 向您的家人和朋友展示您即将徒步和露营的精准位置，当您征服“狂暴之山”时，也让他们更加安心。

[📸 插入 360° 互动视图：仙女牧场的高山日落]

现在就以史无前例的清晰视角，为您的喀喇昆仑探险做好准备。向下滑动，体验我们的交互式 VR 预览组件，今天就踏入荒野吧！`
    },
    {
      id: "karakoram-packing-guide",
      title: "喀喇昆仑极限野外徒步：主干高海拔登山打包及防护装备指南",
      category: "登山适应 & 装备学",
      excerpt: "在巴尔蒂斯坦（Baltistan）浩瀚的冰川腹地行走并野外生存需要极其考究和苛刻的后勤打包清单。这是一份由顶级协作组建议的保暖、野外过滤及高反自救攻略。",
      content: `到强大的喀喇昆仑大包穿越 Concordia、Baltoro 或者是 Fairy Meadows，是全球所有高海拔发烧友心中的终极一生的梦想。然而由于巴北部极端野外极高孤立性，这里没有任何可以临时补血的户外专卖店。一旦忘带核心保暖和涉水装备，严重的寒战高反可能中途终结你的梦想。

以下是我们巴北金牌总高山向导总结出来的骨底级极低温度打包通关单：

### 1. 三层保暖温度调节系统
冰川上的气温日内变化可从日光曝晒下的 20°C (68°F) 直坠至深夜冰川裂缝刮出的 -15°C (5°F)。我们强制推行三层穿衣标准：
*   **基础导汗层 (Base Layer):** 必须选用细美利奴羊毛或纯进口聚酯纤维排汗压缩内衣。禁止穿着棉质打底衫！棉吸汗后极难干，会加速失温。
*   **中层隔离蓄温 (Insulation Layer):** 选用高抓绒软壳或高科技中空合成纤维棉服，并针对营地静默期额外备置一件蓬松度大于800、充绒量250g以上的鹅绒帕克大衣。
*   **外层防风防水 (Outer Shell):** 配备有三层压胶、带腋下透气拉链的专业 GORE-TEX 防风防水冲锋衣裤，以应对突如其来的喀喇昆仑暴风雪。

### 2. 高海拔骨性坚硬鞋履
你的脚是你的车舵。不要信任任何低帮非防水徒步鞋！
*   **登山重装徒步靴:** 必须选用鞋底偏硬、高帮护踝、耐磨、涂有全防水蜡的牛皮登山靴（行前请务必至少穿着拉练磨合满3个月）。
*   **营地舒适鞋:** 准备柔软、可压缩的充绒营地套鞋暖脚，或一双用于配合重毛圈毛袜透气晾脚的户外拖鞋。
*   **专业登山袜:** 多双高比例美利奴羊毛登山厚袜以及超薄防磨线袜（可减少表皮擦伤产生水泡）。

### 3. 高质量冰上宿营睡具
我们需要连续在几百米厚的冰川面寝宿两周以上，睡眠是肌肉修复的关键：
*   **高海拔抗寒睡袋:** 极限温标需标定至 -20°C (-4°F) 以下。羽绒材质不仅重量轻体积小，其压缩回弹能力无出其右。
*   **物理双发泡防冻地垫:** 将抗穿刺闭孔发泡泡沫垫（铺在最下层阻隔冰渣）与高隔热 R 值充气气垫联运，是阻断从 Baltoro 冰面源源不断渗出的地漏地寒的必由之路。

### 4. 净水与卫星供电组
*   **双室物理滤水器:** 哪怕冰融水看上去碧蓝纯澈，实非完全安全，常夹杂微细矿粉及牦牛宿营残留病原。须用 Katadyn 重力袋或高纯度净水泡腾片后方可饮入。
*   **大功率太阳能折叠板:** 随包携带一个 21W 以上的高转化效能单晶硅太阳能电池板。在万里无云的外层暴晒阳光下，这能让你的相机和双向通信保持充沛储能。

备则无患。请务必将你的长条拖包总重控制在挑夫法定的 15kg 负重标准上限以内，以高度尊重我们无可挑剔的巴尔蒂（Balti）挑夫和向导们的劳权利益。做足功课，你便能够从容接受喀喇昆仑诸神的巍峨检阅！`
    },
    {
      id: "autumn-in-hunza-photographer",
      title: "罕萨深秋金叶：献给世界风光摄影师的世外桃源摄影指南",
      category: "风光摄影 & 度假文化",
      excerpt: "每年10月，罕萨峡谷化身为一条由红、橙、黄与蓝天、碧水、白峰织就的神话级魔幻地质盖毯。教你如何用长焦镜头压缩风暴雪峰下的绚烂色彩。",
      content: `当秋天的寒霜在10月中旬降临巴基斯坦北部，罕萨（Hunza）随之进入了一片神圣的寂静。喧闹的夏季车流返回，喀喇昆仑的高空大风刮走了浮尘，整条山谷——从卡里马巴德一路铺陈至帕苏锥子峰——全部融为火红、金黄与琥珀金的大型斑斓交响乐章。

对于全世界的风光、人文摄影师，每年10月中旬至11月中旬，世上没有任何一处地表的秋天色彩能够同罕萨比肩。

### 阶梯式杏林与雪国绝壁
罕萨最具特色的是其数百年沿袭下来的阶梯式农业开垦。当地先民在近乎70度落差的陡峭崖壁上，用石头层层堆叠成灌溉杏树、樱桃、苹果和胡桃树的层级果园。随着气温走低，植物阶段性关闭叶绿素，橙黄与暗红随海拔垂直分布。

当这幅油画框套入深邃蔚蓝的罕萨河、耀眼夺目的 Attabad 水色，以及白雪皑皑、雄踞在 Karimabad 头顶的 Rakaposhi 全白冰壁（7,788米）时，这种冷暖色差产生的情感张力极其强烈。

### 风光摄影三大神仙机位
1.  **Duiker 鹰巢（罕萨全景天台）:** 早上5:30前在杜伊克日出观景台架好你的三脚架。初生的太阳光线会首先击打在对面的 Golden Peak 和雷克波西峰的万丈绝壁上，而处于阴影中的山谷内层正是挂满晨霜的金黄色杏叶。这是一幅梦幻般的对比。
2.  **Attabad 湖畔大桥:** 清晨风静水止时，利用水面如冰一样的高偏光镜面效果，将两岸的金黄白杨完完整整地临摹在深蓝松石湖面中。
3.  **Karimabad 石头老街老建筑:** 用标准人像头，抓取在杏花树、高大白杨落叶阴影里，慢条斯理晾晒杏干与剥核桃的罕萨百岁老人。

### 推荐摄影镜头与滤镜选择
*   **镜头选择:** 变焦镜头 24-70mm 能够游刃有余地记录村民劳作以及层层果园。但不可缺席的是一只大炮筒 70-200mm 或 100-400mm 长焦镜头。长焦的透视压缩能够将高耸入云、坚硬的雪峰质感死死压在柔弱、绚烂的秋天黄树叶背后，塑造大片即视感。
*   **滤镜建议:** 一个高质量的偏振镜 (CPL) 是不可商议的硬通货。它不仅能消除阿塔巴德湖高反眩光还原深蓝，还能过滤掉树叶上的油光，让罕萨深秋的饱和红叶在清空蓝天下熠熠生辉。

罕萨的秋天极短、极脆弱，也因此美得无遮无掩。它让人体悟自然季节交替最纯真、最有尊严的谢幕。去背上你的相机，多塞两块电池，在喀喇昆仑的金色脉络里寻找你的创作灵魂吧！`
    }
  ]
};

export const VEHICLES_DATA_TRANSLATIONS: Record<'en' | 'zh', TranslatedVehicle[]> = {
  en: [
    {
      id: "prado",
      name: "Toyota Land Cruiser Prado 4x4 (TZ/TX)",
      categoryLabel: "Luxury SUV",
      description: "Perfect for executive touring, small family VIP travels, and comfortable paved & gravel journeys across the High Karakoram Highway, Shigar, and Deosai Plains.",
      highlights: [
        "All-Wheel Drive with Diff Low Gear",
        "Reinforced Roof Carrier for Luggage",
        "Dual-Zone Air Conditioning",
        "Spacious Leather Seating & Sunroof"
      ],
      specs: [
        { label: "Transmission", value: "Automatic (Tiptronic)" },
        { label: "Engine", value: "3.0L Diesel TZ" },
        { label: "Luggage Capacity", value: "4 Large Suite Bags" },
        { label: "Safety Systems", value: "Dual Airbags, ABS, VSC" }
      ]
    },
    {
      id: "grand-cabin",
      name: "Toyota HiAce Grand Cabin (High-Roof)",
      categoryLabel: "Executive Commuter Van",
      description: "The absolute standard for family expeditions or friendly groups traveling along the scenic Karakoram Highway. Delivers extreme legroom, panoramic windows, and ultimate reliability.",
      highlights: [
        "Deluxe Reclining Seats",
        "Dedicated Overhead AC vents for each guest",
        "Immense high-roof headroom (walk-in clearance)",
        "Spacious rear cargo fold-away system"
      ],
      specs: [
        { label: "Transmission", value: "Automatic" },
        { label: "Engine", value: "2.7L Premium EFI" },
        { label: "Air Conditioner", value: "Dual Front & Rear Climate" },
        { label: "Entertainment", value: "LCD display & Bluetooth Audio" }
      ]
    },
    {
      id: "willys-jeep",
      name: "Willys Retro 4x4 Mountain Jeep (Open Top)",
      categoryLabel: "Extreme Off-Road Jeep",
      description: "The legendary off-roader configured exclusively for raw rocky terrain, including the hair-raising Raikot Bridge cliffside trail heading towards Fairy Meadows and Naltar Valley lakes.",
      highlights: [
        "360° Open Air Panoramic views",
        "Extreme low-ratio 4WD crawler gearbox",
        "Veteran indigenous mountain pilot included",
        "Heavy-duty steel crash-bars"
      ],
      specs: [
        { label: "Transmission", value: "5-Speed Heavy Duty Manual" },
        { label: "Suspension", value: "Reinforced Multi-Leaf Springs" },
        { label: "Clearance", value: "240mm (High clearance)" },
        { label: "Terrain Capability", value: "Rocky rivers, steep gravel cliffs" }
      ]
    },
    {
      id: "coaster-salon",
      name: "Toyota Coaster Royal Salon (Executive)",
      categoryLabel: "Luxury Tour Coach",
      description: "Elegantly caters to corporate groups, university field research squads, and large domestic tourist clusters seeking safe, coordinated, unified cruises all over Pakistan.",
      highlights: [
        "Interactive PA System with hand-mic",
        "Pneumatic passenger folding doors",
        "Dual-shock premium chassis dampening",
        "Individual reading lighting modules"
      ],
      specs: [
        { label: "Transmission", value: "6-Speed Manual" },
        { label: "Safety", value: "Pneumatic emergency safety brakes" },
        { label: "Comfort", value: "Full micro-velvet upholstery" },
        { label: "AC System", value: "Heavy Roof-mounted Chiller" }
      ]
    },
    {
      id: "hilux-revo",
      name: "Toyota Hilux Revo Double-Cabin 4x4",
      categoryLabel: "Expedition Support Pick-up",
      description: "Crucial support workhorse carrying high-altitude base-camp tents, mountaineering hardware, portable gas-canisters, kitchen kits, and base-camp logistics safely forward of tarmac roadheads.",
      highlights: [
        "Deep water snorkel air-intake",
        "Reinforced steel rear cabin cage",
        "Built-in heavy-duty towing winches",
        "Offroad bull-bars and LED spot-arrays"
      ],
      specs: [
        { label: "Transmission", value: "6-speed Auto with sequential shift" },
        { label: "Fuel System", value: "CRDi Common Rail Direct Diesel" },
        { label: "Cargo Cage", value: "Weather-tight locked hard canopy" },
        { label: "Diff Lock", value: "Electronic Locking Rear Differential" }
      ]
    }
  ],
  zh: [
    {
      id: "prado",
      name: "丰田 霸道 4x4 帕拉多 (TZ/TX级越野领队车)",
      categoryLabel: "野奢四驱 SUV",
      description: "多用于政企贵宾出行、VIP小包家庭出行。提供全程高度舒适的柏油、细石沙子路滤震，是探索中巴友谊公路、希加尔冰川谷及阿里荒漠的高端首选车。",
      highlights: [
        "全时机械四驱加中后机械双差速锁",
        "车顶全焊接重型行李加强框",
        "前后排双温区独立高山温控空调",
        "宽大纯皮包裹航空座椅及全景天窗"
      ],
      specs: [
        { label: "变速箱", value: "手自一体 (带有运动拉力升降档挡模式)" },
        { label: "发动机", value: "3.0L 涡轮增压柴油机" },
        { label: "行李仓容量", value: "可轻松装载4个28寸拉杆大托箱" },
        { label: "安全电子设备", value: "全车8气囊、ABS、车身电子防滑平衡系统" }
      ]
    },
    {
      id: "grand-cabin",
      name: "丰田 海狮 Grand Cabin (双开门高顶大包尊享客车)",
      categoryLabel: "高端保姆商旅接驳客车",
      description: "中大型高端家族旅行、海外友人群体游中巴公路的首选标兵！以出类拔萃的后排倾斜腿部大空间、大面积侧排全景隔热幕布玻璃、以及极高稳定性闻名。",
      highlights: [
        "高级软皮航空豪华躺平靠背座椅",
        "每一个宾客头顶配有专属冷风与换气出风口",
        "高顶车舱，可在舱内站立自如行走",
        "后舱折叠式大容量备用行李堆叠台"
      ],
      specs: [
        { label: "变速箱", value: "智能自动挡" },
        { label: "发动机", value: "2.7L EFI 电子燃油喷射技术" },
        { label: "空调配置", value: "前后双压缩机双空调系统" },
        { label: "视听多媒体", value: "12寸多功能大屏及环绕蓝牙 HIFI 音响" }
      ]
    },
    {
      id: "willys-jeep",
      name: "威利斯 Willys 复古无蓬 4x4 山区特种敞篷野吉普",
      categoryLabel: "极限砂石越野拉力级越野吉普",
      description: "专门用来通关诸如‘仙女木屋挂壁死神砂石崖路’ (Raikot Bridge-Tato村段) 等无路地段。由原厂复古硬化底盘改装，不设软篷，360度通透视野。",
      highlights: [
        "360度极限裸空，饱览巍峨冰壁全景",
        "超低减震比越野爬坡爬石头档位",
        "配备持证原籍山区二十年经验专职司机",
        "厚重实心无缝高拉力防滚防撞架"
      ],
      specs: [
        { label: "变速箱", value: "五速超强机械手动挡带分动阀" },
        { label: "悬挂技术", value: "双前加强多轮钢板非独立硬桥悬挂" },
        { label: "底盘离地", value: "240mm (无惧乱石大水坑)" },
        { label: "路段适应", value: "急流乱石河滩、峭壁盘旋砂石特种路" }
      ]
    },
    {
      id: "coaster-salon",
      name: "丰田 考斯特 皇家沙龙 (全原装进口行政级 29 座中巴)",
      categoryLabel: "奢华团队观光客运巴士",
      description: "完美服务于大型中外合资科考团、高端摄影俱乐部大群组。减震及气压密封一流，让长途坐车免于耳鸣与颠簸困扰。",
      highlights: [
        "无线导游主持广播喇叭麦克风系统",
        "双气压防夹前折叠安全门",
        "加强双避震器液压阻尼，平滑如履平地",
        "顶棚配设专属LED小射灯阅读读书模块"
      ],
      specs: [
        { label: "变速箱", value: "六速平齿手动挡" },
        { label: "制动安全", value: "气压双向排插排气制动应急拉锁" },
        { label: "材质用料", value: "全车天鹅防尘防静电天鹅绒刺绣座椅包裹" },
        { label: "空调级别", value: "顶置强冷双风扇工业冷风舱" }
      ]
    },
    {
      id: "hilux-revo",
      name: "丰田 海拉克斯 双排 4x4 雷沃 (高山远征重型保障皮卡)",
      categoryLabel: "野外宿营战前后勤保障卡车",
      description: "无价的喀喇昆仑骨干！负责拉载几十顶极低寒专业球形帐、高压液化天然气罐、高海拔军用发电机、以及整个挑夫队的大批量野外冷链食材。",
      highlights: [
        "加装水坑过顶涉水吸气喉 (Snorkel)",
        "高强度合金防坠行李网货仓网箱",
        "原装钢缆拉力拖拽绞盘 (Winch)",
        "越野前防撞牛栏防滚金属护栏"
      ],
      specs: [
        { label: "变速箱", value: "6速智能自排系统兼锁档" },
        { label: "动力系统", value: "2.8L Sigma 涡轮增压共轨柴油机" },
        { label: "货笼系统", value: "全铝合金防沙防雪气压锁死高盖" },
        { label: "差速性能", value: "后轴电子辅助防滑机械差速锁" }
      ]
    }
  ]
};
