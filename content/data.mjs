// All website wording lives here. Edit, then run: npm run build
// Q&A pairs are [question, answer].
export const common = {
  notIncluded: [
    'Materials are quoted separately unless the package says "Supply & Install"',
    'Travel outside Barberton / Mbombela: custom travel rate, confirmed on WhatsApp before dispatch',
    'After-hours Emergency Call-Out fee: confirmed on the phone before dispatch',
    'Extra work found on the day is quoted first and only done once you approve it',
  ],
  guarantee: 'You get an invoice and a guarantee. The guarantee terms for your job are written on your quote.',
  leak: 'No Leaks Guarantee: if it leaks after our repair, we come back and fix it.',
};

const quoteQ = ['Do you charge to come and quote?', 'No call-out fee for quotes in Barberton. Outside Barberton / Mbombela there is a custom travel rate, confirmed on WhatsApp before we come.'];

export const services = [
  {
    slug: 'plumbing', name: 'Plumbing', guarantee: 'leak',
    what: 'We install, repair and maintain geysers, pipes, drains, bathrooms, kitchens and sewer lines.',
    included: [
      'Geyser installations, replacements and repairs (elements, thermostats, drip trays)',
      'Vacuum breakers, pressure control valves (PCVs) and TP valves',
      'Bathroom and kitchen plumbing: toilets, basins, sinks, mixers, showers',
      'Septic tank and sewer line installations, unblocking and repairs',
      'JoJo water tank installations, booster pumps, float valves and municipal backup systems',
    ],
    excluded: ['Tiling, plastering and painting after pipe repairs, unless listed on your quote', 'Extra piping or fittings beyond what is listed on your quote'],
    times: ['Geyser replacement: 2-3 hours', 'Tap, mixer or toilet repair: usually 1-2 hours', 'Blocked drain: usually 1-3 hours', 'Septic or sewer line work: confirmed after the site visit'],
    prepare: ['Clear the space under sinks and basins', 'Make sure we can reach the geyser (ceiling hatch)', 'Know where your main water stopcock is'],
    home: 'Yes. An adult must let us in and approve the work.',
    faqs: [
      quoteQ,
      ['How fast can you come for a burst pipe?', 'It is an emergency: we answer in 5 minutes and dispatch the same day. Close your main stopcock while you wait.'],
      ['Do you supply the geyser or do I buy it?', 'You choose. We can supply and install it as a package, or install one you bought.'],
      ['My geyser is leaking. What should I do now?', 'Switch off the geyser at the DB board, close the water supply to it, and call 082 380 3973.'],
      ['Can you unblock a drain or septic line?', 'Yes. We unblock and repair drains, sewer lines and septic tank connections.'],
    ],
    packages: ['geyser-150', 'geyser-200', 'jojo-2500'],
  },
  {
    slug: 'electrical', name: 'Electrical',
    what: 'We find faults, repair and install wiring, plugs, lights and DB boards.',
    included: [
      'Full-house and commercial wiring and rewiring',
      'Distribution Board (DB) upgrades, circuit breakers, earth leakage and surge protection',
      'Plug points (double plugs, waterproof outdoor plugs) and light switches',
      'Indoor LED downlights, outdoor security floodlights and bulkhead fittings',
      'Electrical fault finding, diagnostics and repairs',
    ],
    excluded: ['Electrical Certificate of Compliance (CoC), unless listed on your quote', 'Chasing, plastering and painting walls, unless listed on your quote', 'Municipal or Eskom supply faults and upgrades'],
    times: ['Fault finding: usually 1-3 hours', 'Adding a plug point or light: usually 1-2 hours', 'DB board upgrade: usually half a day to 1 day', 'Rewiring: confirmed after the site visit'],
    prepare: ['Make sure the DB board is accessible', 'Move furniture away from plugs and switches we will work on', 'Tell us what was running when the power tripped'],
    home: 'Yes. We need access to the DB board and rooms, and the power may be off for a while.',
    faqs: [
      quoteQ,
      ['My power keeps tripping. Can you fix it?', 'Yes. We test the circuits, find the faulty appliance or wiring, and quote the repair.'],
      ['Do I get a Certificate of Compliance (CoC)?', 'Tell us if you need one when you ask for your quote. We confirm on the quote who issues it and what it costs.'],
      ['Will my power be off during the work?', 'Usually only the circuits we are working on. For DB board work the whole house may be off, and we tell you before we start.'],
      ['I smell burning from a plug or the DB board. What now?', 'Switch off the main switch if it is safe, do not touch the damaged part, and call 082 380 3973. If there is a fire, get out and call the fire brigade.'],
    ],
    packages: ['db-surge', 'geyser-150'],
  },
  {
    slug: 'aircon-hvac', name: 'Aircon/HVAC',
    what: 'We install, service and repair air conditioners for homes and businesses.',
    included: [
      'Split-unit aircon supply and installation: 9,000, 12,000, 18,000, 24,000 and 30,000 BTU',
      'Preventative servicing, chemical deep-cleaning and filter maintenance',
      'R410A refrigerant gas refills and leak detection',
      'Drainage conduit routing',
      'PC board diagnostics and repairs',
    ],
    excluded: ['Extra copper piping beyond a standard back-to-back installation', 'New electrical circuit or DB board work, unless listed on your quote', 'Scaffolding or lifting equipment for high walls', 'Replacement compressors, boards and other parts'],
    times: ['Aircon installation: 3-4 hours', 'Service: usually about 1 hour per unit', 'Fault finding: usually 1-2 hours'],
    prepare: ['Clear the area under the indoor unit', 'Decide where you want the units', 'Make sure we can reach the outdoor unit and DB board', 'If you rent or are in a complex, get permission first'],
    home: 'Yes. We work inside and outside, and you need to approve the unit positions.',
    faqs: [
      quoteQ,
      ['What size aircon do I need?', 'It depends on room size, windows and sun. We measure on site and recommend a size on your quote.'],
      ['Why is my aircon dripping water inside?', 'Often a blocked drain line or dirty filter. Switch it off and send us a photo on WhatsApp.'],
      ['How often should I service my aircon?', 'At least once a year is a good guide, and more often for heavy use or dusty areas. Check your warranty terms too.'],
      ['Can you install a unit I already bought?', 'Yes. Send us the make, model and a photo of the wall so we can quote the installation.'],
    ],
    packages: ['ac-9000', 'ac-12000', 'ac-18000'],
  },
  {
    slug: 'carpentry', name: 'Carpentry',
    what: 'We build, fit and repair cupboards, doors, shelves and other woodwork.',
    included: [
      'Built-in kitchen and bedroom cupboards',
      'Hanging, adjusting and replacing interior and exterior doors',
      'Locks, handles, hinges and drawer runners',
      'Shelving and storage units',
      'Skirting boards, cornices and trims',
      'Repairs to cupboards, counters, frames and wooden furniture fittings',
      'Wooden decks and pergolas',
    ],
    excluded: ['Stone or granite countertops', 'Appliances, sinks and plumbing connections, unless listed on your quote', 'Painting or varnishing, unless listed on your quote'],
    times: ['Hanging a door: usually 1-3 hours', 'Shelving: usually half a day', 'Built-in cupboards: made to measure, date confirmed on your quote'],
    prepare: ['Empty the cupboards we will work on', 'Clear the floor space', 'Send photos or ideas of the finish you like'],
    home: 'Yes for measuring and fitting. An adult must give access and approve the design.',
    faqs: [
      quoteQ,
      ['Can you make cupboards to fit my space?', 'Yes. We measure on site and quote for your size, material and finish.'],
      ['Can you repair instead of replace?', 'Often yes. Send a photo and we tell you whether a repair makes sense.'],
      ['Which material is best for a kitchen or bathroom?', 'Moisture-resistant board is usually the better choice near water. We explain the options on your quote.'],
      ['Do you supply the doors, locks and handles?', 'We can supply them, or fit ones you bought. Materials are listed separately on your quote.'],
    ],
    packages: [],
  },
  {
    slug: 'painting', name: 'Painting',
    what: 'We prepare and paint the inside and outside of homes and businesses.',
    included: [
      'Interior painting',
      'Exterior painting',
      'Surface preparation and clean finish',
    ],
    excluded: ['Structural cracks, damp-proofing and roof leaks (quoted as separate work)', 'Replastering large areas', 'Moving heavy furniture', 'Scaffolding for high walls or roofs, unless listed on your quote'],
    times: ['One room: usually 1-2 days', 'Inside of a house: usually 3-7 days', 'Exterior: depends on size, preparation and weather'],
    prepare: ['Choose your colours before the start date', 'Remove pictures, curtains and small items', 'Keep children and pets away from wet paint'],
    home: 'No, not all day for exterior work. For interior work, arrange access and approve colours first.',
    faqs: [
      quoteQ,
      ['Is paint included in the quote?', 'Materials are quoted separately unless your quote says "Supply & Install". The quote shows which applies.'],
      ['Can you paint over damp or peeling walls?', 'Paint will not fix damp. The cause must be repaired first, and we point this out at the site visit.'],
      ['How many coats will you apply?', 'The number of coats and the primer are written on your quote, based on the surface and colour.'],
      ['What happens if it rains?', 'Exterior painting waits for dry weather. We agree a new time with you.'],
    ],
    packages: [],
  },
  {
    slug: 'welding', name: 'Welding',
    what: 'We make, install and repair gates, fences, burglar bars and steelwork.',
    included: [
      'Custom steel fabrication',
      'Security gates',
      'Carports and shelters',
      'Steel washing lines',
      'Gates, fences, steelwork and repairs',
    ],
    excluded: ['Gate motors and electrical work, unless listed on your quote', 'Concrete footings and brickwork, unless listed on your quote', 'Powder coating or galvanising', 'Engineer drawings or approvals where required'],
    times: ['On-site weld repair: usually 1-3 hours', 'Burglar bars or security gate: made to measure, then fitted in about 1 day', 'Gates, carports and stands: date confirmed on your quote'],
    prepare: ['Make sure the work area is clear', 'Move cars away from sparks', 'Make sure we can use a power point'],
    home: 'Yes. We need access, power and your approval of measurements and design.',
    faqs: [
      quoteQ,
      ['Can you make a gate from a picture?', 'Yes. Send the picture on WhatsApp. We measure on site and quote.'],
      ['Can you repair my gate where it is?', 'Many repairs can be done on site. Larger repairs may need to go to be worked on.'],
      ['Is painting included?', 'Check your quote. It says whether primer and paint are included.'],
      ['How do I stop rust?', 'Keep it painted, touch up scratches early and keep water from collecting at the base.'],
    ],
    packages: ['gate-d5-evo', 'gate-d5-smart'],
  },
  {
    slug: 'gate-garage-automation', name: 'Gate & Garage Automation',
    what: 'We install and repair gate motors, garage door motors, remotes and access controls.',
    included: [
      'Sliding gate motor installations, repairs and programming: Centurion D2, D3 Smart, D5 Evo, D5 Smart',
      'Garage door motors: Centurion SDO5 Smart+ T12, Easymark 2',
      'Photon Smart safety beams',
      'Heavy-duty nylon racks',
      'Anti-theft brackets and cages',
      'Remote programming',
    ],
    excluded: ['A new gate or garage door, unless listed on your quote', 'Major welding or track and concrete rebuilding', 'Long cable runs or a new electrical supply'],
    times: ['Gate motor installation: 1 day', 'Garage door motor: usually half a day', 'Repair or remote programming: usually 1-2 hours'],
    prepare: ['Make sure the gate or garage area is clear', 'Have all your remotes ready', 'Check that the gate slides or swings freely, or tell us if it does not'],
    home: 'Yes. We need access to both sides and must show you how it works.',
    faqs: [
      quoteQ,
      ['My gate is stuck. Can you come today?', 'Call 082 380 3973. We answer in 5 minutes and tell you when we can get there.'],
      ['Will my gate work during load shedding or power cuts?', 'Most gate motors run on a backup battery. How long it lasts depends on the battery and how often you use it.'],
      ['Can you add or replace remotes?', 'Usually yes. Send a photo of your remote and motor so we can check compatibility.'],
      ['Can you motorise my existing sliding gate?', 'Usually, if it is sturdy and moves freely. We check at the site visit.'],
    ],
    packages: ['gate-d5-evo', 'gate-d5-smart', 'garage-kit'],
  },
  {
    slug: 'building-civil-steel', name: 'Building/Civil/Steel',
    what: 'We do building, concrete, paving and structural steel work, from repairs to new additions.',
    included: [
      'Brick and block wall construction, boundary walls and structural extensions',
      'Plastering, screeding and damp-proofing',
      'Driveway and walkway paving',
      'Ceramic and porcelain floor and wall tiling',
      'PVC ceiling installations',
      'Interior and exterior painting',
      'Custom steel fabrication: washing lines, carports, shelters and security gates',
      'Yard clearing',
    ],
    excluded: ['Building plans, municipal approvals and fees', 'Engineer design and sign-off', 'Rubble removal, unless listed on your quote', 'Unexpected rock, water or hidden services found while digging'],
    times: ['Small repairs: usually 1-2 days', 'Slab or boundary wall: usually several days, plus curing time', 'Additions: programme given with your quote'],
    prepare: ['Have plans or sketches ready if you have them', 'Clear access for materials', 'Tell us where water, sewer and electrical lines run'],
    home: 'No, not all day. Arrange site access and be available to approve each stage.',
    faqs: [
      quoteQ,
      ['Do I need approved building plans?', 'Many additions and structures need municipal approval. Check with the municipality before work starts.'],
      ['Can you work from my sketch?', 'Yes for a first discussion. Structural work may need proper plans or an engineer.'],
      ['Who buys the materials?', 'We can quote supply and build, or labour only. Your quote shows which.'],
      ['Can you fix a cracked wall?', 'We inspect it first. Some cracks are cosmetic; structural ones may need an engineer.'],
    ],
    packages: [],
  },
  {
    slug: 'jojo-tank-water-systems', name: 'JoJo Tank & Water Systems', guarantee: 'leak',
    what: 'We install and repair water tanks, pumps and backup water systems.',
    included: [
      '2,500L and 5,000L JoJo water tank installations',
      '0.37kW and 0.75kW booster pumps',
      'Float valves and non-return valves',
      'HDPE piping and waterproof outdoor plugs',
      'Municipal backup systems',
      'Tank-only and pump-only options',
    ],
    excluded: ['Slab or stand, unless listed on your quote', 'Electrical supply for the pump, unless listed on your quote', 'Water to fill the tank', 'Drinking water testing and treatment'],
    times: ['Tank and pump installation: usually 1 day once the base is ready', 'New concrete base: allow extra days to cure', 'Pump or float valve repair: usually 1-3 hours'],
    prepare: ['Choose a level spot for the tank', 'Clear a path to carry the tank in', 'Make sure there is a power point or DB access for the pump'],
    home: 'Yes. We need to agree the tank position and may need to shut off your water.',
    faqs: [
      quoteQ,
      ['What size tank do I need?', 'It depends on how many people use water, your space and your budget. We recommend a size at the site visit.'],
      ['Will I still get water when the municipality is off?', 'Yes, while there is water in the tank. A pump also needs power to give pressure.'],
      ['Can I drink the water from the tank?', 'Do not assume so, especially rainwater. Have it tested and treated before drinking.'],
      ['Do I need a concrete base?', 'A tank needs a firm, level base that can carry its full weight. A full 2500L tank weighs about 2.5 tonnes.'],
    ],
    packages: ['jojo-2500', 'jojo-5000', 'pump-only'],
  },
  {
    slug: 'general-maintenance-repair', name: 'General Maintenance & Repair',
    what: 'We handle the small repairs and upkeep around your home or business.',
    included: [
      'Leaking taps, running toilets and blocked sinks',
      'Replacing plug points, light switches and light fittings',
      'Doors, locks, handles, hinges and cupboard repairs',
      'Patching plaster and touch-up painting',
      'Replacing broken or loose tiles',
      'Gate, fence and burglar bar repairs',
      'Yard clearing',
    ],
    excluded: ['Large renovations and new building work (quoted under the relevant service)', 'Replacement parts and fittings, unless listed on your quote', 'Appliance repairs'],
    times: ['One small repair: usually 1-2 hours', 'A list of small jobs: usually half a day to 1 day', 'Larger repairs: confirmed after the site visit'],
    prepare: ['Write a list of everything that needs fixing', 'Take photos of the damage', 'Clear the areas we will work in'],
    home: 'Yes. An adult should show us the problems and approve the work.',
    faqs: [
      ['Do you charge to come and quote?', 'No call-out fee for quotes in Barberton. Outside Barberton / Mbombela there is a custom travel rate, confirmed on WhatsApp before we come.'],
      ['Can you fix several small jobs in one visit?', 'Yes. Send us your list and photos so we can quote them together and bring what is needed.'],
      ['Is my job too small?', 'Send us a photo on WhatsApp and we will tell you.'],
      ['Do you do maintenance for businesses and rental properties?', 'Yes, we work on homes and commercial properties. Tell us who will give access and approve the quote.'],
      ['Do I need to buy the parts?', 'You choose. We can supply them, listed separately on your quote, or fit parts you bought.'],
    ],
    packages: [],
  },
];

// Company details from the Scope of Work (24 November 2026).
export const company = {
  name: 'Makhonjwa Services (Pty) Ltd', reg: '2020/197181/07', email: 'makhonjwaser@gmail.com',
  area: 'Barberton, Mpumalanga. Serving Barberton, Mbombela/Nelspruit and surrounding Lowveld communities.',
  bank: [['Bank', 'First National Bank (FNB) - Gold Business Account'], ['Account holder', 'Makhonjwa Services (Pty) Ltd'], ['Account number', '63177743333'], ['Branch code', '250438 (Nelspruit Plaza)']],
};
// Paste full profile links here; each one then appears in the footer and Contact page.
export const social = { TikTok: '', Facebook: '', Instagram: '' };
// Your website address once you have it, e.g. 'https://www.example.co.za' (used for link previews).
export const siteUrl = '';

// Add price: 'R ...' to a package when you have it.
const pack = (name, category, service, items, extra = {}) => ({ name, category, service, items, ...extra });
const ac = (btu) => pack(`${btu} BTU Aircon Supply & Install Package`, 'Air Conditioning', 'Aircon/HVAC', [`${btu} BTU split unit`, 'Standard back-to-back installation'], { addons: ['Extra copper piping (per metre)', 'Heavy-duty wall brackets', 'Surge protector plug'] });
const pumps = ['0.37kW booster pump', '0.75kW booster pump'];
const jojo = (size) => pack(`${size} JoJo Tank & Booster Pump Package`, 'JoJo Water Tanks & Pumps', 'JoJo Tank & Water Systems', [`${size} water tank`, '0.37kW or 0.75kW booster pump', 'Non-return and float valves', 'HDPE piping', 'Waterproof outdoor plug'], { choice: ['Pump size', pumps] });
const gate = (model) => pack(`Centurion ${model} Sliding Gate Motor Kit`, 'Gate & Garage Automation', 'Gate & Garage Automation', ['Motor with backup battery', '2 remotes', '4m nylon rack', 'Anti-theft cage', 'Installation']);
const geyser = (size) => pack(`${size} Geyser Replacement Package`, 'Geysers & Electrical', 'Plumbing', [`${size} geyser replacement`, 'Valves', 'Drip tray']);
const hardware = (name, service) => pack(name, 'Hardware & Consumables', service, ['Standalone product', 'Model confirmed on your quote']);
export const packages = {
  'ac-9000': ac('9,000'), 'ac-12000': ac('12,000'), 'ac-18000': ac('18,000'), 'ac-24000': ac('24,000'),
  'jojo-2500': jojo('2,500L'), 'jojo-5000': jojo('5,000L'),
  'tank-only': pack('JoJo Tank Only', 'JoJo Water Tanks & Pumps', 'JoJo Tank & Water Systems', ['Water tank without pump'], { choice: ['Tank size', ['2,500L', '5,000L']] }),
  'pump-only': pack('Booster Pump Only', 'JoJo Water Tanks & Pumps', 'JoJo Tank & Water Systems', ['Booster pump without tank'], { choice: ['Pump size', pumps] }),
  'gate-d5-evo': gate('D5 Evo'), 'gate-d5-smart': gate('D5 Smart'),
  'garage-kit': pack('Automated Garage Door Motor Kit', 'Gate & Garage Automation', 'Gate & Garage Automation', ['Garage door motor kit', 'Model confirmed on your quote']),
  'geyser-150': geyser('150L'), 'geyser-200': geyser('200L'),
  'db-surge': pack('DB Board Surge Protection Upgrade', 'Geysers & Electrical', 'Electrical', ['Surge protection upgrade at your DB board']),
  'remotes': hardware('Remotes', 'Gate & Garage Automation'), 'safety-beams': hardware('Safety Beams', 'Gate & Garage Automation'), 'filters': hardware('Filters', 'JoJo Tank & Water Systems'),
};
