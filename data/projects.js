// Content layer for the projects section (no database in this static Next.js site).
// Edit this file (or replace it with a CMS/API later). NEVER invent values: use null -> UI shows "Contact for Details" / "Price on Request".
// Every entry lists its official source(s) and the date it was last checked.
export const VERIFIED_ON = '2026-12-15';

export const LOCATIONS = [
  { slug: 'dholera-sir', name: 'Dholera SIR', blurb: 'Gujarat’s planned greenfield smart city region.' },
  { slug: 'dubai', name: 'Dubai', blurb: 'Freehold apartments & townhouses by Danube Properties.' },
  { slug: 'mumbai-pune-corridor', name: 'Mumbai–Pune Corridor', blurb: 'Projects around the Mumbai–Pune growth belt.' },
  { slug: 'pune', name: 'Pune', blurb: 'Residential projects by Shapoorji Pallonji Real Estate.' },
  { slug: 'goa', name: 'Goa', blurb: 'Villas, holiday homes & plots — curated list coming soon.' },
];

export const DEVELOPERS = {
  'danube-properties': { name: 'Danube Properties', country: 'UAE', url: 'https://danubeproperties.com/', about: 'Dubai-based residential developer, part of the Danube Group. Known for furnished apartments and payment-plan-led launches.' },
  'shapoorji-pallonji-real-estate': { name: 'Shapoorji Pallonji Real Estate', country: 'India', url: 'https://www.shapoorjirealestate.com/', about: 'The real-estate arm of the Shapoorji Pallonji Group, with residential projects across Mumbai, Pune and other Indian cities.' },
};

const base = {
  id: null, slug: null, name: null, developerSlug: null, country: null, region: null, city: null, locality: null, address: null,
  locationSlug: null, category: 'Residential', type: null, short: null, overview: null,
  startingPrice: null, currency: null, priceNote: null, configurations: null, size: null, sizeUnit: null,
  amenities: null, highlights: null, nearby: null, connectivity: null, launchDate: null, handover: null,
  status: null, regulatory: null, regulatoryStatus: 'Not verified — check the regulator portal', image: null, gallery: [], floorPlans: [],
  masterPlan: null, brochure: null, mapQuery: null, metaTitle: null, metaDescription: null, imageAlt: null,
  sources: [], lastVerified: VERIFIED_ON, featured: false, published: true,
};
const p = (o) => ({ ...base, ...o });

const danube = (o) => p({
  developerSlug: 'danube-properties', country: 'United Arab Emirates', region: 'Dubai', city: 'Dubai', locationSlug: 'dubai',
  currency: 'AED', regulatory: null,
  regulatoryStatus: 'Not verified — check Dubai Land Department (Trakheesi / RERA) before purchase',
  priceNote: 'Pricing, payment plan and handover date: see the official project page',
  sources: [`https://danubeproperties.com/portfolio/${o.officialSlug}/`], brochure: `https://danubeproperties.com/portfolio/${o.officialSlug}/`,
  ...o,
});

const spre = (o) => p({
  developerSlug: 'shapoorji-pallonji-real-estate', country: 'India', region: 'Maharashtra', currency: 'INR',
  regulatory: null, regulatoryStatus: 'Not verified — check the MahaRERA portal using the project name',
  sources: ['https://www.shapoorjirealestate.com/'], brochure: 'https://www.shapoorjirealestate.com/',
  priceNote: 'Starting price as displayed by the developer on 15 Dec 2026; subject to change, taxes and charges',
  ...o,
});

export const projects = [
  // ---------- Dubai · Danube Properties ----------
  danube({ id: 'DXB-001', slug: 'shahrukhz-residences-dubai-maritime-city', officialSlug: 'shahrukhz-residences', name: 'Shahrukhz Residences by Danube', locality: 'Dubai Maritime City', type: 'Apartments & penthouses',
    short: 'Fully furnished waterfront residences in Dubai Maritime City.', overview: 'Listed by Danube Properties among its latest launches: fully furnished waterfront residences in Dubai Maritime City, from studios to 3-bedroom apartments plus ultra-luxury penthouses.',
    configurations: ['Studio', '1 BR', '2 BR', '3 BR', 'Penthouses'], status: 'Latest launch (per developer)', featured: true, mapQuery: 'Dubai Maritime City, Dubai',
    metaTitle: 'Shahrukhz Residences by Danube – Dubai Maritime City | Mukul Infra', metaDescription: 'Fully furnished waterfront apartments and penthouses in Dubai Maritime City by Danube Properties. Enquire for price and payment plan.' }),
  danube({ id: 'DXB-002', slug: 'greenz-by-danube-academic-city', officialSlug: 'greenz-by-danube', name: 'Greenz by Danube', locality: 'Dubai International Academic City', type: 'Townhouses & villas',
    short: 'Danube’s first townhouse-focused community in Dubai.', overview: 'Described by Danube Properties as its first townhouse-focused community, offering 3, 4 and 5-bedroom townhouses and villas in Dubai International Academic City.',
    configurations: ['3 BR townhouse', '4 BR townhouse', '5 BR townhouse / villa'], status: 'Latest launch (per developer)', featured: true, mapQuery: 'Dubai International Academic City, Dubai',
    metaTitle: 'Greenz by Danube – Townhouses in Academic City Dubai | Mukul Infra', metaDescription: '3, 4 and 5-bedroom townhouses and villas in Dubai International Academic City by Danube Properties.' }),
  danube({ id: 'DXB-003', slug: 'serenz-jumeirah-village-circle', officialSlug: 'serenz', name: 'Serenz by Danube', locality: 'Jumeirah Village Circle (JVC)', type: 'Apartments',
    short: 'Studio to 3-bedroom apartments in JVC.', overview: 'Apartments in Jumeirah Village Circle offering studio, 1, 2 and 3-bedroom residences, according to Danube Properties.',
    configurations: ['Studio', '1 BR', '2 BR', '3 BR'], status: 'Latest launch (per developer)', mapQuery: 'Jumeirah Village Circle, Dubai',
    metaTitle: 'Serenz by Danube – Apartments in JVC Dubai | Mukul Infra', metaDescription: 'Studio, 1, 2 and 3-bedroom apartments in Jumeirah Village Circle by Danube Properties.' }),
  danube({ id: 'DXB-004', slug: 'breez-by-danube-dubai-maritime-city', officialSlug: 'breez', name: 'Breez by Danube', locality: 'Dubai Maritime City', type: 'Apartments',
    short: 'A 60-floor waterfront tower with fully furnished homes.', overview: 'A 60-floor waterfront tower in Dubai Maritime City offering fully furnished oceanfront homes and 40+ resort-style amenities, as described by Danube Properties.',
    amenities: ['40+ resort-style amenities (per developer)'], status: 'Latest launch (per developer)', featured: true, mapQuery: 'Dubai Maritime City, Dubai',
    metaTitle: 'Breez by Danube – Waterfront Tower, Dubai Maritime City | Mukul Infra', metaDescription: 'A 60-floor waterfront tower with fully furnished homes in Dubai Maritime City by Danube Properties.' }),
  danube({ id: 'DXB-005', slug: 'aspirz-dubai-sports-city', officialSlug: 'aspirz', name: 'Aspirz by Danube', locality: 'Dubai Sports City', type: 'Convertible hotel apartments & offices',
    short: 'Convertible hotel apartments and offices in Dubai Sports City.', overview: 'Convertible hotel apartments and offices with 30+ amenities, smart units and separate entrances in Dubai Sports City, per Danube Properties.',
    amenities: ['30+ amenities (per developer)', 'Smart units', 'Separate entrances'], status: 'Ongoing (per developer)', mapQuery: 'Dubai Sports City, Dubai',
    metaTitle: 'Aspirz by Danube – Dubai Sports City | Mukul Infra', metaDescription: 'Convertible hotel apartments and offices in Dubai Sports City by Danube Properties.' }),
  danube({ id: 'DXB-006', slug: 'sparklz-al-furjan', officialSlug: 'sparklz', name: 'Sparklz by Danube', locality: 'Al Furjan', type: 'Apartments',
    short: 'Furnished studios, 1, 2 and 3 BHK apartments in Al Furjan.', overview: 'Fully furnished studios and 1, 2 and 3 BHK apartments in Al Furjan, as listed by Danube Properties.',
    configurations: ['Studio', '1 BHK', '2 BHK', '3 BHK'], status: 'Ongoing (per developer)', mapQuery: 'Al Furjan, Dubai',
    metaTitle: 'Sparklz by Danube – Apartments in Al Furjan Dubai | Mukul Infra', metaDescription: 'Furnished studio to 3 BHK apartments in Al Furjan, Dubai by Danube Properties.' }),
  danube({ id: 'DXB-007', slug: 'timez-dubai-silicon-oasis', officialSlug: 'timez', name: 'Timez by Danube', locality: 'Dubai Silicon Oasis', type: 'Convertible apartments',
    short: 'Convertible apartments in Dubai Silicon Oasis.', overview: 'Convertible apartments in Dubai Silicon Oasis: studios that transform into 1 BHK, 1 BHK expandable to 2 BHK, plus 2 and 3 BHK units, per Danube Properties.',
    configurations: ['Studio (convertible to 1 BHK)', '1 BHK (expandable to 2 BHK)', '2 BHK', '3 BHK'], status: 'Ongoing (per developer)', mapQuery: 'Dubai Silicon Oasis, Dubai',
    metaTitle: 'Timez by Danube – Dubai Silicon Oasis | Mukul Infra', metaDescription: 'Convertible apartments in Dubai Silicon Oasis by Danube Properties.' }),

  // ---------- Mumbai–Pune corridor · Shapoorji Pallonji Real Estate ----------
  spre({ id: 'MPC-001', slug: 'spre-indias-wellness-capital-khopoli', name: 'India’s Wellness Capital', locationSlug: 'mumbai-pune-corridor', city: 'Khopoli (Raigad)', locality: 'Near Khopoli — “Mumbai 3.0”',
    type: 'Residential (wellness-themed township)', short: 'A Shapoorji Pallonji project near Khopoli, in the Mumbai–Pune belt.',
    overview: 'Listed by Shapoorji Pallonji Real Estate as “India’s Wellness Capital”, located near Khopoli (“Mumbai 3.0”). Khopoli lies on the Mumbai–Pune route; exact highway frontage, configurations and RERA details must be confirmed with the developer.',
    startingPrice: 9500000, priceNote: 'Starting at ₹95 lakh, all inclusive (developer listing, 15 Dec 2026)', status: 'Per developer website', featured: true, mapQuery: 'Khopoli, Maharashtra',
    metaTitle: 'India’s Wellness Capital near Khopoli – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Shapoorji Pallonji Real Estate project near Khopoli on the Mumbai–Pune belt. Starting at ₹95 lakh (developer listing). Enquire for details.' }),

  // ---------- Pune · Shapoorji Pallonji Real Estate ----------
  spre({ id: 'PUN-001', slug: 'spre-vyomora-hinjawadi-pune', name: 'Vyomora', locationSlug: 'pune', city: 'Pune', locality: 'Hinjawadi', type: 'Residential', startingPrice: 10400000, short: 'Shapoorji Pallonji residential project in Hinjawadi, Pune.', overview: 'Residential project by Shapoorji Pallonji Real Estate in Hinjawadi, Pune. Configurations, possession date and MahaRERA number to be confirmed with the developer.', mapQuery: 'Hinjawadi, Pune', metaTitle: 'Vyomora Hinjawadi Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Shapoorji Pallonji Real Estate’s Vyomora in Hinjawadi, Pune. Starting from ₹1.04 Cr (developer listing). Enquire for details.' }),
  spre({ id: 'PUN-002', slug: 'spre-everra-sp-kingstown-pune', name: 'Everra', locationSlug: 'pune', city: 'Pune', locality: 'SP Kingstown, Pune–Solapur Highway', type: 'Residential (township)', startingPrice: 14200000, short: 'Residential project in SP Kingstown on the Pune–Solapur Highway.', overview: 'Residential project by Shapoorji Pallonji Real Estate within SP Kingstown on the Pune–Solapur Highway. Confirm configurations, possession and MahaRERA details with the developer.', priceNote: 'Starting from ₹1.42 Cr, all inclusive (developer listing, 15 Dec 2026)', mapQuery: 'SP Kingstown, Pune Solapur Highway', metaTitle: 'Everra SP Kingstown Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Everra by Shapoorji Pallonji Real Estate in SP Kingstown, Pune–Solapur Highway. Starting from ₹1.42 Cr (developer listing).' }),
  spre({ id: 'PUN-003', slug: 'spre-treetopia-pune-growth-corridor', name: 'Treetopia', locationSlug: 'pune', city: 'Pune', locality: 'Pune Growth Corridor', type: 'Residential', startingPrice: 9900000, short: 'Shapoorji Pallonji project in the Pune Growth Corridor.', overview: 'Residential project by Shapoorji Pallonji Real Estate, listed in the “Pune Growth Corridor”. Exact address and configurations to be confirmed with the developer.', priceNote: 'Starting at ₹99 lakh onwards (developer listing, 15 Dec 2026)', mapQuery: 'Treetopia Shapoorji Pallonji Pune', metaTitle: 'Treetopia Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Treetopia by Shapoorji Pallonji Real Estate, Pune. Starting at ₹99 lakh onwards (developer listing).' }),
  spre({ id: 'PUN-004', slug: 'spre-vanaha-verdant-bavdhan-pune', name: 'Vanaha Verdant', locationSlug: 'pune', city: 'Pune', locality: 'Near Bavdhan', type: 'Residential', startingPrice: 10900000, short: 'Residential project near Bavdhan, Pune.', overview: 'Residential project by Shapoorji Pallonji Real Estate near Bavdhan, Pune, part of the Vanaha development. Confirm details with the developer.', mapQuery: 'Bavdhan, Pune', metaTitle: 'Vanaha Verdant Bavdhan Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Vanaha Verdant by Shapoorji Pallonji Real Estate near Bavdhan, Pune. From ₹1.09 Cr (developer listing).' }),
  spre({ id: 'PUN-005', slug: 'spre-golfland-at-vanaha-pune', name: 'Golfland at Vanaha', locationSlug: 'pune', city: 'Pune', locality: 'Near Bavdhan', type: 'Residential', startingPrice: 21200000, short: 'Premium residences at Vanaha, near Bavdhan, Pune.', overview: 'Residential offering within Vanaha near Bavdhan, Pune, by Shapoorji Pallonji Real Estate. Confirm details with the developer.', mapQuery: 'Bavdhan, Pune', metaTitle: 'Golfland at Vanaha Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Golfland at Vanaha near Bavdhan, Pune by Shapoorji Pallonji Real Estate. Starting at ₹2.12 Cr (developer listing).' }),
  spre({ id: 'PUN-006', slug: 'spre-wildernest-pune', name: 'Wildernest', locationSlug: 'pune', city: 'Pune', locality: 'Pune', type: 'Residential', startingPrice: 18400000, short: 'Shapoorji Pallonji residential project in Pune.', overview: 'Residential project by Shapoorji Pallonji Real Estate in Pune. Exact locality and configurations to be confirmed with the developer.', mapQuery: 'Wildernest Shapoorji Pallonji Pune', metaTitle: 'Wildernest Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'Wildernest by Shapoorji Pallonji Real Estate, Pune. Starting at ₹1.84 Cr (developer listing).' }),
  spre({ id: 'PUN-007', slug: 'spre-the-vastion-hadapsar-annexe-pune', name: 'The Vastion', locationSlug: 'pune', city: 'Pune', locality: 'Hadapsar Annexe', type: 'Residential', startingPrice: 47000000, short: 'Premium residences at Hadapsar Annexe, Pune.', overview: 'Residential project by Shapoorji Pallonji Real Estate at Hadapsar Annexe, Pune. Confirm configurations, possession and MahaRERA details with the developer.', mapQuery: 'Hadapsar, Pune', metaTitle: 'The Vastion Hadapsar Pune – Shapoorji Pallonji | Mukul Infra', metaDescription: 'The Vastion by Shapoorji Pallonji Real Estate at Hadapsar Annexe, Pune. Starting at ₹4.70 Cr (developer listing).' }),
  spre({ id: 'PUN-008', slug: 'spre-joyville-celestia-pune', name: 'Joyville Celestia', locationSlug: 'pune', city: 'Pune', locality: 'SP Kingstown, Pune–Solapur Highway (Hadapsar–Fursungi)', type: 'Residential (Joyville Homes) – 2 & 3 BHK apartments',
    startingPrice: 6990000, short: 'Wellness-themed 2 & 3 BHK homes in SP Kingstown on the Pune–Solapur Highway, by Joyville (Shapoorji Pallonji).',
    overview: 'Joyville Celestia is a Joyville Homes project at SP Kingstown, a 200+ acre (~8,09,371 sq.m.) urban development on the Pune–Solapur Highway. The Celestia project is spread across ~9 acres (~36,593.65 sq.m.) with more than 75% open space, ~2 acres (~8,093.71 sq.m.) of central amenity space, a vehicle-free podium and 5-tier security, and is built around a wellness theme. Promoter: Joyville Shapoorji Housing Pvt Ltd. Details are from the developer’s sales presentation; some amenities (including the clubhouse) are planned for later phases.',
    configurations: '2 BHK and 3 BHK. Areas printed on the developer’s floor plans: 2 BHK-D 55.05–55.97 sq.m. (592.55–602.45 sq.ft.); 2 BHK-G 65.67–65.82 sq.m. (706.86–708.48 sq.ft.); 2 BHK 71.52 sq.m. (769.83 sq.ft.); 3 BHK-L 86.95–90.69 sq.m. (935.92–976.18 sq.ft.). Area as stated in the floor plans (the developer’s notes refer to carpet area); ±3% variation may apply.',
    size: '~9', sizeUnit: 'acres (project)',
    status: 'Phases 1 & 2 registered with MahaRERA; amenities and clubhouse in later phases (per developer)',
    regulatory: 'MahaRERA: P52100053165, P52100053159 (Joyville Celestia Phase 1 & 2, as printed by the developer)',
    regulatoryStatus: 'Numbers taken from the developer’s sales presentation — verify on https://maharera.mahaonline.gov.in',
    amenities: ['40+ amenities (some in future phases)', 'Clubhouse (future phase)', 'MUGA court', 'Aqua gym (chargeable, vendor-operated)', 'Lap, lounger and kids’ pools', 'Kids’ play area', 'Outdoor gym', 'Cycling & jogging track', 'Rock climbing', 'Skating rink', 'Yoga & meditation zone', 'Naturopathy centre (chargeable, after last phase)', 'Reflexology pathway', 'Herb & aroma gardens', 'Hammock garden', 'Barbecue deck & party lawn', 'Pets’ park', 'Senior citizens’ zone', 'Vehicle-free podium', '24x7 CCTV, video door phone, panic alarm & gas leak detector', 'Air purifier and RO+UV+UF water purifier in each apartment', 'Vitamin-C shower head in master bathroom'],
    highlights: ['Part of SP Kingstown (200+ acres: residences, offices, schools, healthcare, retail)', 'More than 75% open space', 'Vehicle-free podium', 'EDGE green-building certification mentioned by the developer'],
    nearby: 'Schools: Sri Sri Academy 1.9 km, Lexicon International 3.2 km, The Kalyani School 4.1 km. Hospitals: Yog Multispeciality 1.4 km, Devgiri 3.8 km, Sahyadri Super Speciality 3.9 km. Malls: Amanora 6 km, Seasons 6 km, 93 Avenue 7.1 km. Business: SP Infocity 4 km, Magarpatta IT Park 6 km, EON IT Park 10.9 km. Distances as printed by the developer (sourced from the internet).',
    connectivity: 'On the Pune–Solapur Highway: Hadapsar Flyover 2.5 km, Fursungi 3.6 km, Pune Railway Station 12.5 km, Pune Airport 15.2 km. Planned (subject to government approval, not yet operational): metro extension to Hadapsar / SP Infocity within 4 km, Ring Road at 15 km, proposed 30 m R.P. road to Saswad Road.',
    image: '/img/joyville-celestia.jpg', imageAlt: 'Artist’s impression of Joyville Celestia amenities — AI-generated, for representation only',
    mapQuery: 'SP Kingstown Pune Solapur Highway Fursungi',
    metaTitle: 'Joyville Celestia at SP Kingstown, Pune – 2 & 3 BHK | Mukul Infra', metaDescription: 'Joyville Celestia at SP Kingstown, Pune–Solapur Highway. 2 & 3 BHK wellness homes by Joyville (Shapoorji Pallonji), 40+ amenities, MahaRERA registered phases. Starting ₹69.90 lakh.',
    sources: ['Developer sales presentation & floor plans: Joyville Celestia (supplied by client, read 2026-12-20)', 'https://www.shapoorjirealestate.com/', 'https://www.joyvillehomes.com'] }),
];

// ---- helpers ----
export const published = () => projects.filter((x) => x.published);
export const bySlug = (s) => projects.find((x) => x.slug === s && x.published);
export const byLocation = (loc) => published().filter((x) => x.locationSlug === loc);
export const related = (pr, n = 3) => published().filter((x) => x.slug !== pr.slug && (x.locationSlug === pr.locationSlug || x.developerSlug === pr.developerSlug)).slice(0, n);

export function formatPrice(pr) {
  if (pr.startingPrice == null) return 'Price on Request';
  if (pr.currency === 'INR') {
    const v = pr.startingPrice;
    return 'From ₹' + (v >= 1e7 ? +(v / 1e7).toFixed(2) + ' Cr' : +(v / 1e5).toFixed(2) + ' lakh');
  }
  return `From ${pr.currency} ${pr.startingPrice.toLocaleString('en-US')}`;
}
export const show = (v) => (v == null || (Array.isArray(v) && !v.length) ? 'Contact for Details' : Array.isArray(v) ? v.join(', ') : v);
