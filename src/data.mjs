// Core business data for the Conlee Junk Removal concept site.
// Every price and figure here is sample content for a fictional company.

export const site = {
  name: 'Conlee Junk Removal',
  url: 'https://junk.bigblueweb.com',
  phone: '(615) 555-0186', tel: '+16155550186',
  bizPhone: '(615) 555-0174', bizTel: '+16155550174',
  email: 'hello@conleejunk.com', bizEmail: 'commercial@conleejunk.com', jobsEmail: 'careers@conleejunk.com',
  founded: 2009,
  hours: 'Mon–Sat, 7 am – 7 pm',
  phoneHours: 'Phones and texts answered Mon–Sat, 7 am – 8 pm',
  trucks: 18, dumpsters: 140, people: 92, counties: 8,
  rating: '4.9', reviewCount: '3,140',
  online: 20, // online booking discount, dollars
};

export const yards = [
  { id: 'nash', name: 'Nashville', role: 'Headquarters & sorting yard', addr: '2715 Cumberland Yard Rd', city: 'Nashville, TN 37210', phone: '(615) 555-0186', tel: '+16155550186', hours: 'Office Mon–Fri 7–6, Sat 8–2. Drop-offs by appointment.' },
  { id: 'frank', name: 'Franklin', role: 'South yard & roll-off depot', addr: '1200 Harpeth Industrial Ct', city: 'Franklin, TN 37064', phone: '(615) 555-0193', tel: '+16155550193', hours: 'Dispatch Mon–Sat 6:30–6' },
  { id: 'boro', name: 'Murfreesboro', role: 'Southeast yard', addr: '915 Stones River Commerce Dr', city: 'Murfreesboro, TN 37129', phone: '(615) 555-0128', tel: '+16155550128', hours: 'Dispatch Mon–Sat 6:30–6' },
];

// Truck = 15 cubic yards. Volume tiers in fractions of a truck.
export const TRUCK_YD = 15;
export const tiers = [
  { f: 1 / 16, label: 'Minimum', short: 'Min', price: 119, fits: 'One or two bulky items, or about 4 bags' },
  { f: 1 / 8, label: '⅛ truck', short: '⅛', price: 179, fits: 'A sofa and a chair, or 8–10 bags' },
  { f: 1 / 4, label: '¼ truck', short: '¼', price: 279, fits: 'A bedroom set or a small storage closet' },
  { f: 3 / 8, label: '⅜ truck', short: '⅜', price: 369, fits: 'A living room of furniture' },
  { f: 1 / 2, label: '½ truck', short: '½', price: 449, fits: 'A one-car garage, partly full' },
  { f: 5 / 8, label: '⅝ truck', short: '⅝', price: 529, fits: 'A small apartment move-out' },
  { f: 3 / 4, label: '¾ truck', short: '¾', price: 599, fits: 'A packed one-car garage or a basement' },
  { f: 7 / 8, label: '⅞ truck', short: '⅞', price: 669, fits: 'A three-bedroom move-out' },
  { f: 1, label: 'Full truck', short: 'Full', price: 739, fits: 'A packed two-car garage, about 6 pickup loads' },
];

// cat: furniture | appliances | electronics | outdoor | fitness | household | construction
// vol in cubic yards; fee is added in any load (disposal or labour that volume doesn't cover);
// single is the all-in price when this is the only item booked.
export const items = [
  { id: 'sofa', n: 'Sofa or couch', cat: 'furniture', vol: 2, single: 139, pop: 1 },
  { id: 'sectional', n: 'Sectional (3 pieces)', cat: 'furniture', vol: 4, single: 229 },
  { id: 'loveseat', n: 'Loveseat', cat: 'furniture', vol: 1.5, single: 119 },
  { id: 'recliner', n: 'Recliner or armchair', cat: 'furniture', vol: 1, single: 99, pop: 1 },
  { id: 'mattress', n: 'Mattress', cat: 'furniture', vol: 1, fee: 15, single: 109, pop: 1, note: 'Includes $15 mattress recycling fee' },
  { id: 'boxspring', n: 'Box spring', cat: 'furniture', vol: 0.8, fee: 15, single: 99, note: 'Includes $15 recycling fee' },
  { id: 'bedframe', n: 'Bed frame & headboard', cat: 'furniture', vol: 0.8, single: 99 },
  { id: 'dresser', n: 'Dresser or chest', cat: 'furniture', vol: 1, single: 109 },
  { id: 'desk', n: 'Desk', cat: 'furniture', vol: 1.2, single: 119 },
  { id: 'table', n: 'Dining table', cat: 'furniture', vol: 1, single: 109 },
  { id: 'chair', n: 'Dining or office chair', cat: 'furniture', vol: 0.3 },
  { id: 'bookcase', n: 'Bookcase or shelving', cat: 'furniture', vol: 0.8, single: 99 },
  { id: 'entertainment', n: 'Entertainment center', cat: 'furniture', vol: 1.5, single: 129 },
  { id: 'cabinet', n: 'Filing cabinet', cat: 'furniture', vol: 0.5, single: 99 },
  { id: 'fridge', n: 'Refrigerator', cat: 'appliances', vol: 1.6, fee: 35, single: 159, pop: 1, note: 'Includes $35 refrigerant recovery' },
  { id: 'freezer', n: 'Chest or upright freezer', cat: 'appliances', vol: 1.2, fee: 35, single: 149, note: 'Includes $35 refrigerant recovery' },
  { id: 'washer', n: 'Washer', cat: 'appliances', vol: 0.9, single: 109, pop: 1 },
  { id: 'dryer', n: 'Dryer', cat: 'appliances', vol: 0.9, single: 109 },
  { id: 'dishwasher', n: 'Dishwasher', cat: 'appliances', vol: 0.6, single: 99 },
  { id: 'range', n: 'Stove or range', cat: 'appliances', vol: 0.8, single: 109 },
  { id: 'microwave', n: 'Microwave', cat: 'appliances', vol: 0.2 },
  { id: 'ac', n: 'Window AC or dehumidifier', cat: 'appliances', vol: 0.3, fee: 35, single: 99, note: 'Includes $35 refrigerant recovery' },
  { id: 'waterheater', n: 'Water heater', cat: 'appliances', vol: 0.8, single: 119 },
  { id: 'tv', n: 'Flat-screen TV', cat: 'electronics', vol: 0.4, single: 89, pop: 1 },
  { id: 'crt', n: 'Tube (CRT) TV', cat: 'electronics', vol: 0.6, fee: 35, single: 119, note: 'Includes $35 e-waste fee' },
  { id: 'computer', n: 'Computer, monitor or printer', cat: 'electronics', vol: 0.2 },
  { id: 'copier', n: 'Office copier', cat: 'electronics', vol: 0.8, single: 139 },
  { id: 'hottub', n: 'Hot tub or spa', cat: 'outdoor', vol: 6, fee: 120, single: 449, pop: 1, note: 'Includes disconnect and cut-up' },
  { id: 'grill', n: 'Grill', cat: 'outdoor', vol: 0.6, single: 99 },
  { id: 'patio', n: 'Patio set', cat: 'outdoor', vol: 1.5, single: 129 },
  { id: 'trampoline', n: 'Trampoline', cat: 'outdoor', vol: 2, fee: 40, single: 179, note: 'Includes take-down' },
  { id: 'playset', n: 'Swing set or playset', cat: 'outdoor', vol: 3, fee: 80, single: 279, note: 'Includes take-down' },
  { id: 'mower', n: 'Lawn mower', cat: 'outdoor', vol: 0.5, single: 99, note: 'We drain fuel and oil' },
  { id: 'brush', n: 'Brush or branches (per cubic yard)', cat: 'outdoor', vol: 1 },
  { id: 'yardbag', n: 'Yard waste bag', cat: 'outdoor', vol: 0.15 },
  { id: 'treadmill', n: 'Treadmill', cat: 'fitness', vol: 1, single: 139, pop: 1 },
  { id: 'bike', n: 'Exercise bike or elliptical', cat: 'fitness', vol: 0.6, single: 109 },
  { id: 'weights', n: 'Weight bench or home gym', cat: 'fitness', vol: 1, single: 129 },
  { id: 'piano', n: 'Upright piano', cat: 'fitness', vol: 2, fee: 100, single: 299, note: 'Includes heavy-item crew' },
  { id: 'bags', n: 'Bag of household junk', cat: 'household', vol: 0.15, pop: 1 },
  { id: 'boxes', n: 'Moving box', cat: 'household', vol: 0.1 },
  { id: 'rug', n: 'Carpet or rug (per room)', cat: 'household', vol: 0.8 },
  { id: 'tire', n: 'Tire', cat: 'household', vol: 0.25, fee: 15, note: '$15 recycling fee each' },
  { id: 'drywall', n: 'Drywall or lumber (per cubic yard)', cat: 'construction', vol: 1 },
  { id: 'cabinets', n: 'Kitchen cabinets (per run)', cat: 'construction', vol: 1.5 },
  { id: 'shingles', n: 'Roofing shingles (per square)', cat: 'construction', vol: 0.4, fee: 15, note: 'Heavy: $15 weight fee' },
  { id: 'concrete', n: 'Concrete, brick or tile (wheelbarrow)', cat: 'construction', vol: 0.2, fee: 20, note: 'Heavy: $20 weight fee' },
];

export const cats = [
  { id: 'furniture', n: 'Furniture', icon: 'sofa' },
  { id: 'appliances', n: 'Appliances', icon: 'refrigerator' },
  { id: 'electronics', n: 'Electronics', icon: 'tv' },
  { id: 'outdoor', n: 'Yard & outdoor', icon: 'trees' },
  { id: 'fitness', n: 'Fitness & heavy', icon: 'dumbbell' },
  { id: 'household', n: 'Bags, boxes & more', icon: 'package' },
  { id: 'construction', n: 'Remodel debris', icon: 'hammer' },
];

export const dumpsters = [
  { yd: 10, len: 12, wid: 8, h: 3.5, tons: 1, price: 389, loads: '3–4', best: 'Garage or basement cleanouts, small bathroom remodels, concrete and dirt', fits: 'About 4 pickup-truck loads' },
  { yd: 15, len: 16, wid: 8, h: 4, tons: 1.5, price: 449, loads: '5–6', best: 'Kitchen remodels, flooring tear-outs, whole-room cleanouts', fits: 'About 6 pickup-truck loads' },
  { yd: 20, len: 22, wid: 8, h: 4, tons: 2, price: 519, loads: '7–8', best: 'Roofs up to 25 squares, whole-house cleanouts, deck tear-downs', fits: 'About 8 pickup-truck loads', pop: 1 },
  { yd: 30, len: 22, wid: 8, h: 6, tons: 3, price: 629, loads: '10–12', best: 'New construction, major renovations, estate cleanouts', fits: 'About 12 pickup-truck loads' },
];
export const dumpsterTerms = { days: 7, extraDay: 15, overTon: 85, short: { days: 3, off: 30 }, long: { days: 14, add: 90 }, heavy: { price: 469, tons: 8 } };

export const debrisTypes = [
  { id: 'household', n: 'Household junk & furniture', note: 'All sizes' },
  { id: 'remodel', n: 'Construction & remodel debris', note: 'All sizes' },
  { id: 'roofing', n: 'Roofing shingles', note: '10, 15 or 20 yard (heavy)' , max: 20 },
  { id: 'yard', n: 'Yard waste & brush', note: 'All sizes' },
  { id: 'heavy', n: 'Concrete, brick or dirt', note: '10 yard only, flat rate', max: 10 },
];

// Service zones by ZIP. n = Nashville core, s = south (Franklin yard), e = southeast (Murfreesboro yard), x = extended (Nashville yard, next-day)
const Z = (zone, county, list) => list.split(' ').map(z => [z, zone, county]);
export const zipRows = [
  ...Z('n', 'Davidson', '37201 37203 37204 37205 37206 37207 37208 37209 37210 37211 37212 37213 37214 37215 37216 37217 37218 37219 37220 37221 37228 37013 37072 37076 37080 37115 37138 37189'),
  ...Z('s', 'Williamson', '37027 37064 37067 37069 37135 37179 37062 37046 37014'),
  ...Z('s', 'Maury', '37174 38401'),
  ...Z('e', 'Rutherford', '37127 37128 37129 37130 37132 37167 37086 37037 37153 37085 37060'),
  ...Z('x', 'Wilson', '37122 37087 37090 37184'),
  ...Z('x', 'Sumner', '37075 37066 37148 37188 37048'),
  ...Z('x', 'Robertson', '37172 37073 37032 37049'),
  ...Z('x', 'Cheatham', '37015 37143 37082'),
];
export const zones = {
  n: { name: 'Nashville core', yard: 'nash', sameDay: true, note: 'Same-day pickup when you book by noon.' },
  s: { name: 'South: Williamson & Maury', yard: 'frank', sameDay: true, note: 'Same-day pickup when you book by noon.' },
  e: { name: 'Southeast: Rutherford', yard: 'boro', sameDay: true, note: 'Same-day pickup when you book by noon.' },
  x: { name: 'Extended area', yard: 'nash', sameDay: false, note: 'Next-day pickup, and same-day when a crew is nearby.' },
};

export const windows = ['8–10 am', '10 am–12 pm', '12–2 pm', '2–4 pm', '4–6 pm'];
