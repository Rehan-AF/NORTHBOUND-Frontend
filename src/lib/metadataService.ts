import { Metadata } from 'next';

export interface RouteMetadataConfig {
  route: string;
  title: string;
  description: string;
  keywords?: string[];
  openGraph?: {
    title?: string;
    description?: string;
    images?: string[];
    type?: string;
  };
}

// Local fallback dictionary keyed by route path.
// When the backend API (`/api/seo/metadata?route=...`) is integrated or live, 
// dynamic dashboard edits will override these defaults automatically.
const DEFAULT_ROUTE_METADATA: Record<string, RouteMetadataConfig> = {
  '/': {
    route: '/',
    title: 'Northbound Tours | Karakoram & Himalayas Expeditions',
    description: 'Premier high-altitude mountaineering, trekking, and cultural journeys across Gilgit-Baltistan, K2, Rakaposhi, and Hunza Valley.',
    keywords: ['K2 Base Camp', 'Karakoram expeditions', 'Pakistan trekking', 'Northbound Tours', 'Hunza Valley', 'mountaineering guides'],
  },
  '/destinations': {
    route: '/destinations',
    title: 'Explore Destinations | Skardu, Hunza, Diamer & Karakoram | Northbound Tours',
    description: 'Discover world-class mountaineering and cultural destinations across Northern Pakistan including K2 Concordia, Rakaposhi, and Nanga Parbat.',
    keywords: ['Skardu', 'Hunza', 'Diamer', 'Baltoro Glacier', 'Karakoram destinations', 'Gilgit-Baltistan tourism'],
  },
  '/itineraries': {
    route: '/itineraries',
    title: 'Expedition & Trekking Itineraries | Northbound Tours',
    description: 'Browse our fully supported, verified itineraries ranging from moderate alpine meadows to strenuous K2 Base Camp and high-altitude climbs.',
    keywords: ['K2 trek itinerary', 'Rakaposhi basecamp trek', 'Pakistan tour itineraries', 'custom mountain treks'],
  },
  '/builder': {
    route: '/builder',
    title: 'Custom Expedition & Trip Builder | Design Your Karakoram Journey',
    description: 'Tailor your private mountaineering or cultural journey across Gilgit-Baltistan with certified local mountain pathfinders.',
    keywords: ['custom expedition builder', 'private trek Pakistan', 'tailormade Karakoram tour'],
  },
  '/weather': {
    route: '/weather',
    title: 'Live Karakoram Weather & KKH Road Alert Center | Northbound Tours',
    description: 'Real-time weather data and high-altitude road conditions along the Karakoram Highway, Babusar Pass, Skardu, and K2 Base Camp.',
    keywords: ['KKH road status', 'Babusar pass weather', 'K2 base camp weather', 'Karakoram Highway live conditions'],
  },
  '/vehicles': {
    route: '/vehicles',
    title: 'Expedition 4x4 Fleet & Mountain Transport | Northbound Tours',
    description: 'Rugged Toyota Land Cruisers, Prado 4x4s, and custom-modified mountain jeeps engineered for the Baltoro track and Karakoram terrain.',
    keywords: ['4x4 rental Gilgit', 'Skardu jeep safari', 'mountain transport Pakistan', 'land cruiser expedition'],
  },
  '/blog': {
    route: '/blog',
    title: 'Climbing Diaries & Field Reports | Northbound Tours Blog',
    description: 'Expert field guides, gear matrices, altitude acclimatization protocols, and first-hand accounts from Karakoram basecamps.',
    keywords: ['mountaineering blog', 'Karakoram climbing diaries', 'acclimatization guide', 'K2 base camp tips'],
  },
  '/contact': {
    route: '/contact',
    title: 'Contact Basecamp & Corporate Group Safaris | Northbound Tours',
    description: 'Get in touch with our Gilgit and Skardu basecamp offices to book certified mountain guides, porters, or corporate expedition retreats.',
    keywords: ['contact Northbound Tours', 'Skardu office', 'Gilgit tourism contact', 'corporate safari Pakistan'],
  },
  '/explore-adventures': {
    route: '/explore-adventures',
    title: 'Explore All Adventures | Skiing, Rafting, Paragliding & Treks',
    description: 'Comprehensive directory of adrenaline adventures, alpine skiing, white-water rafting, and paragliding flights in Northern Pakistan.',
    keywords: ['Pakistan adventure sports', 'Karakoram adventures', 'extreme sports Gilgit'],
  },
  '/skiing': {
    route: '/skiing',
    title: 'Heli-Skiing & Backcountry Alpine Skiing | Northbound Tours',
    description: 'Experience untouched powder and world-class alpine skiing across the Karakoram and Hindu Kush ranges with certified safety guides.',
    keywords: ['Pakistan heli skiing', 'Karakoram backcountry skiing', 'Naltar skiing'],
  },
  '/rafting': {
    route: '/rafting',
    title: 'White-Water Rafting & Kayaking Expeditions | Northbound Tours',
    description: 'Conquer the roaring rapids of the Indus and Hunza rivers with professional safety kayakers and grade IV/V rafting gear.',
    keywords: ['Indus river rafting', 'white water rafting Pakistan', 'Hunza kayaking'],
  },
  '/paragliding': {
    route: '/paragliding',
    title: 'High-Altitude Paragliding & Aerial Tours | Northbound Tours',
    description: 'Soar above 7,000m peaks and glacier valleys with tandem paragliding flights and solo pilot logistics across Hunza and Skardu.',
    keywords: ['paragliding Hunza', 'tandem paragliding Pakistan', 'aerial tour Karakoram'],
  },
  '/trekking': {
    route: '/trekking',
    title: 'Guided Trekking Expeditions | Baltoro & Karakoram Trails',
    description: 'Join fully supported trekking expeditions to K2 Base Camp, Gondogoro La, and hidden alpine valleys with IPPG-certified porters.',
    keywords: ['trekking in Pakistan', 'Baltoro glacier trek', 'Gondogoro La pass', 'guided trekking Karakoram'],
  },
  '/honeymoon': {
    route: '/honeymoon',
    title: 'Luxury Alpine & Sanctuary Honeymoon Retreats | Northbound Tours',
    description: 'Romantic glamping sanctuaries, private cherry orchard villas, and bespoke luxury escapes across Hunza and Skardu.',
    keywords: ['Pakistan honeymoon package', 'Hunza luxury resort', 'romantic retreat Karakoram'],
  },
  '/mountaineering': {
    route: '/mountaineering',
    title: 'High-Altitude 7,000m & 8,000m Mountaineering | Northbound Tours',
    description: 'Full basecamp logistics, high-altitude Sherpa support, oxygen matrices, and permitting for K2, Broad Peak, Gasherbrum, and Spantik.',
    keywords: ['8000m expedition Pakistan', 'K2 expedition logistics', 'Spantik climbing', 'mountaineering agency Skardu'],
  },
  '/cultural': {
    route: '/cultural',
    title: 'Heritage & Silk Route Cultural Journeys | Northbound Tours',
    description: 'Immerse in ancient Silk Road heritage, Balti architecture, Hunzai traditions, and historic mountain fortresses.',
    keywords: ['Silk Route tour Pakistan', 'Balti heritage', 'Hunza cultural tour', 'Altit Baltit fort'],
  },
  '/festivals': {
    route: '/festivals',
    title: 'Seasonal Festivals & Cultural Celebrations | Northbound Tours',
    description: 'Witness vibrant seasonal festivals including Shandur Polo Festival, Hunza Blossom, Ginani, and autumn harvest celebrations.',
    keywords: ['Shandur polo festival', 'Hunza cherry blossom tour', 'Pakistan cultural festivals'],
  },
  '/buddhist': {
    route: '/buddhist',
    title: 'Ancient Buddhist Heritage Trail & Rock Carvings | Northbound Tours',
    description: 'Explore Gandhara heritage, Kargah Buddha, sacred Indus rock petroglyphs, and ancient monastery pathways across Northern Pakistan.',
    keywords: ['Buddhist heritage Pakistan', 'Kargah Buddha Gilgit', 'Indus rock carvings', 'Gandhara trail'],
  },
  '/camping': {
    route: '/camping',
    title: 'Glamping & Alpine Astro-Retreats | Northbound Tours',
    description: 'Luxurious geodesic dome camping and astrophotography retreats beneath the clearest night skies in the Karakoram.',
    keywords: ['glamping Pakistan', 'astrophotography Karakoram', 'luxury camping Skardu'],
  },
  '/women': {
    route: '/women',
    title: 'Women-Only Expeditions & Sanctuary Retreats | Northbound Tours',
    description: 'Empowering, safe, and culturally respectful trekking adventures led exclusively by certified female mountain guides and staff.',
    keywords: ['women only tours Pakistan', 'female mountain guides Hunza', 'safe women trekking'],
  },
  '/gpx': {
    route: '/gpx',
    title: 'Digital Itineraries & Verified GPX Trail Downloads | Northbound Tours',
    description: 'Download verified, high-precision GPX waypoints, offline satellite tracks, and altitude profiles for Karakoram trekking trails.',
    keywords: ['K2 base camp GPX download', 'Pakistan trail maps offline', 'Karakoram GPS coordinates'],
  },
  '/map': {
    route: '/map',
    title: 'Interactive 3D Karakoram GPS Map & Elevation Profiles | Northbound Tours',
    description: 'Explore routes, waypoints, campsite coordinates, and live altitude profiles across K2 Base Camp, Concordia, and Rakaposhi.',
    keywords: ['interactive map K2', 'Baltoro 3D map', 'Pakistan trek elevation chart'],
  },
  '/visa': {
    route: '/visa',
    title: 'Visa & NOC Permit Field Guide for Mountaineers | Northbound Tours',
    description: 'Step-by-step guidance on Pakistan tourist e-Visas, Central Karakoram National Park (CKNP) permits, and restricted zone NOCs.',
    keywords: ['Pakistan tourist visa guide', 'CKNP permit cost', 'K2 climbing permit NOC', 'trekking permit Pakistan'],
  },
  '/vlogger-hub': {
    route: '/vlogger-hub',
    title: 'Traveller & Vlogger Hub | Content Creator Expeditions | Northbound Tours',
    description: 'Specialized logistics, drone permit assistance, satellite uplink, and location scouting for vloggers and documentary filmmakers.',
    keywords: ['vlogger tour Pakistan', 'filming permit Karakoram', 'content creator expedition Gilgit'],
  },
};

/**
 * Fetches SEO metadata dynamically based on the frontend route path.
 * Connects to the backend dashboard API endpoint so admins can update SEO
 * live from the dashboard without code changes.
 * Falls back to DEFAULT_ROUTE_METADATA if the API is unreachable during build or local dev.
 */
export async function getRouteMetadata(
  route: string,
  customFallback?: Partial<Metadata>
): Promise<Metadata> {
  const backendApiUrl = process.env.NEXT_PUBLIC_API_URL || '';
  const normalizedRoute = route.startsWith('/') ? route : `/${route}`;

  let fetchedConfig: RouteMetadataConfig | null = null;

  // Attempt dynamic backend fetch if API URL is configured
  if (backendApiUrl) {
    try {
      const response = await fetch(
        `${backendApiUrl}/api/seo/metadata?route=${encodeURIComponent(normalizedRoute)}`,
        {
          next: { revalidate: 60 }, // Revalidate every 60 seconds or on demand
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        fetchedConfig = await response.json();
      }
    } catch (error) {
      // Backend unreachable or local development without API running
      console.warn(`[SEO Service] Could not fetch remote metadata for ${normalizedRoute}, using defaults.`);
    }
  }

  // Use fetched config, or default dictionary, or generic fallback
  const defaultConfig = DEFAULT_ROUTE_METADATA[normalizedRoute] || {
    route: normalizedRoute,
    title: customFallback?.title ? String(customFallback.title) : 'Northbound Tours | Karakoram Expeditions',
    description: customFallback?.description ? String(customFallback.description) : 'Explore premier high-altitude mountaineering and cultural adventures across Gilgit-Baltistan.',
  };

  const finalConfig = fetchedConfig || defaultConfig;

  return {
    title: finalConfig.title,
    description: finalConfig.description,
    keywords: finalConfig.keywords || defaultConfig.keywords,
    openGraph: {
      title: finalConfig.openGraph?.title || finalConfig.title,
      description: finalConfig.openGraph?.description || finalConfig.description,
      type: 'website',
      url: `https://northboundtours.pk${normalizedRoute}`,
      images: finalConfig.openGraph?.images || [
        'https://images.unsplash.com/photo-1549880181-56a44cf8a4a1?auto=format&fit=crop&w=1200&h=630&q=80',
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalConfig.title,
      description: finalConfig.description,
    },
    ...customFallback,
  };
}
