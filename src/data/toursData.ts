import { Tour, BlogPost } from '../types';

export const TOURS_DATA: Tour[] = [
  {
    id: 'k2-base-camp',
    title: 'K2 Base Camp Concordia Trek',
    region: 'Skardu',
    duration: '21 Days',
    price: '$2,950',
    originalPrice: '$3,400',
    difficulty: 'Extreme',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg0Dv0y5zLpEHqEkyZu316bNS4143Io1-eDh0a-niMLnsXocJSC14fa2L8&s=10',
    shortDescription: 'Trek into the heart of the Karakoram Range to Concordia, where four of the world’s 8,000-meter peaks meet in a spectacular amphitheater of ice.',
    longDescription: 'The K2 Base Camp Trek via Concordia is widely considered one of the world’s top mountain expeditions. Starting from Skardu and driving to Askole, you will hike alongside the roaring Braldu River and step onto the massive Baltoro Glacier. Witness legendary peaks like Broad Peak, Gasherbrum, and the pristine, majestic pyramid of K2 itself. This trek is demanding but offers the ultimate reward for serious mountaineers and adventurers seeking raw Alpine wilderness.',
    highlights: [
      'Stand at Concordia, the "Throne Room of the Mountain Gods"',
      'Gaze upon K2 (8,611m), Broad Peak, Gasherbrum I & II close up',
      'Walk across the mighty Baltoro and Godwin-Austen Glaciers',
      'Explore the ancient gateway town of Skardu and the Shigar Valley',
      'Experience authentic Balti culture and camp under a canopy of pristine stars'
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
    id: 'hunza-cultural-tour',
    title: 'Hunza Valley & Khunjerab Pass Cultural Tour',
    region: 'Hunza',
    duration: '10 Days',
    price: '$1,350',
    originalPrice: '$1,650',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Immerse yourself in spectacular Alpine scenery, ancient history, and the vibrant, welcoming culture of the progressive Hunza Valley.',
    longDescription: 'The Hunza Valley is often celebrated as a real-life Shangri-La. Flanked by imposing mountains like Rakaposhi, Ultar Sar, and Ladyfinger Peak, this cultural tour takes you along the modern KaraKoram Highway (KKH). Explore medieval forts, stroll through lush apricot orchards, and journey to the world’s highest paved border cross at Khunjerab Pass (4,693m) bordering China. Known for longevity and hospitality, the people of Hunza will make you feel at home in their mountain paradise.',
    highlights: [
      'Explore the UNESCO-listed Baltit Fort and ancient Altit Fort',
      'Watch sunrise over Rakaposhi (7,788m) and Golden Peak from Duiker',
      'Cross the thrilling Hussaini Suspension Bridge over the Hunza River',
      'Boat ride on the magnificent, turquoise Attabad Lake',
      'Travel to Khunjerab Pass, the highest paved road border in the world'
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
    id: 'fairy-meadows-trek',
    title: 'Fairy Meadows & Nanga Parbat Base Camp Trek',
    region: 'Gilgit',
    duration: '8 Days',
    price: '$980',
    originalPrice: '$1,190',
    difficulty: 'Moderate',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsKctIX38xx2OFqTbCUG0eH4mHi1slDM94U3mvmrPD0g&s=10',
    shortDescription: 'Journey to the mythical Fairy Meadows, a lush alpine pasture offering front-row views of the absolute vertical face of Nanga Parbat, the Killer Mountain.',
    longDescription: 'Fairy Meadows (locally known as Joot) is an idyllic pine-scented pasture nestled under the gaze of the 8,126-meter-high Nanga Parbat. This tour combines an adventurous jeep ride on one of the world’s most famous mountain cliff trails with a gentle trek through fragrant pine woods. Waking up in comfortable wooden cabins to watch the dawn paint the massive snowy face of Nanga Parbat amber and pink is an experience that stays with you forever. From Fairy Meadows, hike to Beyal Camp and the base camp for a closer Alpine embrace.',
    highlights: [
      'Take the legendary, adrenaline-fueled 4x4 Jeep ride to Tato village',
      'Trek through lush green pine forests with streams of glacial meltwater',
      'Camp in cosy pine cabins at Fairy Meadows with clear views of "Killer Mountain"',
      'Hike to Beyal Camp and Nanga Parbat’s Alfred Mummery Viewpoint (3,900m)',
      'Sit around glowing evening bonfires with locals under the Karakoram stars'
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Gilgit / Drive to Raikot Bridge', description: 'Fly from Islamabad to Gilgit. Board 4x4 vehicles and drive to Raikot Bridge on the Karakoram Highway. Overnight at Raikot.' },
      { day: 2, title: 'Legendary Jeep Ride & Trek to Fairy Meadows', description: 'Engage in a thrilling 2-hour jeep ride on the legendary Raikot cliff road to Tato Village. Begin a lovely 3-hour trek (hike or horseback) under pine trees to Fairy Meadows (3,300m).' },
      { day: 3, title: 'Wandering the Fairy Pastures', description: 'A relaxing day to explore the beautiful meadows. Walk to the quiet reflection pools that mirror Nanga Parbat’s massive north face. Overnight in wooden alpine cabins.' },
      { day: 4, title: 'Day Trek to Beyal Camp & Nanga Parbat Viewpoint', description: 'Trek further up valley to Beyal Camp (3,500m) and onward to the Alfred Mummery Ridge Viewpoint (3,900m). Watch avalanches safely rumble off the massive mountain face. Return to Fairy Meadows.' },
      { day: 5, title: 'Trek Down to Tato & Drive to Gilgit City', description: 'Hike back down to Tato village. Drive by jeeps back to Raikot Bridge, then luxury vehicle transfer to Gilgit. Explore Gilgit’s bazaar and the Cargo Suspension Bridge.' },
      { day: 6, title: 'Kargah Buddha & Naltar Valley Day Trip', description: 'Visit the 7th-century rock-sculpted Kargah Buddha. Drive to Naltar Valley, famous for its multi-colored lakes, lush valleys, and ski slopes. Return to Gilgit.' },
      { day: 7, title: 'Drive back along KKH or Fly to Islamabad', description: 'Depending on weather, fly back to Islamabad or drive along the scenic KKH passing through beautiful Indus gorges.' },
      { day: 8, title: 'Islamabad Sightseeing & Departure', description: 'Visit Faisal Mosque and Pakistan Monument in Islamabad. Spend afternoon shopping for souvenirs, followed by transfers to the airport.' }
    ]
  },
  {
    id: 'rakaposhi-base-camp',
    title: 'Rakaposhi Base Camp & Hunza Explorer',
    region: 'Gilgit',
    duration: '9 Days',
    price: '$1,150',
    difficulty: 'Moderate',
    image: 'https://images.pexels.com/photos/6642259/pexels-photo-6642259.jpeg',
    shortDescription: 'Hike to Tagaphari to experience a spectacular, close-encounter camp underneath the immense 7,788m wall of Rakaposhi Peak.',
    longDescription: 'This trek is one of Gilgit’s hidden treasures, bringing you incredibly close to an 8,000-class giant without weeks of glacier walking. Starting from the charming village of Minapin, you lift through terraced orchard farms high into pristine birch woods before stepping out along the edge of the Minapin Glacier. Camp at Tagaphari, a lush green meadow nestled directly beneath the staggering vertical ice flank of Rakaposhi.',
    highlights: [
      'Camp in the beautiful mountain bowl of Tagaphari (3,260m)',
      'Look up directly at the vertical wall of Rakaposhi and Diran Peak',
      'Follow pristine alpine trails and the sweeping Minapin Glacier',
      'Experience traditional culinary delicacies in Minapin and Nagar Valley'
    ],
    itinerary: [
      { day: 1, title: 'Gilgit Arrival & Drive to Minapin', description: 'Arrive in Gilgit, meet the mountain guides, and drive along the scenic Karakoram Highway to Minapin Nagar.' },
      { day: 2, title: 'Minapin to Hapakun Camp', description: 'Begin the trek. Climb through steep forests. Reach Hapakun (2,800m), a grassy meadow with fresh springs.' },
      { day: 3, title: 'Ascend to Tagaphari (Rakaposhi Base Camp)', description: 'Ascend to Tagaphari (3,260m). The trail crawls alongside the glacier. Reach base camp and stand right under Rakaposhi.' },
      { day: 4, title: 'Excursion to Diran Crest & Ridge Walks', description: 'Take high ridge walks for panoramic views of Diran Peak (7,266m) and Rakaposhi’s immense ridge system.' },
      { day: 5, title: 'Descent to Minapin & Karimabad Drive', description: 'Trek back down to Minapin village, enjoy a celebration lunch, and drive to Karimabad Hunza.' },
      { day: 6, title: 'Hunza Valley Wander', description: 'Visit historic Forts and shopping districts in Hunza.' },
      { day: 7, title: 'Attabad Lake Cruise', description: 'Relax on a high-attitude boat glide across the turquoise waters of Attabad Lake.' },
      { day: 8, title: 'Return Drive to Gilgit', description: 'Scenic return drive along KKH to Gilgit. Enjoy comfortable hotel stay.' },
      { day: 9, title: 'Departures', description: 'Fly/drive back to Islamabad for flight departures.' }
    ]
  },
  {
    id: 'deosai-plains-safari',
    title: 'Deosai Plains & Cold Desert Safari',
    region: 'Skardu',
    duration: '7 Days',
    price: '$890',
    difficulty: 'Easy',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzTJ3D5O-meh1fyqm8cxLhvFYFWn_pEHR2gIAFaIyQVHIrO_1CCO35vJTJ&s=10',
    shortDescription: 'Explore Deosai, the "Land of Giants", one of the world’s highest plateaus, teeming with alpine flowers, brown bears, and turquoise streams.',
    longDescription: 'Deosai Plains, sitting at an average altitude of 4,114 meters, is a vast, rolling meadow that feels like the roof of the world. Known for its wild flora, crystal lakes, and the rare Himalayan Brown Bear, it offers spectacular camping. Combine this with Skardu’s striking Cold Desert of Katpana, the tranquil Sadpara Lake, and the ancient forts of Baltistan for a perfect landscape adventure.',
    highlights: [
      'Camp at the breathtaking Sheosar Lake (4,158m) in Deosai National Park',
      'Spot rare Himalayan Brown Bears and Marmots in their natural environment',
      'Experience the incredible surreal sand dunes of the Cold Desert in Katpana',
      'Discover the rich royal Tibetan-Balti heritage at Khaplu Palace'
    ],
    itinerary: [
      { day: 1, title: 'Fly to Skardu & Local Sightseeing', description: 'Arrive via scenic Himalayan flight. See Kharpocho Fort overlooking the Indus River.' },
      { day: 2, title: 'Journey to the Land of Giants: Deosai', description: 'Drive up via jeeps into Deosai National Park. Witness the landscape flatten into an endless plateau.' },
      { day: 3, title: 'Exploration of Sheosar Lake', description: 'Camp and explore Sheosar Lake, with massive reflection circles of Nanga Parbat on clear days.' },
      { day: 4, title: 'Drive to Khaplu Royal Valley', description: 'Descend to Shigar and drive to Khaplu, a charming, fruit-rich valley. Stay in the beautifully restored Khaplu Palace.' },
      { day: 5, title: 'Chaqchan Mosque & Organic Farming Walk', description: 'Visit Chaqchan Mosque, a 700-year-old architectural masterpiece of wood and plaster. Hike in organic gardens.' },
      { day: 6, title: 'Return Skardu & Cold Desert Dunes', description: 'Drive back to Skardu. Visit Katpana Cold Desert for sunset photography amidst snowy mountains.' },
      { day: 7, title: 'Farewell Flight to Islamabad', description: 'Airport transfers for flight connection back to Islamabad.' }
    ]
  },
  {
    id: 'heritage-horizons',
    title: 'Heritage & Horizons: The Ultimate Hunza & Skardu Cultural Tour',
    region: 'Hunza',
    duration: '10 Days',
    price: '$1,580',
    originalPrice: '$1,850',
    difficulty: 'Easy',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_N2st1FOxB-4Od26vTEhHxaNtB01RMJiBbBJscO2qR52HWz0cQaWp35ty&s=10',
    shortDescription: 'Uncover the majestic cultural archives, ancient castles, and acoustic folklore of Hunza and Skardu.',
    longDescription: 'An unparalleled cultural pilgrimage across the roof of the world. Connect with hereditary valley guardians, trace defensive fortresses, and experience the warmth of indigenous Balti and Hunza hospitality.',
    highlights: [
      'UNESCO Baltit and Altit Fort private tours with specialized curators',
      'Overnight stay inside the 400-year-old historic Shigar Fort Estate',
      'Peaceful sunset reflections at Lower and Upper Kachura Lake',
      'Authentic acoustic concert with traditional dadang and dammal drums',
      'A culinary cooking school class featuring Diram Pitti'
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
  },
  {
    id: 'rakaposhi-base-camp-trek',
    title: 'Journey to the Queen of Mountains: Rakaposhi Base Camp Trek',
    region: 'Hunza',
    duration: '5 Days',
    price: '$450',
    originalPrice: '$550',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'A stunning, accessible trek starting from Minapin village, climbing through lush alpine meadows to the edge of the breathtaking Minapin Glacier, right under the massive 7,788m face of Rakaposhi.',
    longDescription: 'A true high-altitude classic that is highly rewarding yet fully accessible. The journey begins at the quiet orchard village of Minapin in Nagar, from where we hike up through pine woodlands to Hapakun\'s green alpine pastures. Finally, we establish our high camp at Tagaphari, situated at 3,500m right beside the crumbling, frozen waves of the Minapin Glacier. Here, you look straight up at the monumental 7,788m vertical wall of Rakaposhi and Diran Peak. It is an unmatched wilderness introduction to high-altitude trekking.',
    highlights: [
      'Camp at Tagaphari (3,500m) directly overlooking the Minapin Glacier',
      'Spectacular face-to-face views of Rakaposhi (7,788m) and Diran Peak (7,266m)',
      'Hike through ancient, pristine cedar and pine woodlands of Nagar Valley',
      'Taste delicious heirloom organic cherry and apricot meals prepared in Minapin village',
      'Safe, fully guided high-altitude transition with seasoned wilderness leaders'
    ],
    itinerary: [
      { day: 1, title: 'Gilgit / Karimabad to Minapin Village', description: 'Drive to Minapin village in Nagar. Meet your guide, complete gear checks, and enjoy local farm-to-table hospitality.' },
      { day: 2, title: 'Trek from Minapin to Hapakun Meadows', description: 'Begin climbing through dry riverbeds, entering ancient cedar forests before emerging onto the lush, green pastures of Hapakun (2,800m).' },
      { day: 3, title: 'Hapakun to Tagaphari Base Camp', description: 'A steep but rewarding climb along the lateral moraine of Minapin Glacier. Establish high camp at Tagaphari (3,500m) with epic views of Rakaposhi.' },
      { day: 4, title: 'High Ridge Exploration & Glacier Walk', description: 'Hike up to the high ridge (3,800m) for a stunning panoramic perspective of Diran and Rakaposhi’s shimmering north face. Explore glacier crevasses safely with rope lines.' },
      { day: 5, title: 'Descend to Minapin & Drive onward', description: 'Descend back through pine slopes to Minapin village for a hearty celebratory lunch, then transfer back to Karimabad or Gilgit.' }
    ]
  },
  {
    id: 'k2-concordia-trek-14',
    title: 'The Throne Room of the Mountain Gods: K2 Base Camp & Concordia Trek',
    region: 'Skardu',
    duration: '14 Days',
    price: '$2,450',
    originalPrice: '$2,800',
    difficulty: 'Strenuous',
    image: 'https://images.unsplash.com/photo-1549880181-56a44cf8a4a1?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'The ultimate bucket-list trek in the Karakoram range. Walking up the mighty Baltoro Glacier to Concordia, where the world’s highest concentration of 8,000-meter peaks (K2, Broad Peak, Gasherbrum) meet in a jaw-dropping amphitheater of ice and rock.',
    longDescription: 'For high-altitude purists, there is no place on Earth that compares to the legendary Baltoro Glacier. This optimized 14-day itinerary takes you safely and efficiently to Concordia—the majestic intersection of the Godwin-Austen and Baltoro glaciers. Sleep in robust expedition dome tents surrounded by 8,000-meter giants including K2 (8,611m), Broad Peak (8,051m), and Gasherbrum. Every step is guided by professional indigenous high-altitude experts, accompanied by satellite safety trackers and full medical equipment.',
    highlights: [
      'Witness K2, the Savage Mountain, towering over the Godwin-Austen Glacier',
      'Sleep at Concordia (4,600m), the ultimate mountain amphitheater on Earth',
      'Traverse the monumental Baltoro Glacier beneath Great Trango Towers',
      'Full medical safety net: satellite communication, oximeter checks, and portable oxygen',
      'Porters and mountain cooks providing fresh hot flatbreads and hot soup daily'
    ],
    itinerary: [
      { day: 1, title: 'Skardu Arrival & Expedition Briefing', description: 'Arrive in Skardu. Conduct mountain health brief, inspect personal crampons and gear, and dine with views of the Indus River.' },
      { day: 2, title: 'Rugged 4x4 Drive to Askole', description: 'Embark on a rugged, thrilling jeep journey through Shigar Valley and high-altitude river canyons to the trail start at Askole (3,000m).' },
      { day: 3, title: 'Askole to Jhola Camp', description: 'Begin hiking along the Braldu River. Walk past the snout of the Biafo Glacier to reach the sandy banks of Jhola Camp (3,200m).' },
      { day: 4, title: 'Jhola to Paiju Oasis', description: 'Hike steadily upward with initial glimpses of Paiju Peak and Masherbrum. Establish camp under willow groves at Paiju (3,450m).' },
      { day: 5, title: 'Paiju Acclimatization & Safety Drills', description: 'An essential rest and safety briefing day. Practice rope lines, secure hydration, and enjoy Balti heritage folksongs by our crew.' },
      { day: 6, title: 'Step onto Baltoro Glacier to Khoburtse', description: 'Cross glacier moraines and step onto the epic Baltoro Glacier. Sleep at Khoburtse (3,930m) directly facing the Trango Towers.' },
      { day: 7, title: 'Khoburtse to Urdukas Meadow', description: 'A short but steep rocky climb to Urdukas High Camp (4,130m), a rare patch of mountain turf sitting directly over the rolling glacier.' },
      { day: 8, title: 'Urdukas to Goro II Glacier Camp', description: 'Trek along the lateral glacier core. Walk surrounded by seracs and massive granite pyramids to Goro II (4,350m).' },
      { day: 9, title: 'Concordia Arrival', description: 'Arrive at Concordia (4,600m). Stand in awe as K2, Broad Peak, and Gasherbrum-IV fill the horizon in perfect 360-degree glory.' },
      { day: 10, title: 'Excursion to K2 Base Camp', description: 'An epic 10-hour round-trip trek to K2 Base Camp (4,970m) and the historic Gilkey Memorial. Return to Concordia for sunset.' },
      { day: 11, title: 'Descent to Urdukas', description: 'Pack camp and begin descending the Baltoro Glacier, feeling the welcome rush of rich oxygen returning as you reach Urdukas.' },
      { day: 12, title: 'Urdukas to Paiju', description: 'Continue your rapid defense through glacier moraines back to the green willow camp of Paiju for hot showers and clean clothes.' },
      { day: 13, title: 'Paiju to Askole Outpost', description: 'Hike back through the river valley to Askole. Celebrate with your dedicated team of porters and guides.' },
      { day: 14, title: 'Jeep back to Skardu & Farewells', description: 'Board your 4x4 jeeps and drive back to Skardu. Reflect on your monumental trek over a hot farewell banquet.' }
    ]
  },
  {
    id: 'fairy-meadows-nanga-parbat-trek',
    title: 'The Fairytale Amphitheater: Fairy Meadows & Nanga Parbat Base Camp',
    region: 'Astore/Diamer',
    duration: '4 Days',
    price: '$390',
    originalPrice: '$480',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'A stunning, highly accessible alpine adventure starting with a legendary 4x4 jeep ride to Tato, hiking up to wooden cabins in Fairy Meadows, and trekking to the base of Nanga Parbat (8,126m).',
    longDescription: 'Step into a timeless fairytale. Located in the Diamer district, Fairy Meadows is a lush green alpine meadow situated directly beneath the sheer, ice-draped northern face (Raikot Face) of Nanga Parbat, the world\'s 9th highest mountain. This trek begins with a thrilling, adrenaline-fueled jeep ride along a narrow road carved into the cliffside of the Indus River gorge, followed by a pleasant hike through pine forests. From Fairy Meadows, we trek further to Beyal Camp and Nanga Parbat Base Camp, standing face-to-face with the legendary Killer Mountain.',
    highlights: [
      'Adrenaline-pumping jeep ride along the world-famous Raikot Bridge trail',
      'Stay in warm, fragrant pine-wood log cabins with stone fireplaces in Fairy Meadows',
      'Trek to Beyal Camp and Nanga Parbat Base Camp (3,967m) for a monolithic view',
      'Stargaze under some of the clearest, unpolluted night skies in the Himalayas',
      'Perfect blend of moderate activity, rich culture, and world-class mountain sights'
    ],
    itinerary: [
      { day: 1, title: 'Raikot Bridge to Fairy Meadows', description: 'Arrive at Raikot Bridge. Experience the spectacular 4x4 jeep adventure to Tato village. Trek 2-3 hours through fragrant pine forests to reach Fairy Meadows (3,300m).' },
      { day: 2, title: 'Excursion to Beyal Camp & Base Camp', description: 'Hike along the edge of the Raikot Glacier to the tranquil birch forest of Beyal Camp (3,500m). For the energetic, continue to Nanga Parbat Base Camp (3,967m).' },
      { day: 3, title: 'Reflection Day at Fairy Meadows', description: 'Relax at the meadows. Capture reflections of Nanga Parbat in the pristine alpine pools. Enjoy a traditional campfire with stories from local guides.' },
      { day: 4, title: 'Trek Down & Return Drive', description: 'Hike back down to Tato village. Reboard your 4x4 jeeps to Raikot Bridge, then drive onward to Gilgit or Chilas.' }
    ]
  },
  {
    id: 'rama-lake-meadows-astore',
    title: 'The Emerald Valley: Rama Lake & Meadows Trail',
    region: 'Astore',
    duration: '3 Days',
    price: '$290',
    originalPrice: '$350',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Walking through dense pine forests of the Astore Valley, pristine alpine meadows, and reaching the crystal-clear, glacier-fed Rama Lake with views of Chongra Peak.',
    longDescription: 'Rama Meadows is one of the most serene and untouched valleys in Northern Pakistan, hidden away in the Astore district. This trek is easy, incredibly lush, and perfect for families or travelers seeking alpine tranquility. Wander through dense pine, cedar, and juniper forests filled with cold mountain streams, eventually climbing to Rama Lake—a brilliant emerald lake fed by glaciers sliding down the slopes of Chongra Peak (part of the Nanga Parbat massif).',
    highlights: [
      'Wander through some of the thickest conifer forest networks in Gilgit-Baltistan',
      'Reach the pristine, glass-like emerald waters of glacier-fed Rama Lake',
      'Wake up to stunning panoramas of Chongra Peak (6,448m) directly from your lodge',
      'Gentle trails suitable for all fitness levels, children, and photography enthusiasts',
      'Explore Rama Valley\'s vibrant wildflowers, cold-water streams, and sheep herding camps'
    ],
    itinerary: [
      { day: 1, title: 'Astore Valley Arrival & Rama Meadows', description: 'Drive through the steep, narrow Astore gorge to Rama Meadows. Settle into a rustic high-mountain lodge surrounded by towering pine trees.' },
      { day: 2, title: 'Trek to Rama Lake & Glacial Moraine', description: 'A beautiful, easy 2-hour hike through wild meadows and stream crossings to Rama Lake (3,400m). Enjoy a picnic lunch by the emerald glacial water.' },
      { day: 3, title: 'Forest Explorations & Departure', description: 'Take a morning nature walk through cedar woodlands. Depart Rama Meadows, driving back down to the Karakoram Highway or onward to Deosai Plains.' }
    ]
  },
  {
    id: 'marsur-rock-hike',
    title: 'The Trolltunga of Pakistan: Marsur Rock Hike',
    region: 'Skardu',
    duration: '1 Day',
    price: '$150',
    originalPrice: '$200',
    difficulty: 'Strenuous',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'A rewarding, steep climb above Hussainabad village to the famous gravity-defying Marsur Rock ledge, offering a jaw-dropping panoramic view of the Skardu Valley and Indus River.',
    longDescription: 'Perched dramatically above the village of Hussainabad in Skardu, Marsur Rock is Pakistan\'s answer to Norway\'s Trolltunga. This high-altitude day hike is steep and challenging but rewards climbers with one of the most dramatic, gravity-defying rock ledge perspectives on Earth. Stand on the edge of Marsur Rock and look straight down at the winding emerald threads of the Indus River and the massive, desert-like expanse of the Skardu Valley surrounded by naked granite mountains.',
    highlights: [
      'Stand on the gravity-defying, suspended ledge of Marsur Rock for the ultimate photo',
      'Breathtaking 360-degree views of Skardu Valley, Shigar, and the flowing Indus River',
      'A steep, high-intensity aerobic climb that tests your lungs and legs in a single day',
      'Fully escorted by local Hussainabad mountain guides carrying high-altitude rope lines',
      'Witness the unique contrast of high-altitude sand dunes meeting giant stone cliffs'
    ],
    itinerary: [
      { day: 1, title: 'Hussainabad Trailhead to Marsur Rock & Return', description: 'Start early from Hussainabad village. Climb a steep mountain path for 3-4 hours, gaining 1,000m of elevation. Summit Marsur Rock, take incredible ledge photographs, and descend safely for a hot Balti lunch.' }
    ]
  },
  {
    id: 'kalash-festivals',
    title: 'Kalash Valley Festival Tour',
    region: 'Gilgit',
    duration: '6 Days',
    price: '$850',
    originalPrice: '$1,000',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=2000',
    shortDescription: 'Join the Kalash people, the last animist tribe of the Hindu Kush, for their vibrant seasonal festivals filled with rhythmic dances and cultural immersion.',
    longDescription: 'Hidden deep within the sheer valleys of Chitral lies the Kalash tribe. Step into a living museum of vibrant beads, rhythmic drumbeats, and ancient seasonal rituals preserved for over two millennia. This cultural immersion tour takes you across the Lowari Tunnel to experience the Chilam Joshi, Uchal, or Choimus festivals.',
    highlights: [
      'Crossing the famous Lowari Tunnel into the isolated valleys',
      'Exploring Chitral Fort and the majestic Tirich Mir viewpoint',
      'Immersive homestays experiencing authentic Kalashi hospitality',
      'Participating in traditional rhythmic dancing, singing, and tribal rituals'
    ],
    itinerary: [
      { day: 1, title: 'Journey to the North', description: 'Depart Islamabad early morning and travel towards Upper Dir and Chitral via the magnificent Lowari Tunnel.' },
      { day: 2, title: 'The Gateway to the Hindu Kush', description: 'Explore Chitral town, including the historic Chitral Fort and the Shahi Mosque. Later, drive to Bumburet Valley.' },
      { day: 3, title: 'The Heart of the Festival', description: 'Spend a full day immersed in the festival in Bumburet or Rumbur. Experience the rhythmic circle dances and sacred rituals.' },
      { day: 4, title: 'Cultural Deep Dive', description: 'Visit the Kalasha Dur Museum and respectfully interact with the local elders, gaining profound insight into their cosmology.' },
      { day: 5, title: 'Farewell to the Valleys', description: 'Say a warm goodbye to your Kalashi hosts and drive back through the winding mountain roads to Swat Valley.' },
      { day: 6, title: 'End of Tour', description: 'Complete the final leg of the journey, arriving in Islamabad by late afternoon.' }
    ]
  },
  {
    id: 'buddhist-pilgrimage',
    title: 'Footsteps of the Monks: Buddhist Pilgrimage',
    region: 'Gilgit',
    duration: '5 Days',
    price: '$750',
    originalPrice: '$900',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=2000',
    shortDescription: 'Explore the deep Buddhist roots of Gilgit-Baltistan and follow the ancient paths of Silk Road monks.',
    longDescription: 'Embark on a profound journey through time to explore Gilgit\'s historic role as a major center of Buddhism along the ancient Silk Road. Discover centuries-old rock carvings, sacred stupas, and the monastic legacy etched into the Karakoram mountains.',
    highlights: [
      'Face-to-Face with the Sacred Guardian (Kargah Buddha)',
      'Expert guided tours through ancient Stupas and petroglyph sites',
      'Immersive cultural experiences with local mountain communities',
      'Majestic mountain scenery of the Karakoram'
    ],
    itinerary: [
      { day: 1, title: 'The Gateway to History', description: 'Begin your spiritual journey by traveling from Islamabad to Gilgit. Visit the Gilgit Museum and the historic Chinese cemetery.' },
      { day: 2, title: 'The Sacred Guardian', description: 'Explore the Kargah Buddha, an impressive 7th-century standing Buddha carving on the cliff, and ancient monasteries nearby.' },
      { day: 3, title: 'The Monastic Legacy', description: 'Travel to Skardu. Visit the ancient Manthal Buddha Rock and historical rock inscriptions.' },
      { day: 4, title: 'Deep in the Karakoram', description: 'Discover further Buddhist rock carvings. Explore ruins and petroglyphs along the old path.' },
      { day: 5, title: 'Spiritual Ascent & Departure', description: 'Spend a peaceful morning reflecting by the alpine lakes before your scenic departure back to Islamabad.' }
    ]
  },
  {
    id: 'camping-hapakun',
    title: 'Hapakun Meadows Camping',
    region: 'Hunza',
    duration: '2 Days',
    price: '$250',
    originalPrice: '$350',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Cozy, green, and perfect for beginners, couples, or families. Trek through dense alpine forests to reach lush pastures.',
    longDescription: 'Enjoy a beautiful, moderate trek through dense alpine forests to reach the lush green pastures of Hapakun. Focus on the relaxed evening vibe, grazing yaks, and a warm bonfire surrounded by pristine nature.',
    highlights: ['Deep-Sky Stargazing', 'Live Rabab Music', 'Bonfire & Live BBQ', 'Premium Alpine Gear'],
    itinerary: [
      { day: 1, title: 'Trek to Hapakun & Bonfire', description: 'Trek to Hapakun meadows, enjoy an evening of live Rabab music, BBQ, and stargazing.' },
      { day: 2, title: 'Morning Views & Descent', description: 'Wake up to crisp mountain air and descend back.' }
    ]
  },
  {
    id: 'camping-rakaposhi',
    title: 'Rakaposhi Base Camp Retreat',
    region: 'Hunza',
    duration: '3 Days',
    price: '$450',
    originalPrice: '$550',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1522771730849-014529ed7f3e?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Thrilling, rugged, and majestic. Camp at 3,500m right beside the sweeping Minapin Glacier.',
    longDescription: 'Camp at 3,500m right beside the sweeping Minapin Glacier. Focus on the jaw-dropping, vertical 7,788m ice wall of Rakaposhi illuminated by moonlight. Experience expedition-style camping and the absolute thrill of a bonfire in the high mountains.',
    highlights: ['Deep-Sky Stargazing', 'Live Rabab Music', 'Bonfire & Live BBQ', 'Premium Alpine Gear'],
    itinerary: [
      { day: 1, title: 'Ascent to Tagafari', description: 'Hike up to the base camp, settle in the expedition tents.' },
      { day: 2, title: 'Glacier Walk & Stargazing', description: 'Walk near the Minapin glacier and enjoy stargazing at night.' },
      { day: 3, title: 'Descent', description: 'Descend to the valley.' }
    ]
  },
  {
    id: 'camping-kho',
    title: 'Kho Camping Site Escape',
    region: 'Gilgit',
    duration: '2 Days',
    price: '$200',
    originalPrice: '$300',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1504280390267-33106d152c11?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Peaceful, exclusive, and deeply relaxing off-the-beaten-path retreat.',
    longDescription: 'Highlight this hidden gem site as the perfect off-the-beaten-path retreat. Focus on the tranquility, the sound of the nearby flowing river/stream, and the ultimate privacy it offers for a perfect, uninterrupted evening around the campfire.',
    highlights: ['Deep-Sky Stargazing', 'Live Rabab Music', 'Bonfire & Live BBQ', 'Premium Alpine Gear'],
    itinerary: [
      { day: 1, title: 'Arrival & Bonfire', description: 'Arrive at Kho camping site, enjoy private bonfire and BBQ.' },
      { day: 2, title: 'Riverside Walk & Departure', description: 'Morning walk by the river and return.' }
    ]
  },
  {
    id: 'women-hunza-culture',
    title: 'Hunza Cultural Immersion & Artisans',
    region: 'Hunza',
    duration: '6 Days',
    price: '$850',
    originalPrice: '$1,000',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Bespoke women-only trip guided by local females. Visit artisans, forts, and families.',
    longDescription: 'A bespoke women-only cultural trip through the Hunza Valley. Visit women-led carpet weaving centers, explore the ancient Altit and Baltit forts, and share tea with local families, all while guided by a knowledgeable local female guide.',
    highlights: ['Women-led carpet weaving centers', 'Guided by local female experts', 'Altit & Baltit Forts', 'Cultural exchange with local families'],
    itinerary: [
      { day: 1, title: 'Arrival in Hunza', description: 'Meet your female guide and settle in Karimabad.' },
      { day: 2, title: 'Forts & History', description: 'Explore Altit and Baltit forts with a historical focus.' },
      { day: 3, title: 'Women Artisans', description: 'Visit local women-run carpet weaving and craft centers.' },
      { day: 4, title: 'Village Walks', description: 'Gentle walk through the villages, tea with a local family.' },
      { day: 5, title: 'Passu Cones', description: 'Day trip to Hussaini Bridge and Passu Cones.' },
      { day: 6, title: 'Departure', description: 'Return journey to Gilgit or airport.' }
    ]
  },
  {
    id: 'women-alpine-trek',
    title: 'Alpine Sisterhood Trek',
    region: 'Hunza',
    duration: '4 Days',
    price: '$500',
    originalPrice: '$650',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1522771730849-014529ed7f3e?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Gentle hikes around Borith Lake and Passu Glacier guided by female mountaineers.',
    longDescription: 'Join a supportive group of women for light to moderate trekking around the beautiful Borith Lake and Passu Glacier. Guided by experienced local female mountaineers, this trek combines breathtaking scenery with a strong sense of camaraderie.',
    highlights: ['Borith Lake', 'Passu Glacier viewpoint', 'Guided by female mountaineers', 'Supportive group environment'],
    itinerary: [
      { day: 1, title: 'Journey to Gulmit', description: 'Arrival in Gulmit and briefing for the trek.' },
      { day: 2, title: 'Borith Lake', description: 'Hike to Borith Lake and enjoy the serene environment.' },
      { day: 3, title: 'Passu Glacier View', description: 'Trek to the Passu Glacier viewpoint and return.' },
      { day: 4, title: 'Farewell', description: 'Relaxed morning and departure.' }
    ]
  },
  {
    id: 'women-culinary-tour',
    title: 'Flavors of Gilgit-Baltistan',
    region: 'Gilgit',
    duration: '5 Days',
    price: '$750',
    originalPrice: '$900',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Culinary journey focusing on the local foods of Hunza and Skardu. Hands-on cooking classes.',
    longDescription: 'A unique culinary journey focusing on the local foods of Hunza and Skardu. Join local women in their kitchens to learn how to prepare Chapshuro, Diram Pitti, and traditional Mamtu (dumplings). Taste the renowned organic apricots, walnuts, and wild thyme tea.',
    highlights: ['Learn to make Chapshuro & Mamtu', 'Taste Diram Pitti', 'Hands-on cooking with local women', 'Explore local organic markets'],
    itinerary: [
      { day: 1, title: 'Arrival & Welcome Dinner', description: 'Welcome to Gilgit. Enjoy a traditional feast.' },
      { day: 2, title: 'Hunza Cuisine Masterclass', description: 'Travel to Hunza. Learn to cook Chapshuro and Mamtu.' },
      { day: 3, title: 'Organic Orchards', description: 'Visit apricot and walnut orchards. Taste wild thyme tea.' },
      { day: 4, title: 'Balti Cuisine in Skardu', description: 'Travel to Skardu. Learn about Diram Pitti and Balti dishes.' },
      { day: 5, title: 'Local Markets & Departure', description: 'Explore local food markets to buy dried fruits before departure.' }
    ]
  }
];

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'platform-feature-vr',
    title: 'Platform Features: AR/VR Trek Previews and 360° Virtual Walkthroughs',
    slug: 'platform-feature-vr',
    category: 'Platform Updates',
    date: 'July 13, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Explore real landscapes in Hunza, Skardu, and Gilgit before you arrive with our new AR/VR Trek Previews and 360° Virtual Walkthroughs.',
    author: {
      name: 'Northbound Tech Team',
      avatar: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=150&h=150&q=80'
    },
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
    id: 'trekking-karakoram-packing',
    title: 'The Ultimate Guide to Trekking in Karakoram: What to Pack',
    slug: 'trekking-karakoram-packing',
    category: 'Trekking & Gear',
    date: 'May 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Trekking in the wilderness of Baltistan demands meticulous preparation. Find our expert packing list covering gear, insulation layers, hydration, and safety protocols for high altitudes.',
    author: {
      name: 'Abid Balti',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
    },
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

Preparation is key. Ensure your duffel bag remains under the porter limit of 15kg to respect the health and labor rights of our incredible mountain crew, and you’re ready to meet the Throne Room of the Gods!`
  },
  {
    id: 'autumn-in-hunza-photographer',
    title: 'Autumn in Hunza: A Photographer’s Paradise',
    slug: 'autumn-in-hunza-photographer',
    category: 'Travel Guide & Culture',
    date: 'Oct 2, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Each October, Hunza transforms into a breathtaking tapestry of fiery orange, gold, and crimson leaves juxtaposed against snowy summits. Learn how to capture this seasonal wonderland.',
    author: {
      name: 'Zahra Hunzai',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
    },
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

560: Hunza’s autumn is short, fragile, and intensely beautiful. It teaches us the grace of seasons transitioning. Book your ticket, pack your warmer jacket, and let the Karakoram colors inspire your soul!`
  }
];

export const NEW_TOURS: Tour[] = [
  {
    id: 'nangma-valley-trek',
    title: 'Nangma Valley: The Yosemite of the Karakoram Trek',
    region: 'Baltistan',
    duration: '10 Days',
    price: '$1,450',
    originalPrice: '$1,750',
    difficulty: 'Moderate',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Step into the "Yosemite of the Karakoram," a hidden paradise of soaring granite spires, lush pastures, and pristine streams. Perfect for adventurers seeking untouched beauty.',
    longDescription: 'Hidden away in the Hushe Valley, the Nangma Valley is one of Baltistan\'s best-kept secrets. Often compared to Yosemite for its sheer granite walls and dramatic spires, it offers a striking contrast of lush green summer pastures against the jagged, vertical rock faces of Amin Brakk and Great Tower. Unlike the grueling glacier marches of the central Karakoram, this trek is relatively gentle, making it an ideal choice for trekkers looking for maximum scenic reward with moderate physical exertion. Wander through fields of wildflowers, camp beside crystal-clear streams, and fall asleep under the watch of monolithic giants.',
    highlights: [
      'Gaze up at the sheer granite face of Amin Brakk (5,800m)',
      'Camp in lush, pristine alpine pastures surrounded by towering spires',
      'Experience the warm hospitality of the remote Hushe Valley villages',
      'A perfect blend of moderate trekking and world-class dramatic scenery',
      'Photography opportunities akin to Yosemite, but virtually untouched'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Skardu & Briefing', description: 'Arrive in Skardu by flight. Settle into your hotel, meet your mountain guide, and enjoy a briefing about the Nangma adventure.' },
      { day: 2, title: 'Drive to Hushe Village', description: 'Take a scenic 4x4 drive along the mighty Shyok and Hushe rivers. Arrive at Hushe, the highest village in the valley known for its warm Balti hospitality.' },
      { day: 3, title: 'Trek from Hushe to Kande & Amin Brakk Base', description: 'Begin the trek crossing a suspension bridge, ascending steadily through wild pastures into the spectacular Nangma Valley.' },
      { day: 4, title: 'Exploring Nangma Valley & Amin Brakk', description: 'Spend a full day exploring. Hike towards the base of Amin Brakk, marveling at the towering granite rock faces and taking in the serene alpine environment.' },
      { day: 5, title: 'Trek to Shingu Charpa Viewpoint', description: 'Hike further up the valley to witness the striking profile of Shingu Charpa and other nameless vertical spires cutting into the sky.' },
      { day: 6, title: 'Rest & Photography Day', description: 'A leisurely day in the valley. Photograph the wildflowers, crystal streams, and changing golden light on the granite peaks.' },
      { day: 7, title: 'Trek back to Hushe Village', description: 'Bid farewell to the valley and descend back to the welcoming village of Hushe for a hot meal and comfortable village stay.' },
      { day: 8, title: 'Drive back to Skardu', description: 'Return drive to Skardu. Enjoy a hot shower, a celebratory dinner, and free time wandering the local mountaineering bazaar.' },
      { day: 9, title: 'Rest & Exploration in Skardu', description: 'A buffer day to relax. Visit the turquoise Kachura Lakes or hike up to the historic Kharpocho Fort overlooking the Indus.' },
      { day: 10, title: 'Departure from Skardu', description: 'Transfer to the Skardu airport for your onward flight to Islamabad.' }
    ]
  },
  {
    id: 'snow-lake-biafo-trek',
    title: 'Snow Lake & Hispar La: The Great Ice Traverse',
    region: 'Karakoram',
    duration: '16 Days',
    price: '$3,200',
    originalPrice: '$3,600',
    difficulty: 'Extreme',
    image: 'https://images.unsplash.com/photo-1544642490-67509d300eb2?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Embark on an epic glacial traverse over the Biafo and Hispar glaciers, culminating at the mystical Snow Lake, a 16km-wide high-altitude basin of pure ice.',
    longDescription: 'The Snow Lake (Lukpe Lawo) trek is a legendary expedition that takes you deep into the most remote reaches of the Karakoram. Traversing the Biafo and Hispar glaciers—the longest continuous glacial system outside the polar regions—this trek is a true test of endurance and spirit. At its climax lies Snow Lake, a vast, blindingly white basin of ice sitting at 4,770 meters, encircled by nameless, unclimbed peaks. Navigating crevasses, walking on pure glacial ice, and crossing the formidable Hispar La (5,150m) makes this an unparalleled adventure for seasoned trekkers craving absolute isolation and raw glacial majesty.',
    highlights: [
      'Traverse the combined 100km length of the Biafo and Hispar Glaciers',
      'Stand in the center of Snow Lake (Lukpe Lawo), a massive high-altitude ice basin',
      'Experience the extreme thrill of walking on raw, ancient glacial ice',
      'Cross the challenging Hispar La Pass at 5,150 meters',
      'Spot rare wildlife like the snow leopard, Himalayan brown bear, and ibex'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Skardu', description: 'Welcome to Skardu. Meet the expedition team, finalize trekking permits, and rest before the epic journey begins.' },
      { day: 2, title: 'Skardu to Askole', description: 'Embark on a thrilling 4x4 jeep ride through the Braldu Gorge to Askole, the last permanent settlement of the region.' },
      { day: 3, title: 'Askole to Namla', description: 'Trek to the snout of the Biafo Glacier. Step onto the massive ice and rock moraine, setting up our first camp at Namla.' },
      { day: 4, title: 'Namla to Mango', description: 'Continue up the Biafo Glacier. The valley gradually widens, revealing spectacular granite peaks and wild icy formations.' },
      { day: 5, title: 'Mango to Baintha', description: 'Trek over the undulating glacier surface to the green oasis of Baintha, located safely on the lateral moraine.' },
      { day: 6, title: 'Rest & Acclimatization at Baintha', description: 'An essential rest day. Practice crevasse rescue techniques with your guides and acclimatize to the higher altitude.' },
      { day: 7, title: 'Baintha to Marfogoro', description: 'Trek directly onto the white ice of the Biafo Glacier. The walking becomes smoother but the landscape dramatically more stark.' },
      { day: 8, title: 'Marfogoro to Karfogoro', description: 'Navigate complex crevassed zones as you approach the intersection of the vast glacier networks.' },
      { day: 9, title: 'Karfogoro to Hispar La Base (Snow Lake)', description: 'Step onto the vast, magical expanse of Snow Lake. Camp directly on the thick ice in total, isolated wilderness.' },
      { day: 10, title: 'Explore Snow Lake (Lukpe Lawo)', description: 'A day dedicated to absorbing the unbelievable scale, silence, and blinding white expanse of this 16km-wide glacial basin.' },
      { day: 11, title: 'Cross Hispar La to Khani Basa', description: 'A grueling, pre-dawn start to cross the 5,150m Hispar La Pass, followed by a steep and technical descent onto the Hispar Glacier.' },
      { day: 12, title: 'Khani Basa to Yutmaru Glacier', description: 'Trek down the Hispar side, carefully navigating intersecting side glaciers and tricky lateral moraine paths.' },
      { day: 13, title: 'Yutmaru to Dachigan', description: 'Enjoy increasingly green campsites as you descend further, leaving the harshest high-altitude ice behind.' },
      { day: 14, title: 'Dachigan to Hispar Village', description: 'Arrive at the first permanent settlement in nearly two weeks, the welcoming village of Hispar.' },
      { day: 15, title: 'Drive to Karimabad (Hunza)', description: 'Take a jeep drive to the beautiful Hunza Valley. Celebrate your successful traverse with a hot shower and local feast.' },
      { day: 16, title: 'Departure from Hunza', description: 'Final farewells and transfer down the Karakoram Highway for your onward journey.' }
    ]
  }
];

// Append them to the TOURS_DATA array
TOURS_DATA.push(...NEW_TOURS);
