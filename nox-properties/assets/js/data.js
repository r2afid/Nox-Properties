/* ==========================================================================
   Nox Properties — data.js
   Single source of truth for all listings and shared reference data.
   Edit this file to add/remove properties; every page updates automatically.

   Bangladeshi market convention (per the country's leading developers):
   flat sizes are shown in sft, land in katha, and completion status is
   labelled (Ready / Ongoing / New Launch). Purchase prices are NOT
   published — the current rate is quoted privately after enquiry.
   Rentals are the exception: monthly rent is always stated.
   Loaded on: all pages (index, properties, contact)
   ========================================================================== */

var IMG = 'assets/img/';

var LISTINGS = [
  {
    id: 'g2-amberline',
    title: 'The Amberline Residence',
    loc: 'Gulshan 2, Dhaka',
    areaKey: 'gulshan',
    type: 'apartment',
    status: 'ready',
    sizeSft: 2650,
    sizeLabel: '2,650 (sft)',
    badges: ['Featured'],
    meta: [['4 Beds', 'bed'], ['4 Baths', 'bath'], ['11th Floor', 'floor'], ['Corner Unit', 'floor']],
    desc: 'A south-facing corner unit on the 11th floor of Gulshan\u2019s most discreet new address, with wraparound lake views from the living room, imported fittings in all four bathrooms and two dedicated parking bays. The building runs full-building generator backup, 24/7 manned security and a residents\u2019 rooftop garden.',
    feats: ['South-facing corner unit', '2 parking bays', 'Full-building generator', 'Rooftop residents\u2019 garden', 'RAJUK-approved plan', 'Titas gas line', 'Ready to move in'],
    specs: { facing: 'South-East Corner', layout: '2 Units / Floor', parking: '2 Dedicated Bays', handover: 'Ready Now' },
    imgs: ['tower-gulshan.jpg', 'interior-luxury-living.jpg', 'interior-warm.jpg'],
    agent: { av: 'NJ', name: 'Nusrat Jahan', role: 'Head of Residential \u00b7 Gulshan & Baridhara', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'banani-skygarden',
    title: 'Skygarden Heights, Level 7',
    loc: 'Banani, Dhaka',
    areaKey: 'banani',
    type: 'apartment',
    status: 'ongoing',
    sizeSft: 2100,
    sizeLabel: '2,100 (sft)',
    badges: [],
    meta: [['3 Beds', 'bed'], ['3 Baths', 'bath'], ['Level 7', 'floor'], ['12-Unit Building', 'floor']],
    desc: 'A boutique 12-unit building two lanes off Kamal Atat\u00fcrk Avenue \u2014 every apartment opens onto a double-height green terrace. Walking distance to Banani 11 schools, caf\u00e9s and Gulshan Lake. Handover December 2026; the developer maintains the building for the first two years.',
    feats: ['Double-height green terrace', 'Boutique building \u00b7 12 units', '1 parking bay', 'CCTV + intercom', 'Walk to Kamal Atat\u00fcrk Avenue', 'Handover: December 2026'],
    specs: { facing: 'South-Facing', layout: 'Single Unit / Floor', parking: '1 Covered Bay', handover: 'Dec 2026' },
    imgs: ['tower-terraces.jpg', 'interior-furnished.jpg', 'interior-classic.jpg'],
    agent: { av: 'SH', name: 'Sabrina Haque', role: 'Senior Advisor \u00b7 Banani & Gulshan', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'dhan-heritage',
    title: 'Heritage Court, Road 27',
    loc: 'Dhanmondi, Dhaka',
    areaKey: 'dhanmondi',
    type: 'apartment',
    status: 'ready',
    sizeSft: 1520,
    sizeLabel: '1,520 (sft)',
    badges: [],
    meta: [['3 Beds', 'bed'], ['2 Baths', 'bath'], ['Corner Flat', 'floor'], ['Rooftop Rights', 'floor']],
    desc: 'Classic Dhanmondi living three minutes\u2019 walk from the lake \u2014 a renovated corner flat in a low-density 1998 building with new certified wiring, rooftop rights and a quiet, family-oriented co-owners\u2019 committee. An ideal first home near the area\u2019s top schools.',
    feats: ['3 min walk to Dhanmondi Lake', 'Renovated 2025 \u00b7 certified wiring', 'Corner flat \u00b7 cross ventilation', 'Rooftop rights', 'Low-density building', 'Ready to move in'],
    specs: { facing: 'East-South Corner', layout: '2 Units / Floor', parking: '1 Covered Bay', handover: 'Ready Now' },
    imgs: ['tower-midrise.jpg', 'interior-bright.jpg', 'interior-cozy.jpg'],
    agent: { av: 'SH', name: 'Sabrina Haque', role: 'Senior Advisor \u00b7 Dhanmondi & Uttara', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'bari-lakeside',
    title: 'Lakeside Duplex, Block J',
    loc: 'Baridhara J Block, Dhaka',
    areaKey: 'baridhara',
    type: 'duplex',
    status: 'ready',
    sizeSft: 3400,
    sizeLabel: '3,400 (sft)',
    badges: ['Featured'],
    meta: [['5 Beds', 'bed'], ['5 Baths', 'bath'], ['Top 2 Floors', 'floor'], ['Private Lift Lobby', 'floor']],
    desc: 'A rare duplex spread over the top two floors of an embassy-lane building, with a private internal stair, 22-ft living-room ceiling and uninterrupted lake-and-greens views. A Diplomatic Zone address with 24/7 embassy-grade security and a private lift lobby.',
    feats: ['Private internal staircase', '22-ft living-room ceiling', 'Private lift lobby', 'Diplomatic Zone security', '3 parking bays', 'Ready to move in'],
    specs: { facing: 'North-East Lake View', layout: 'Top 2 Floors Duplex', parking: '3 Basement Bays', handover: 'Ready Now' },
    imgs: ['house-duplex.jpg', 'interior-tall.jpg', 'interior-narrow.jpg'],
    agent: { av: 'NJ', name: 'Nusrat Jahan', role: 'Head of Residential \u00b7 Gulshan & Baridhara', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'bash-greenview',
    title: 'Green View, Block C',
    loc: 'Bashundhara R/A, Dhaka',
    areaKey: 'bashundhara',
    type: 'apartment',
    status: 'ready',
    sizeSft: 1650,
    sizeLabel: '1,650 (sft)',
    badges: [],
    meta: [['3 Beds', 'bed'], ['2 Baths', 'bath'], ['Park-Facing', 'floor'], ['1 Parking Bay', 'floor']],
    desc: 'A practical family flat in Block C with park-facing bedrooms, solar backup for common lighting and lifts, and every daily need within a ten-minute rickshaw ride \u2014 schools, hospitals and the shopping complex. Clean title, developer terms, bank finance arranged.',
    feats: ['Park-facing bedrooms', 'Solar common backup', 'Bank finance arranged', '1 parking bay', 'Ready registration', 'Ready to move in'],
    specs: { facing: 'North-Facing Park', layout: '3 Units / Floor', parking: '1 Covered Bay', handover: 'Ready Now' },
    imgs: ['building-green.jpg', 'interior-cozy.jpg', 'interior-warm.jpg'],
    agent: { av: 'AC', name: 'Arman Chowdhury', role: 'Director \u00b7 Bashundhara & Investments', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'gul-cielo',
    title: 'Cielo Penthouse',
    loc: 'Gulshan 1, Dhaka',
    areaKey: 'gulshan',
    type: 'penthouse',
    status: 'new',
    sizeSft: 3800,
    sizeLabel: '3,800 (sft)',
    badges: ['Featured'],
    meta: [['4 Beds', 'bed'], ['5 Baths', 'bath'], ['Full Top Floor', 'floor'], ['360\u00b0 Views', 'floor']],
    desc: 'The full top floor of a 14-storey Gulshan 1 tower \u2014 a private sky-home with 360\u00b0 city views, a 60-ft internal terrace, staff quarters with separate entry and a dedicated driver\u2019s room in the basement. Interiors by a Milan-trained studio; the rate includes full furnishing. Handover June 2027.',
    feats: ['Full private floor', '360\u00b0 skyline views', '60-ft internal terrace', 'Staff quarters \u00b7 separate entry', 'Fully furnished', '3 parking bays', 'Handover: June 2027'],
    specs: { facing: '360\u00b0 Open Aspect', layout: 'Full 14th Floor', parking: '3 Basement Bays', handover: 'Jun 2027' },
    imgs: ['interior-luxury-living.jpg', 'interior-classic.jpg', 'interior-tall.jpg'],
    agent: { av: 'NJ', name: 'Nusrat Jahan', role: 'Head of Residential \u00b7 Gulshan & Baridhara', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'bash-plot',
    title: '5-Katha Corner Plot, Block J',
    loc: 'Bashundhara R/A, Dhaka',
    areaKey: 'bashundhara',
    type: 'plot',
    status: 'ready',
    sizeSft: 3600,
    sizeLabel: '5 (Katha)',
    katha: 5,
    badges: [],
    meta: [['3,600 (sft)', 'area'], ['60-ft Road', 'road'], ['Corner', 'plot'], ['South-Facing', 'plot']],
    desc: 'A south-facing corner plot on a 60-ft road in Block J \u2014 ready for immediate registration, with mutation (nam-jari) already complete and all development charges cleared to RAJUK. Ideal for a custom G+3 family home, or a hold-and-appreciate land position in the city\u2019s fastest-rising block.',
    feats: ['5 katha \u00b7 3,600 (sft)', '60-ft road frontage', 'Corner \u00b7 south-facing', 'Mutation complete', 'Development charges cleared', 'Immediate registration'],
    specs: { facing: 'South-West Corner', layout: 'G+3 Eligible Plot', parking: '60-ft Front Road', handover: 'Immediate Deed' },
    imgs: ['plot-land.jpg', 'house-modern-1.jpg', 'house-modern-2.jpg'],
    agent: { av: 'AC', name: 'Arman Chowdhury', role: 'Director \u00b7 Bashundhara & Investments', tel: '+880 1712 458 900' },
    interest: 'investment'
  },
  {
    id: 'ban-rental',
    title: 'Furnished 3-Bed, Road 12',
    loc: 'Banani, Dhaka',
    areaKey: 'banani',
    type: 'apartment',
    status: 'rent',
    rentLabel: '৳ 95,000',
    rentSuffix: '/ month',
    sizeSft: 1750,
    sizeLabel: '1,750 (sft)',
    badges: [],
    meta: [['3 Beds', 'bed'], ['3 Baths', 'bath'], ['Furnished', 'floor'], ['Service Charge Incl.', 'floor']],
    desc: 'A move-in-ready furnished flat for expatriate and corporate families \u2014 Italian kitchen, inverter ACs throughout, high-speed fibre installed and building staff trained by our management team. Rent is inclusive of service charges; an 11-month registered agreement is standard.',
    feats: ['Fully furnished', 'Inverter ACs throughout', 'Fibre internet ready', 'Service charge included', 'Registered 11-month agreement', 'Available immediately'],
    specs: { facing: 'South-Facing', layout: '2 Units / Floor', parking: '1 Dedicated Bay', handover: 'Immediate Let' },
    imgs: ['interior-furnished.jpg', 'interior-narrow.jpg', 'interior-warm.jpg'],
    agent: { av: 'SH', name: 'Sabrina Haque', role: 'Leasing Lead \u00b7 Banani & Baridhara', tel: '+880 1712 458 900' },
    interest: 'renting'
  },
  {
    id: 'mir-morning',
    title: 'Morning Light, Block D',
    loc: 'Mirpur DOHS, Dhaka',
    areaKey: 'mirpur',
    type: 'apartment',
    status: 'ready',
    sizeSft: 1050,
    sizeLabel: '1,050 (sft)',
    badges: [],
    meta: [['2 Beds', 'bed'], ['2 Baths', 'bath'], ['2nd Floor', 'floor'], ['1 Parking Bay', 'floor']],
    desc: 'An honest starter flat inside Mirpur DOHS \u2014 quiet internal road, army-maintained area with its own mosque, park and market, and a twelve-minute drive to the airport. Recently painted, wiring certified, and a family handover ready this month.',
    feats: ['DOHS security & maintenance', '12 min to airport', 'Certified wiring', 'Reasonable entry rate', '1 parking bay', 'Ready to move in'],
    specs: { facing: 'East-Facing', layout: '2 Units / Floor', parking: '1 Covered Bay', handover: 'Ready Now' },
    imgs: ['tower-dohs.jpg', 'interior-bright.jpg', 'interior-classic.jpg'],
    agent: { av: 'SH', name: 'Sabrina Haque', role: 'Senior Advisor \u00b7 Dhanmondi & Mirpur', tel: '+880 1712 458 900' },
    interest: 'buying'
  },
  {
    id: 'utt-sector11',
    title: 'Sector 11 Family Flat, Road 7',
    loc: 'Uttara Sector 11, Dhaka',
    areaKey: 'uttara',
    type: 'apartment',
    status: 'ready',
    sizeSft: 1450,
    sizeLabel: '1,450 (sft)',
    badges: [],
    meta: [['3 Beds', 'bed'], ['3 Baths', 'bath'], ['4th Floor', 'floor'], ['1 Parking Bay', 'floor']],
    desc: 'A bright south-facing flat on a wide Sector 11 avenue \u2014 walking distance to the Sector 11 park, mosques and international schools, and twenty minutes from Hazrat Shahjalal International Airport. Clean RAJUK papers, full backup generator and steady corporate-tenant demand.',
    feats: ['Wide 40-ft sector road', '20 min to airport', 'Full generator backup', '1 parking bay', 'RAJUK-approved plan', 'Ready to move in'],
    specs: { facing: 'South-Facing', layout: '2 Units / Floor', parking: '1 Covered Bay', handover: 'Ready Now' },
    imgs: ['house-compact.jpg', 'interior-bright.jpg', 'interior-warm.jpg'],
    agent: { av: 'AC', name: 'Arman Chowdhury', role: 'Director \u00b7 Uttara & Investments', tel: '+880 1712 458 900' },
    interest: 'buying'
  }
];

var AREA_NAMES = {
  gulshan: 'Gulshan',
  banani: 'Banani',
  baridhara: 'Baridhara',
  dhanmondi: 'Dhanmondi',
  bashundhara: 'Bashundhara R/A',
  uttara: 'Uttara',
  mirpur: 'Mirpur'
};

/* completion status labels, shared by badges, filters and the modal */
var STATUS_LABEL = {
  ready: 'Ready to Move',
  ongoing: 'Ongoing',
  new: 'New Launch',
  rent: 'For Rent'
};
