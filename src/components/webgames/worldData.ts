export interface CountryInfo {
  code: string;
  name: string;
  continent: 'North America' | 'South America' | 'Europe' | 'Africa' | 'Asia' | 'Oceania';
  lat: number;
  lng: number;
  popM: number;
  areaK: number;
  landlocked: boolean;
  island: boolean;
  hemisphere: 'Northern' | 'Southern';
  officialLang: string;
  climate: 'Cold' | 'Temperate' | 'Arid' | 'Tropical';
  neighbors: string[];
  flag: { type: 'h3' | 'v3' | 'h2' | 'cross' | 'circle' | 'canton'; colors: [string, string, string] };
  exports: Array<{ label: string; pct: number; color: string }>;
  dishes: Array<{ name: string; clue: string }>;
  streetClue: string;
}

export const WORLD_COUNTRIES: CountryInfo[] = [
  {
    code: 'US',
    name: 'United States',
    continent: 'North America',
    lat: 39.8,
    lng: -98.6,
    popM: 341,
    areaK: 9834,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'English',
    climate: 'Temperate',
    neighbors: ['Canada', 'Mexico'],
    flag: { type: 'canton', colors: ['#b91c1c', '#ffffff', '#1d4ed8'] },
    exports: [
      { label: 'Refined Petroleum', pct: 24, color: '#ef4444' },
      { label: 'Integrated Circuits', pct: 18, color: '#3b82f6' },
      { label: 'Aircraft & Parts', pct: 16, color: '#06b6d4' },
      { label: 'Cars & Engines', pct: 14, color: '#10b981' },
      { label: 'Soybeans & Corn', pct: 14, color: '#f59e0b' },
      { label: 'Medical Tech', pct: 14, color: '#8b5cf6' }
    ],
    dishes: [
      { name: 'Slow-Smoked Texas Brisket', clue: 'Oak-smoked beef crusted in coarse black pepper' },
      { name: 'New England Clam Chowder', clue: 'Creamy potato & shellfish soup served with oyster crackers' }
    ],
    streetClue: 'Double yellow center lines, white speed limit signs in MPH, right-hand traffic, wide suburban avenues.'
  },
  {
    code: 'CA',
    name: 'Canada',
    continent: 'North America',
    lat: 56.1,
    lng: -106.3,
    popM: 41,
    areaK: 9985,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'English / French',
    climate: 'Cold',
    neighbors: ['United States'],
    flag: { type: 'v3', colors: ['#dc2626', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Crude Petroleum', pct: 32, color: '#334155' },
      { label: 'Cars & Trucks', pct: 19, color: '#3b82f6' },
      { label: 'Gold & Potash', pct: 17, color: '#eab308' },
      { label: 'Sawn Timber', pct: 16, color: '#22c55e' },
      { label: 'Wheat & Canola', pct: 16, color: '#f59e0b' }
    ],
    dishes: [
      { name: 'Poutine', clue: 'Crispy fries topped with squeaky cheese curds and rich brown gravy' },
      { name: 'Nanaimo Bar', clue: 'Three-layer no-bake dessert bar with wafer crumb base and custard center' }
    ],
    streetClue: 'Bilingual English/French road signs in eastern regions, speed limits in KM/H on white rectangular signs.'
  },
  {
    code: 'MX',
    name: 'Mexico',
    continent: 'North America',
    lat: 23.6,
    lng: -102.5,
    popM: 129,
    areaK: 1964,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Spanish',
    climate: 'Arid',
    neighbors: ['United States', 'Guatemala'],
    flag: { type: 'v3', colors: ['#15803d', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Vehicles & Parts', pct: 31, color: '#3b82f6' },
      { label: 'Computers & Screens', pct: 24, color: '#06b6d4' },
      { label: 'Crude Oil', pct: 16, color: '#334155' },
      { label: 'Medical Instruments', pct: 15, color: '#a855f7' },
      { label: 'Avocados & Berries', pct: 14, color: '#22c55e' }
    ],
    dishes: [
      { name: 'Tacos al Pastor', clue: 'Spit-grilled pork marinated in achiote & chiles, topped with pineapple' },
      { name: 'Mole Poblano', clue: 'Velvety roasted chile, spice, and dark chocolate sauce over poultry' }
    ],
    streetClue: 'Spanish signage, octagonal "ALTO" stop signs, concrete utility poles, arid highlands & agave.'
  },
  {
    code: 'GT',
    name: 'Guatemala',
    continent: 'North America',
    lat: 15.7,
    lng: -90.2,
    popM: 18,
    areaK: 109,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Spanish',
    climate: 'Tropical',
    neighbors: ['Mexico', 'Honduras', 'El Salvador'],
    flag: { type: 'v3', colors: ['#38bdf8', '#ffffff', '#38bdf8'] },
    exports: [
      { label: 'Bananas', pct: 27, color: '#facc15' },
      { label: 'Coffee', pct: 24, color: '#78350f' },
      { label: 'Knit Apparel', pct: 21, color: '#ec4899' },
      { label: 'Raw Sugar', pct: 15, color: '#f59e0b' },
      { label: 'Palm Oil & Cardamom', pct: 13, color: '#22c55e' }
    ],
    dishes: [
      { name: 'Pepián', clue: 'Thick spiced stew thickened with roasted pumpkin and sesame seeds' },
      { name: 'Kak’ik', clue: 'Traditional Mayan spiced turkey soup tinted with annatto' }
    ],
    streetClue: 'Volcanic mountain backdrops, colorful painted chicken buses, Spanish signs.'
  },
  {
    code: 'BR',
    name: 'Brazil',
    continent: 'South America',
    lat: -14.2,
    lng: -51.9,
    popM: 217,
    areaK: 8516,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Portuguese',
    climate: 'Tropical',
    neighbors: ['Colombia', 'Peru', 'Bolivia', 'Paraguay', 'Argentina', 'Uruguay', 'Venezuela'],
    flag: { type: 'circle', colors: ['#16a34a', '#facc15', '#1d4ed8'] },
    exports: [
      { label: 'Soybeans', pct: 26, color: '#eab308' },
      { label: 'Crude Oil', pct: 21, color: '#334155' },
      { label: 'Iron Ore', pct: 19, color: '#ef4444' },
      { label: 'Raw Sugar & Coffee', pct: 18, color: '#84cc16' },
      { label: 'Beef & Poultry', pct: 16, color: '#f97316' }
    ],
    dishes: [
      { name: 'Feijoada', clue: 'Hearty black bean stew simmered with pork cuts, served with orange & farofa' },
      { name: 'Pão de Queijo', clue: 'Chewy baked cassava-flour cheese puffs eaten warm for breakfast' }
    ],
    streetClue: 'Reddish-orange soil, Portuguese signs ("PARE"), white backs of black traffic signs.'
  },
  {
    code: 'AR',
    name: 'Argentina',
    continent: 'South America',
    lat: -38.4,
    lng: -63.6,
    popM: 46,
    areaK: 2780,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish',
    climate: 'Temperate',
    neighbors: ['Chile', 'Bolivia', 'Paraguay', 'Brazil', 'Uruguay'],
    flag: { type: 'h3', colors: ['#38bdf8', '#ffffff', '#38bdf8'] },
    exports: [
      { label: 'Soybean Meal & Oil', pct: 32, color: '#eab308' },
      { label: 'Corn & Wheat', pct: 24, color: '#84cc16' },
      { label: 'Delivery Trucks', pct: 16, color: '#3b82f6' },
      { label: 'Frozen Beef', pct: 15, color: '#ef4444' },
      { label: 'Gold & Lithium', pct: 13, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Asado with Chimichurri', clue: 'Wood-fired beef ribs paired with bright parsley, garlic & vinegar sauce' },
      { name: 'Empanadas Salteñas', clue: 'Flaky hand-crimped pastries stuffed with diced beef, potato, and egg' }
    ],
    streetClue: 'Black asphalt roads with yellow-dashed center lines, wide pampas plains, white license plates with blue top band.'
  },
  {
    code: 'CL',
    name: 'Chile',
    continent: 'South America',
    lat: -35.7,
    lng: -71.5,
    popM: 20,
    areaK: 756,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish',
    climate: 'Temperate',
    neighbors: ['Peru', 'Bolivia', 'Argentina'],
    flag: { type: 'canton', colors: ['#dc2626', '#ffffff', '#1d4ed8'] },
    exports: [
      { label: 'Copper Ore & Refined Copper', pct: 52, color: '#ea580c' },
      { label: 'Lithium Carbonates', pct: 15, color: '#06b6d4' },
      { label: 'Fish Fillets (Salmon)', pct: 13, color: '#fb7185' },
      { label: 'Stone Fruit & Cherries', pct: 11, color: '#22c55e' },
      { label: 'Chemical Woodpulp', pct: 9, color: '#84cc16' }
    ],
    dishes: [
      { name: 'Pastel de Choclo', clue: 'Sweet crushed corn casserole layered over seasoned beef, olives & chicken' },
      { name: 'Cazuela', clue: 'Clear golden broth with chunks of pumpkin, corn on the cob, potato & meat' }
    ],
    streetClue: 'White cars & white center dashed lines, dramatic Andes snowcaps always visible to the east.'
  },
  {
    code: 'CO',
    name: 'Colombia',
    continent: 'South America',
    lat: 4.5,
    lng: -74.3,
    popM: 52,
    areaK: 1142,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Spanish',
    climate: 'Tropical',
    neighbors: ['Venezuela', 'Brazil', 'Peru', 'Ecuador', 'Panama'],
    flag: { type: 'h3', colors: ['#facc15', '#1d4ed8', '#dc2626'] },
    exports: [
      { label: 'Crude Petroleum', pct: 34, color: '#334155' },
      { label: 'Coal Briquettes', pct: 21, color: '#475569' },
      { label: 'Coffee', pct: 17, color: '#78350f' },
      { label: 'Gold', pct: 15, color: '#eab308' },
      { label: 'Cut Flowers', pct: 13, color: '#ec4899' }
    ],
    dishes: [
      { name: 'Bandeja Paisa', clue: 'Hearty platter with red beans, chicharrón, fried egg, plantain & arepa' },
      { name: 'Ajiaco', clue: 'Andean chicken and three-potato soup finished with guascas herb & capers' }
    ],
    streetClue: 'Bright yellow license plates, distinctive cross-braced traffic sign backs, lush Andean slopes.'
  },
  {
    code: 'PE',
    name: 'Peru',
    continent: 'South America',
    lat: -9.2,
    lng: -75.0,
    popM: 34,
    areaK: 1285,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish',
    climate: 'Arid',
    neighbors: ['Ecuador', 'Colombia', 'Brazil', 'Bolivia', 'Chile'],
    flag: { type: 'v3', colors: ['#dc2626', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Copper Ore', pct: 34, color: '#ea580c' },
      { label: 'Gold & Zinc', pct: 24, color: '#eab308' },
      { label: 'Refined Petroleum', pct: 15, color: '#334155' },
      { label: 'Blueberries & Grapes', pct: 14, color: '#6366f1' },
      { label: 'Fishmeal', pct: 13, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Ceviche Clásico', clue: 'Fresh sea bass cured in tiger’s milk lime juice with red onion, ají limo & corn' },
      { name: 'Lomo Saltado', clue: 'Wok-seared beef strips tossed with tomatoes, soy sauce & crispy french fries' }
    ],
    streetClue: 'Black-and-white striped concrete sign posts, tuk-tuk mototaxis in towns, coastal dunes & Andes.'
  },
  {
    code: 'BO',
    name: 'Bolivia',
    continent: 'South America',
    lat: -16.3,
    lng: -63.6,
    popM: 12,
    areaK: 1099,
    landlocked: true,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish',
    climate: 'Temperate',
    neighbors: ['Peru', 'Brazil', 'Paraguay', 'Argentina', 'Chile'],
    flag: { type: 'h3', colors: ['#dc2626', '#facc15', '#16a34a'] },
    exports: [
      { label: 'Petroleum Gas', pct: 35, color: '#38bdf8' },
      { label: 'Gold & Zinc Ore', pct: 34, color: '#eab308' },
      { label: 'Soybean Cake', pct: 18, color: '#84cc16' },
      { label: 'Tin & Silver', pct: 13, color: '#94a3b8' }
    ],
    dishes: [
      { name: 'Salteñas', clue: 'Juicy baked sweet-dough pastries filled with spiced beef stew & broth' },
      { name: 'Pique Macho', clue: 'Mountain of sliced beef, sausage, fries, peppers & boiled egg' }
    ],
    streetClue: 'High-altitude brick cities perched in red hills, narrow cobbled lanes, Spanish signs.'
  },
  {
    code: 'PY',
    name: 'Paraguay',
    continent: 'South America',
    lat: -23.4,
    lng: -58.4,
    popM: 7,
    areaK: 407,
    landlocked: true,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish / Guaraní',
    climate: 'Tropical',
    neighbors: ['Bolivia', 'Brazil', 'Argentina'],
    flag: { type: 'h3', colors: ['#dc2626', '#ffffff', '#1d4ed8'] },
    exports: [
      { label: 'Soybeans', pct: 39, color: '#eab308' },
      { label: 'Frozen Beef', pct: 24, color: '#ef4444' },
      { label: 'Hydroelectricity', pct: 22, color: '#38bdf8' },
      { label: 'Corn & Rice', pct: 15, color: '#22c55e' }
    ],
    dishes: [
      { name: 'Sopa Paraguaya', clue: 'Savory golden cornbread pudding baked with fresh cheese and onions' },
      { name: 'Chipa', clue: 'Chewy baked ring bread made from cassava starch and aniseed' }
    ],
    streetClue: 'Subtropical red-earth streets, Spanish & Guaraní names, gentle rolling Chaco plains.'
  },
  {
    code: 'UY',
    name: 'Uruguay',
    continent: 'South America',
    lat: -32.5,
    lng: -55.8,
    popM: 3.4,
    areaK: 176,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Spanish',
    climate: 'Temperate',
    neighbors: ['Brazil', 'Argentina'],
    flag: { type: 'h3', colors: ['#ffffff', '#1d4ed8', '#ffffff'] },
    exports: [
      { label: 'Frozen Beef', pct: 32, color: '#ef4444' },
      { label: 'Sulfate Woodpulp', pct: 26, color: '#84cc16' },
      { label: 'Soybeans & Rice', pct: 24, color: '#eab308' },
      { label: 'Dairy Products', pct: 18, color: '#38bdf8' }
    ],
    dishes: [
      { name: 'Chivito', clue: 'Loaded steak sandwich stacked with ham, melted mozzarella, egg & olives' },
      { name: 'Torta Frita', clue: 'Crisp fried dough discs dusted with sugar, eaten on rainy afternoons' }
    ],
    streetClue: 'Calm coastal boulevards, grey utility poles with triple brackets, Spanish signage.'
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    continent: 'Europe',
    lat: 55.4,
    lng: -3.4,
    popM: 68,
    areaK: 244,
    landlocked: false,
    island: true,
    hemisphere: 'Northern',
    officialLang: 'English',
    climate: 'Temperate',
    neighbors: ['Ireland'],
    flag: { type: 'cross', colors: ['#1e3a8a', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Gas Turbines & Aircraft', pct: 26, color: '#3b82f6' },
      { label: 'Cars & Machinery', pct: 23, color: '#06b6d4' },
      { label: 'Packaged Medicaments', pct: 20, color: '#8b5cf6' },
      { label: 'Crude Oil & Gold', pct: 18, color: '#eab308' },
      { label: 'Scotch Whisky', pct: 13, color: '#f59e0b' }
    ],
    dishes: [
      { name: 'Fish & Chips', clue: 'Beer-battered Atlantic cod fried crisp with thick-cut chips & mushy peas' },
      { name: 'Sunday Roast', clue: 'Sliced roast beef with Yorkshire pudding, crispy potatoes & gravy' }
    ],
    streetClue: 'Left-hand driving, yellow rear license plates, zig-zag pedestrian crosswalk lines, brick terraces.'
  },
  {
    code: 'IE',
    name: 'Ireland',
    continent: 'Europe',
    lat: 53.1,
    lng: -8.2,
    popM: 5.3,
    areaK: 70,
    landlocked: false,
    island: true,
    hemisphere: 'Northern',
    officialLang: 'English / Irish',
    climate: 'Temperate',
    neighbors: ['United Kingdom'],
    flag: { type: 'v3', colors: ['#16a34a', '#ffffff', '#f97316'] },
    exports: [
      { label: 'Vaccines & Biologics', pct: 46, color: '#8b5cf6' },
      { label: 'Integrated Circuits', pct: 22, color: '#3b82f6' },
      { label: 'Medical Instruments', pct: 18, color: '#06b6d4' },
      { label: 'Butter & Dairy', pct: 14, color: '#facc15' }
    ],
    dishes: [
      { name: 'Irish Stew', clue: 'Slow-braised lamb neck with waxy potatoes, carrots & pearl barley' },
      { name: 'Colcannon', clue: 'Creamy mashed potatoes whipped with buttery curly kale and scallions' }
    ],
    streetClue: 'Left-hand driving, yellow dashed road shoulders, bilingual English + Gaelic green direction signs.'
  },
  {
    code: 'FR',
    name: 'France',
    continent: 'Europe',
    lat: 46.2,
    lng: 2.2,
    popM: 68,
    areaK: 551,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'French',
    climate: 'Temperate',
    neighbors: ['Spain', 'Belgium', 'Luxembourg', 'Germany', 'Switzerland', 'Italy'],
    flag: { type: 'v3', colors: ['#1d4ed8', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Airplanes & Helicopters', pct: 28, color: '#3b82f6' },
      { label: 'Packaged Medicaments', pct: 22, color: '#8b5cf6' },
      { label: 'Cosmetics & Perfumes', pct: 18, color: '#ec4899' },
      { label: 'Wine & Spirits', pct: 16, color: '#b91c1c' },
      { label: 'Cars & Auto Parts', pct: 16, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Boeuf Bourguignon', clue: 'Red-wine braised beef stew with pearl onions, mushrooms & lardons' },
      { name: 'Crème Brûlée', clue: 'Silky vanilla bean custard topped with torched crackling caramel sugar' }
    ],
    streetClue: 'Blue-edged directional signs, white poles with small blue rectangular stickers, stone shutters.'
  },
  {
    code: 'ES',
    name: 'Spain',
    continent: 'Europe',
    lat: 40.5,
    lng: -3.7,
    popM: 48,
    areaK: 506,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Spanish',
    climate: 'Arid',
    neighbors: ['Portugal', 'France'],
    flag: { type: 'h3', colors: ['#dc2626', '#facc15', '#dc2626'] },
    exports: [
      { label: 'Cars & Vans', pct: 28, color: '#3b82f6' },
      { label: 'Refined Petroleum', pct: 20, color: '#334155' },
      { label: 'Medicines', pct: 18, color: '#8b5cf6' },
      { label: 'Olive Oil & Citrus', pct: 18, color: '#22c55e' },
      { label: 'Pork & Jamón', pct: 16, color: '#f97316' }
    ],
    dishes: [
      { name: 'Paella Valenciana', clue: 'Saffron-tinted short-grain rice cooked in a wide pan with crispy socarrat' },
      { name: 'Tortilla Española', clue: 'Thick golden omelet layered with tender slow-confit potatoes and onion' }
    ],
    streetClue: 'Warm ochre hills, white crosswalk stripes with 8 bars, Spanish signage, red-tiled roofs.'
  },
  {
    code: 'PT',
    name: 'Portugal',
    continent: 'Europe',
    lat: 39.4,
    lng: -8.2,
    popM: 10.4,
    areaK: 92,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Portuguese',
    climate: 'Temperate',
    neighbors: ['Spain'],
    flag: { type: 'v3', colors: ['#15803d', '#dc2626', '#facc15'] },
    exports: [
      { label: 'Cars & Footwear', pct: 27, color: '#3b82f6' },
      { label: 'Refined Petroleum', pct: 21, color: '#334155' },
      { label: 'Paper & Cork Stoppers', pct: 20, color: '#d97706' },
      { label: 'Textiles & Wine', pct: 17, color: '#b91c1c' },
      { label: 'Insulated Wire', pct: 15, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Pastel de Nata', clue: 'Blistered puff-pastry egg custard tart dusted with cinnamon' },
      { name: 'Bacalhau à Brás', clue: 'Shredded salt cod tossed with matchstick potatoes, egg & black olives' }
    ],
    streetClue: 'Whitewashed walls with blue azulejo tiles, Portuguese cobblestone sidewalks, yellow bar on license plate.'
  },
  {
    code: 'DE',
    name: 'Germany',
    continent: 'Europe',
    lat: 51.2,
    lng: 10.5,
    popM: 84,
    areaK: 357,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'German',
    climate: 'Temperate',
    neighbors: ['Denmark', 'Poland', 'Czechia', 'Austria', 'Switzerland', 'France', 'Luxembourg', 'Belgium', 'Netherlands'],
    flag: { type: 'h3', colors: ['#111827', '#dc2626', '#facc15'] },
    exports: [
      { label: 'Automobiles', pct: 29, color: '#3b82f6' },
      { label: 'Industrial Machinery', pct: 24, color: '#06b6d4' },
      { label: 'Pharmaceuticals', pct: 19, color: '#8b5cf6' },
      { label: 'Electrical Control Boards', pct: 15, color: '#10b981' },
      { label: 'Precision Optics', pct: 13, color: '#f59e0b' }
    ],
    dishes: [
      { name: 'Currywurst', clue: 'Sliced pork sausage glazed in warm spiced tomato ketchup & curry powder' },
      { name: 'Sauerbraten', clue: 'Vinegar-marinated pot roast served with potato dumplings & red cabbage' }
    ],
    streetClue: 'Yellow diamond priority-road signs, bright yellow town boundary signs, tidy bike paths.'
  },
  {
    code: 'CH',
    name: 'Switzerland',
    continent: 'Europe',
    lat: 46.8,
    lng: 8.2,
    popM: 8.9,
    areaK: 41,
    landlocked: true,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'German / French / Italian',
    climate: 'Cold',
    neighbors: ['Germany', 'Austria', 'Italy', 'France'],
    flag: { type: 'cross', colors: ['#dc2626', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Packaged Medicaments & Vaccines', pct: 37, color: '#8b5cf6' },
      { label: 'Gold Refining', pct: 29, color: '#eab308' },
      { label: 'Luxury Mechanical Watches', pct: 19, color: '#f59e0b' },
      { label: 'Precision Lab Gear', pct: 15, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Cheese Fondue', clue: 'Bubbling pot of melted Gruyère, Emmental & white wine served with bread cubes' },
      { name: 'Rösti', clue: 'Crisp golden skillet pancake of coarsely grated pan-fried potatoes' }
    ],
    streetClue: 'Pristine mountain valleys, red-and-white Alpine mile markers, crisp wooden chalets.'
  },
  {
    code: 'IT',
    name: 'Italy',
    continent: 'Europe',
    lat: 41.9,
    lng: 12.6,
    popM: 59,
    areaK: 301,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Italian',
    climate: 'Temperate',
    neighbors: ['France', 'Switzerland', 'Austria', 'Slovenia'],
    flag: { type: 'v3', colors: ['#16a34a', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Industrial Valves & Machinery', pct: 27, color: '#06b6d4' },
      { label: 'Pharmaceuticals', pct: 20, color: '#8b5cf6' },
      { label: 'Luxury Cars & Leather', pct: 20, color: '#ef4444' },
      { label: 'Olive Oil, Pasta & Wine', pct: 18, color: '#22c55e' },
      { label: 'Refined Fuels', pct: 15, color: '#334155' }
    ],
    dishes: [
      { name: 'Pasta alla Carbonara', clue: 'Spaghetti coated in silky Pecorino, cured guanciale, black pepper & egg yolk' },
      { name: 'Tiramisu', clue: 'Espresso-soaked ladyfingers layered with whipped mascarpone and cocoa' }
    ],
    streetClue: 'Blue license plate strips on BOTH left and right sides, Cypress trees, black-on-white street names.'
  },
  {
    code: 'NL',
    name: 'Netherlands',
    continent: 'Europe',
    lat: 52.1,
    lng: 5.3,
    popM: 18,
    areaK: 42,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Dutch',
    climate: 'Temperate',
    neighbors: ['Belgium', 'Germany'],
    flag: { type: 'h3', colors: ['#dc2626', '#ffffff', '#1d4ed8'] },
    exports: [
      { label: 'EUV Lithography Machines', pct: 28, color: '#3b82f6' },
      { label: 'Refined Petroleum', pct: 24, color: '#334155' },
      { label: 'Fresh Flowers & Bulbs', pct: 18, color: '#ec4899' },
      { label: 'Cheese & Dairy', pct: 15, color: '#facc15' },
      { label: 'Pharmaceuticals', pct: 15, color: '#8b5cf6' }
    ],
    dishes: [
      { name: 'Stroopwafel', clue: 'Thin pressed caramel waffle cookies meant to soften atop a hot mug' },
      { name: 'Bitterballen', clue: 'Crispy breaded ragout meatballs served piping hot with coarse mustard' }
    ],
    streetClue: 'Bright yellow license plates, brick bike paths beside flat canals, tall narrow gable windows.'
  },
  {
    code: 'BE',
    name: 'Belgium',
    continent: 'Europe',
    lat: 50.5,
    lng: 4.5,
    popM: 11.7,
    areaK: 31,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Dutch / French',
    climate: 'Temperate',
    neighbors: ['France', 'Netherlands', 'Germany', 'Luxembourg'],
    flag: { type: 'v3', colors: ['#111827', '#facc15', '#dc2626'] },
    exports: [
      { label: 'Vaccines & Biologics', pct: 32, color: '#8b5cf6' },
      { label: 'Cars & Auto Parts', pct: 22, color: '#3b82f6' },
      { label: 'Diamonds', pct: 17, color: '#38bdf8' },
      { label: 'Chocolate & Beer', pct: 15, color: '#78350f' },
      { label: 'Refined Petroleum', pct: 14, color: '#334155' }
    ],
    dishes: [
      { name: 'Moules-Frites', clue: 'Steamed white-wine & shallot black mussels paired with twice-fried fries' },
      { name: 'Liège Waffle', clue: 'Brioche batter studded with caramelized pearl sugar pockets' }
    ],
    streetClue: 'Red-letter white license plates, concrete highway lamps, bilingual French & Dutch signs.'
  },
  {
    code: 'PL',
    name: 'Poland',
    continent: 'Europe',
    lat: 51.9,
    lng: 19.1,
    popM: 37,
    areaK: 313,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Polish',
    climate: 'Temperate',
    neighbors: ['Germany', 'Czechia', 'Slovakia', 'Ukraine', 'Lithuania'],
    flag: { type: 'h2', colors: ['#ffffff', '#dc2626', '#dc2626'] },
    exports: [
      { label: 'Auto Parts & Batteries', pct: 26, color: '#3b82f6' },
      { label: 'Furniture & Woodwork', pct: 21, color: '#d97706' },
      { label: 'Electronics & Appliances', pct: 20, color: '#06b6d4' },
      { label: 'Poultry & Apples', pct: 17, color: '#22c55e' },
      { label: 'Machinery', pct: 16, color: '#64748b' }
    ],
    dishes: [
      { name: 'Pierogi Ruskie', clue: 'Half-moon dumplings stuffed with farmer’s cheese, potato & sweet fried onion' },
      { name: 'Żurek', clue: 'Tangy fermented rye soup simmered with white sausage & hard-boiled egg' }
    ],
    streetClue: 'Concrete utility poles with circular holes, white-and-red striped street curbs, Polish diacritics (ł, ź, ą).'
  },
  {
    code: 'SE',
    name: 'Sweden',
    continent: 'Europe',
    lat: 60.1,
    lng: 18.6,
    popM: 10.5,
    areaK: 450,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Swedish',
    climate: 'Cold',
    neighbors: ['Norway', 'Finland'],
    flag: { type: 'cross', colors: ['#1d4ed8', '#facc15', '#1d4ed8'] },
    exports: [
      { label: 'Cars & Heavy Trucks', pct: 26, color: '#3b82f6' },
      { label: 'Paper & Timber', pct: 22, color: '#d97706' },
      { label: 'Telecom & Turbines', pct: 20, color: '#06b6d4' },
      { label: 'Pharmaceuticals', pct: 17, color: '#8b5cf6' },
      { label: 'Iron Ore & Steel', pct: 15, color: '#64748b' }
    ],
    dishes: [
      { name: 'Köttbullar (Swedish Meatballs)', clue: 'Spiced meatballs in creamy gravy with lingonberry jam & mashed potato' },
      { name: 'Kanelbulle', clue: 'Braided cardamom cinnamon bun topped with pearl sugar' }
    ],
    streetClue: 'Dashed white edge road lines, yellow-background warning signs with red border, Falun-red wooden cabins.'
  },
  {
    code: 'NO',
    name: 'Norway',
    continent: 'Europe',
    lat: 60.5,
    lng: 8.5,
    popM: 5.5,
    areaK: 385,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Norwegian',
    climate: 'Cold',
    neighbors: ['Sweden', 'Finland'],
    flag: { type: 'cross', colors: ['#dc2626', '#ffffff', '#1e3a8a'] },
    exports: [
      { label: 'Crude Oil & Natural Gas', pct: 62, color: '#334155' },
      { label: 'Atlantic Salmon', pct: 16, color: '#fb7185' },
      { label: 'Unwrought Aluminum', pct: 12, color: '#94a3b8' },
      { label: 'Maritime Equipment', pct: 10, color: '#38bdf8' }
    ],
    dishes: [
      { name: 'Fårikål', clue: 'Comforting autumn stew of tender mutton layered with cabbage & black peppercorns' },
      { name: 'Brunost Waffles', clue: 'Heart-shaped waffles served with caramelized whey brown cheese' }
    ],
    streetClue: 'Yellow dashed center lines, steep emerald fjord cliffs, long rock tunnels.'
  },
  {
    code: 'GR',
    name: 'Greece',
    continent: 'Europe',
    lat: 39.1,
    lng: 21.8,
    popM: 10.4,
    areaK: 132,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Greek',
    climate: 'Arid',
    neighbors: ['Turkey', 'Bulgaria'],
    flag: { type: 'cross', colors: ['#1d4ed8', '#ffffff', '#1d4ed8'] },
    exports: [
      { label: 'Refined Petroleum', pct: 38, color: '#334155' },
      { label: 'Packaged Medicaments', pct: 19, color: '#8b5cf6' },
      { label: 'Aluminum Plates', pct: 16, color: '#94a3b8' },
      { label: 'Olive Oil & Feta', pct: 15, color: '#22c55e' },
      { label: 'Sea Bass & Tourism Gear', pct: 12, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Moussaka', clue: 'Layered baked casserole of roasted eggplant, spiced lamb & creamy béchamel' },
      { name: 'Spanakopita', clue: 'Crisp golden phyllo pie stuffed with spinach, dill & salty feta cheese' }
    ],
    streetClue: 'Greek alphabet signs alongside English, terraced olive groves, sunlit limestone cliffs.'
  },
  {
    code: 'UA',
    name: 'Ukraine',
    continent: 'Europe',
    lat: 48.4,
    lng: 31.2,
    popM: 37,
    areaK: 604,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Ukrainian',
    climate: 'Temperate',
    neighbors: ['Poland', 'Slovakia', 'Hungary', 'Romania'],
    flag: { type: 'h2', colors: ['#2563eb', '#facc15', '#facc15'] },
    exports: [
      { label: 'Corn & Wheat', pct: 36, color: '#eab308' },
      { label: 'Sunflower Seed Oil', pct: 25, color: '#facc15' },
      { label: 'Iron Ore & Steel', pct: 22, color: '#64748b' },
      { label: 'Insulated Wiring', pct: 17, color: '#06b6d4' }
    ],
    dishes: [
      { name: 'Borscht', clue: 'Ruby-red beet, cabbage & potato soup served with sour cream and garlic pampushky' },
      { name: 'Varenyky', clue: 'Boiled dumplings stuffed with sweet cherries or mashed potato & fried onion' }
    ],
    streetClue: 'Vast golden wheat & sunflower fields, Cyrillic Ukrainian signs with "І/Ї" letters, blue/yellow curbs.'
  },
  {
    code: 'TR',
    name: 'Turkey',
    continent: 'Asia',
    lat: 39.0,
    lng: 35.2,
    popM: 85,
    areaK: 784,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Turkish',
    climate: 'Temperate',
    neighbors: ['Greece', 'Bulgaria', 'Georgia', 'Iraq', 'Syria', 'Iran'],
    flag: { type: 'circle', colors: ['#dc2626', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Cars & Delivery Vans', pct: 26, color: '#3b82f6' },
      { label: 'Knit Apparel & Textiles', pct: 22, color: '#ec4899' },
      { label: 'Refined Oil & Machinery', pct: 20, color: '#334155' },
      { label: 'Jewelry & Iron Bars', pct: 18, color: '#eab308' },
      { label: 'Hazelnuts & Citrus', pct: 14, color: '#22c55e' }
    ],
    dishes: [
      { name: 'İskender Kebap', clue: 'Thinly shaved döner lamb laid over pide bread with warm tomato sauce & sizzling butter' },
      { name: 'Baklava', clue: 'Paper-thin phyllo pastry layered with chopped Antep pistachios & honey syrup' }
    ],
    streetClue: 'Red-and-white "DUR" octagonal stop signs, Turkish letters (ş, ğ, ç, İ), Anatolian plateaus.'
  },
  {
    code: 'EG',
    name: 'Egypt',
    continent: 'Africa',
    lat: 26.8,
    lng: 30.8,
    popM: 114,
    areaK: 1002,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Arabic',
    climate: 'Arid',
    neighbors: ['Libya', 'Sudan'],
    flag: { type: 'h3', colors: ['#dc2626', '#ffffff', '#111827'] },
    exports: [
      { label: 'Crude & Natural Gas', pct: 32, color: '#334155' },
      { label: 'Nitrogen Fertilizers', pct: 21, color: '#22c55e' },
      { label: 'Gold & Plastics', pct: 18, color: '#eab308' },
      { label: 'Oranges & Dates', pct: 15, color: '#f97316' },
      { label: 'Cotton Textiles', pct: 14, color: '#38bdf8' }
    ],
    dishes: [
      { name: 'Koshari', clue: 'Hearty street bowl layering rice, lentils, macaroni, chickpeas, crispy onions & spiced tomato' },
      { name: 'Ful Medames', clue: 'Slow-simmered fava beans mashed with cumin, olive oil and lemon' }
    ],
    streetClue: 'Unfinished red-brick apartment buildings, Arabic + French/English signs, Nile palm groves.'
  },
  {
    code: 'MA',
    name: 'Morocco',
    continent: 'Africa',
    lat: 31.8,
    lng: -7.1,
    popM: 38,
    areaK: 447,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Arabic / Amazigh',
    climate: 'Arid',
    neighbors: ['Algeria'],
    flag: { type: 'circle', colors: ['#dc2626', '#15803d', '#dc2626'] },
    exports: [
      { label: 'Phosphoric Acid & Fertilizers', pct: 30, color: '#22c55e' },
      { label: 'Cars & Insulated Wiring', pct: 28, color: '#3b82f6' },
      { label: 'Citrus, Tomatoes & Olives', pct: 21, color: '#f97316' },
      { label: 'Textiles & Apparel', pct: 21, color: '#ec4899' }
    ],
    dishes: [
      { name: 'Chicken Tagine', clue: 'Slow-cooked in a conical clay pot with preserved lemons, olives & saffron' },
      { name: 'Couscous Royale', clue: 'Fluffy steamed semolina piled with seven root vegetables & tender meat' }
    ],
    streetClue: 'Terracotta adobe towns, trilingual Arabic/French/Tifinagh road signs, Atlas cedar ridges.'
  },
  {
    code: 'KE',
    name: 'Kenya',
    continent: 'Africa',
    lat: -0.0,
    lng: 37.9,
    popM: 56,
    areaK: 580,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'Swahili / English',
    climate: 'Tropical',
    neighbors: ['Ethiopia', 'Tanzania', 'Uganda'],
    flag: { type: 'h3', colors: ['#111827', '#dc2626', '#15803d'] },
    exports: [
      { label: 'Black Tea', pct: 29, color: '#15803d' },
      { label: 'Cut Flowers (Roses)', pct: 24, color: '#ec4899' },
      { label: 'Coffee & Avocados', pct: 22, color: '#78350f' },
      { label: 'Titanium Ore & Apparel', pct: 25, color: '#64748b' }
    ],
    dishes: [
      { name: 'Nyama Choma & Ugali', clue: 'Charcoal-grilled goat meat served with warm maize-flour porridge & sukuma wiki' },
      { name: 'Mandazi', clue: 'Pillowy coconut-cardamom triangular fried dough' }
    ],
    streetClue: 'Left-hand driving, vibrant acacia savannas, distinctive colorful matatu vans, English & Swahili signs.'
  },
  {
    code: 'ZA',
    name: 'South Africa',
    continent: 'Africa',
    lat: -30.6,
    lng: 22.9,
    popM: 61,
    areaK: 1221,
    landlocked: false,
    island: false,
    hemisphere: 'Southern',
    officialLang: 'English / Zulu / Afrikaans',
    climate: 'Arid',
    neighbors: ['Namibia', 'Botswana', 'Zimbabwe', 'Mozambique'],
    flag: { type: 'v3', colors: ['#16a34a', '#facc15', '#dc2626'] },
    exports: [
      { label: 'Platinum & Gold', pct: 32, color: '#eab308' },
      { label: 'Diamonds & Iron Ore', pct: 25, color: '#38bdf8' },
      { label: 'Coal Briquettes', pct: 18, color: '#334155' },
      { label: 'Cars & Citrus', pct: 15, color: '#3b82f6' },
      { label: 'Wine & Wool', pct: 10, color: '#b91c1c' }
    ],
    dishes: [
      { name: 'Bobotie', clue: 'Curried minced beef baked beneath a savory golden egg-and-milk custard' },
      { name: 'Bunny Chow', clue: 'Hollowed-out loaf of white bread brimming with spicy Durban curry' }
    ],
    streetClue: 'Left-hand driving, yellow outer edge road lines with white broken center line, wooden H-poles.'
  },
  {
    code: 'NG',
    name: 'Nigeria',
    continent: 'Africa',
    lat: 9.1,
    lng: 8.7,
    popM: 229,
    areaK: 924,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'English',
    climate: 'Tropical',
    neighbors: ['Niger', 'Chad', 'Cameroon'],
    flag: { type: 'v3', colors: ['#15803d', '#ffffff', '#15803d'] },
    exports: [
      { label: 'Crude Petroleum', pct: 74, color: '#334155' },
      { label: 'Petroleum Gas', pct: 14, color: '#38bdf8' },
      { label: 'Cocoa Beans', pct: 6, color: '#78350f' },
      { label: 'Sesame & Fertilizers', pct: 6, color: '#22c55e' }
    ],
    dishes: [
      { name: 'Jollof Rice', clue: 'Smoky vibrant tomato, scotch-bonnet & red-bell-pepper spiced rice' },
      { name: 'Suya', clue: 'Flame-grilled beef skewers dusted in toasted peanut-spice yaji powder' }
    ],
    streetClue: 'Right-hand driving, bustling yellow danfo minibuses, English storefronts, tropical red laterite.'
  },
  {
    code: 'IN',
    name: 'India',
    continent: 'Asia',
    lat: 20.6,
    lng: 78.9,
    popM: 1441,
    areaK: 3287,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Hindi / English',
    climate: 'Tropical',
    neighbors: ['Pakistan', 'China', 'Nepal', 'Bangladesh', 'Myanmar'],
    flag: { type: 'h3', colors: ['#f97316', '#ffffff', '#15803d'] },
    exports: [
      { label: 'Refined Petroleum', pct: 23, color: '#334155' },
      { label: 'Cut Diamonds & Jewelry', pct: 19, color: '#38bdf8' },
      { label: 'Packaged Medicaments', pct: 16, color: '#8b5cf6' },
      { label: 'Basmati Rice & Spices', pct: 14, color: '#eab308' },
      { label: 'Smartphones & Textiles', pct: 28, color: '#3b82f6' }
    ],
    dishes: [
      { name: 'Masala Dosa', clue: 'Paper-thin fermented rice-lentil crepe stuffed with spiced turmeric potato' },
      { name: 'Butter Chicken (Murgh Makhani)', clue: 'Tandoor-charred chicken simmered in spiced fenugreek tomato cream' }
    ],
    streetClue: 'Left-hand driving, colorful auto-rickshaws, bilingual English + Devanagari/regional scripts.'
  },
  {
    code: 'CN',
    name: 'China',
    continent: 'Asia',
    lat: 35.9,
    lng: 104.2,
    popM: 1425,
    areaK: 9597,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Mandarin Chinese',
    climate: 'Temperate',
    neighbors: ['Mongolia', 'Russia', 'Kazakhstan', 'India', 'Nepal', 'Myanmar', 'Laos', 'Vietnam', 'North Korea'],
    flag: { type: 'circle', colors: ['#dc2626', '#facc15', '#dc2626'] },
    exports: [
      { label: 'Smartphones & Laptops', pct: 28, color: '#3b82f6' },
      { label: 'Integrated Circuits & Solar', pct: 22, color: '#06b6d4' },
      { label: 'EVs & Batteries', pct: 18, color: '#10b981' },
      { label: 'Furniture & Apparel', pct: 17, color: '#f59e0b' },
      { label: 'Machinery', pct: 15, color: '#64748b' }
    ],
    dishes: [
      { name: 'Peking Roast Duck', clue: 'Air-dried crispy-skinned duck served with thin pancakes, scallions & hoisin' },
      { name: 'Mapo Tofu', clue: 'Silken tofu simmered in spicy chili-bean paste & numbing Sichuan peppercorns' }
    ],
    streetClue: 'Green-and-white highway exit signs with Simplified Chinese + English Pinyin, manicured avenue trees.'
  },
  {
    code: 'JP',
    name: 'Japan',
    continent: 'Asia',
    lat: 36.2,
    lng: 138.3,
    popM: 123,
    areaK: 378,
    landlocked: false,
    island: true,
    hemisphere: 'Northern',
    officialLang: 'Japanese',
    climate: 'Temperate',
    neighbors: [],
    flag: { type: 'circle', colors: ['#ffffff', '#dc2626', '#ffffff'] },
    exports: [
      { label: 'Cars & Hybrids', pct: 31, color: '#3b82f6' },
      { label: 'Semiconductor Machinery', pct: 22, color: '#06b6d4' },
      { label: 'Integrated Circuits', pct: 18, color: '#8b5cf6' },
      { label: 'Industrial Robotics & Steel', pct: 16, color: '#64748b' },
      { label: 'Precision Cameras', pct: 13, color: '#f59e0b' }
    ],
    dishes: [
      { name: 'Tonkotsu Ramen', clue: 'Rich slow-boiled pork bone broth with springy wheat noodles, chashu & soft egg' },
      { name: 'Okonomiyaki', clue: 'Savory grilled cabbage pancake drizzled with mayo, bonito flakes & tangy sauce' }
    ],
    streetClue: 'Left-hand driving, red downward-triangle "止まれ" stop signs, vending machines & kei trucks.'
  },
  {
    code: 'KR',
    name: 'South Korea',
    continent: 'Asia',
    lat: 35.9,
    lng: 127.8,
    popM: 51.7,
    areaK: 100,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Korean',
    climate: 'Temperate',
    neighbors: ['North Korea'],
    flag: { type: 'circle', colors: ['#ffffff', '#dc2626', '#1d4ed8'] },
    exports: [
      { label: 'Memory Chips & Displays', pct: 33, color: '#3b82f6' },
      { label: 'Automobiles & EVs', pct: 24, color: '#10b981' },
      { label: 'Refined Fuels & Petrochemicals', pct: 18, color: '#334155' },
      { label: 'Cargo Ships & Tankers', pct: 14, color: '#06b6d4' },
      { label: 'K-Beauty & Skincare', pct: 11, color: '#ec4899' }
    ],
    dishes: [
      { name: 'Bibimbap', clue: 'Warm rice bowl topped with seasoned vegetables, gochujang chili paste & fried egg' },
      { name: 'Tteokbokki', clue: 'Chewy cylindrical rice cakes simmered in sweet & spicy red chili broth' }
    ],
    streetClue: 'Hangul vertical shop banners, yellow/black striped concrete poles, steep urban apartment towers.'
  },
  {
    code: 'TH',
    name: 'Thailand',
    continent: 'Asia',
    lat: 15.9,
    lng: 100.9,
    popM: 71.8,
    areaK: 513,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Thai',
    climate: 'Tropical',
    neighbors: ['Myanmar', 'Laos', 'Cambodia', 'Malaysia'],
    flag: { type: 'h3', colors: ['#dc2626', '#ffffff', '#1e3a8a'] },
    exports: [
      { label: 'Computer Parts & Hard Drives', pct: 26, color: '#3b82f6' },
      { label: 'Pickup Trucks & Auto Parts', pct: 22, color: '#06b6d4' },
      { label: 'Natural Rubber', pct: 18, color: '#22c55e' },
      { label: 'Jasmine Rice & Canned Tuna', pct: 18, color: '#eab308' },
      { label: 'Gold & Polymers', pct: 16, color: '#f59e0b' }
    ],
    dishes: [
      { name: 'Pad Thai', clue: 'Stir-fried rice noodles with tamarind glaze, crushed peanuts, lime & shrimp' },
      { name: 'Tom Yum Goong', clue: 'Fragrant hot-and-sour lemongrass, galangal & kaffir lime prawn soup' }
    ],
    streetClue: 'Left-hand driving, concrete utility poles with dense tangled black wires, looping Thai script.'
  },
  {
    code: 'VN',
    name: 'Vietnam',
    continent: 'Asia',
    lat: 14.1,
    lng: 108.3,
    popM: 99,
    areaK: 331,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Vietnamese',
    climate: 'Tropical',
    neighbors: ['China', 'Laos', 'Cambodia'],
    flag: { type: 'circle', colors: ['#dc2626', '#facc15', '#dc2626'] },
    exports: [
      { label: 'Smartphones & Electronics', pct: 32, color: '#3b82f6' },
      { label: 'Footwear & Apparel', pct: 23, color: '#ec4899' },
      { label: 'Computers & Screens', pct: 19, color: '#06b6d4' },
      { label: 'Robusta Coffee & Cashews', pct: 14, color: '#78350f' },
      { label: 'Wooden Furniture', pct: 12, color: '#d97706' }
    ],
    dishes: [
      { name: 'Phở Bò', clue: 'Aromatic star-anise beef broth poured over flat rice noodles & thinly sliced beef' },
      { name: 'Bánh Mì', clue: 'Airy crispy baguette filled with pâté, pickled daikon, cilantro & grilled pork' }
    ],
    streetClue: 'Narrow tall "tube houses", fleets of scooters, Vietnamese diacritics with multiple accent marks.'
  },
  {
    code: 'ID',
    name: 'Indonesia',
    continent: 'Asia',
    lat: -0.8,
    lng: 113.9,
    popM: 279,
    areaK: 1905,
    landlocked: false,
    island: true,
    hemisphere: 'Southern',
    officialLang: 'Indonesian',
    climate: 'Tropical',
    neighbors: ['Malaysia', 'Papua New Guinea'],
    flag: { type: 'h2', colors: ['#dc2626', '#ffffff', '#ffffff'] },
    exports: [
      { label: 'Coal Briquettes', pct: 26, color: '#334155' },
      { label: 'Palm Oil', pct: 23, color: '#f59e0b' },
      { label: 'Nickel & Ferroalloys', pct: 20, color: '#64748b' },
      { label: 'Natural Gas & Footwear', pct: 17, color: '#38bdf8' },
      { label: 'Rubber & Coffee', pct: 14, color: '#22c55e' }
    ],
    dishes: [
      { name: 'Beef Rendang', clue: 'Caramelized coconut-milk beef simmered with galangal & lemongrass until dark brown' },
      { name: 'Nasi Goreng', clue: 'Sweet soy-sauce fried rice topped with a crispy fried egg & shrimp crackers' }
    ],
    streetClue: 'Left-hand driving, black license plates with white lettering, lush volcanic greenery & scooters.'
  },
  {
    code: 'AU',
    name: 'Australia',
    continent: 'Oceania',
    lat: -25.3,
    lng: 133.8,
    popM: 27,
    areaK: 7692,
    landlocked: false,
    island: true,
    hemisphere: 'Southern',
    officialLang: 'English',
    climate: 'Arid',
    neighbors: [],
    flag: { type: 'canton', colors: ['#1e3a8a', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Iron Ore', pct: 34, color: '#ef4444' },
      { label: 'Coal & LNG Gas', pct: 31, color: '#334155' },
      { label: 'Gold & Lithium', pct: 16, color: '#eab308' },
      { label: 'Beef & Wheat', pct: 12, color: '#22c55e' },
      { label: 'Education Services', pct: 7, color: '#3b82f6' }
    ],
    dishes: [
      { name: 'Lamington', clue: 'Sponge cake cubes dipped in chocolate icing and rolled in desiccated coconut' },
      { name: 'Aussie Meat Pie', clue: 'Flaky pastry pocket filled with rich minced beef gravy & tomato sauce' }
    ],
    streetClue: 'Left-hand driving, eucalyptus gum trees, red dirt roadsides, yellow kangaroo/koala diamond signs.'
  },
  {
    code: 'NZ',
    name: 'New Zealand',
    continent: 'Oceania',
    lat: -40.9,
    lng: 174.9,
    popM: 5.2,
    areaK: 268,
    landlocked: false,
    island: true,
    hemisphere: 'Southern',
    officialLang: 'English / Māori',
    climate: 'Temperate',
    neighbors: [],
    flag: { type: 'canton', colors: ['#1e3a8a', '#dc2626', '#ffffff'] },
    exports: [
      { label: 'Concentrated Milk & Butter', pct: 36, color: '#facc15' },
      { label: 'Sheep & Beef Meat', pct: 24, color: '#ef4444' },
      { label: 'Rough Wood & Timber', pct: 16, color: '#22c55e' },
      { label: 'Kiwifruit & Wine', pct: 15, color: '#84cc16' },
      { label: 'Aluminum', pct: 9, color: '#94a3b8' }
    ],
    dishes: [
      { name: 'Pavlova', clue: 'Crisp meringue shell with marshmallow center topped with whipped cream & kiwifruit' },
      { name: 'Hāngī', clue: 'Earth-oven steamed root vegetables & succulent meats infused with smoky flavor' }
    ],
    streetClue: 'Left-hand driving, green rolling sheep pastures beneath snow-capped peaks, red GIVE WAY triangles.'
  },
  {
    code: 'IS',
    name: 'Iceland',
    continent: 'Europe',
    lat: 64.9,
    lng: -19.0,
    popM: 0.4,
    areaK: 103,
    landlocked: false,
    island: true,
    hemisphere: 'Northern',
    officialLang: 'Icelandic',
    climate: 'Cold',
    neighbors: [],
    flag: { type: 'cross', colors: ['#1d4ed8', '#ffffff', '#dc2626'] },
    exports: [
      { label: 'Raw Aluminum', pct: 42, color: '#94a3b8' },
      { label: 'Fresh Cod & Fish Fillets', pct: 36, color: '#38bdf8' },
      { label: 'Fish Oil & Meal', pct: 12, color: '#06b6d4' },
      { label: 'Ferroalloys', pct: 10, color: '#64748b' }
    ],
    dishes: [
      { name: 'Kjötsúpa', clue: 'Traditional rustic lamb soup with rutabaga, potatoes & wild Arctic thyme' },
      { name: 'Skyr with Berries', clue: 'Ultra-thick strained cultured dairy yogurt served with crowberries & cream' }
    ],
    streetClue: 'Treeless volcanic black lava fields, yellow wooden roadside snow poles, þ/ð Icelandic characters.'
  },
  {
    code: 'RU',
    name: 'Russia',
    continent: 'Europe',
    lat: 61.5,
    lng: 105.3,
    popM: 144,
    areaK: 17098,
    landlocked: false,
    island: false,
    hemisphere: 'Northern',
    officialLang: 'Russian',
    climate: 'Cold',
    neighbors: ['Norway', 'Finland', 'Ukraine', 'Georgia', 'Kazakhstan', 'Mongolia', 'China', 'North Korea'],
    flag: { type: 'h3', colors: ['#ffffff', '#1d4ed8', '#dc2626'] },
    exports: [
      { label: 'Crude & Refined Oil', pct: 46, color: '#334155' },
      { label: 'Natural Gas & Coal', pct: 24, color: '#38bdf8' },
      { label: 'Wheat & Fertilizers', pct: 16, color: '#eab308' },
      { label: 'Gold, Nickel & Steel', pct: 14, color: '#94a3b8' }
    ],
    dishes: [
      { name: 'Beef Stroganoff', clue: 'Sautéed strips of beef in a savory mushroom & sour cream smetana sauce' },
      { name: 'Pelmeni', clue: 'Delicate boiled dumplings packed with minced pork & beef, served with vinegar & butter' }
    ],
    streetClue: 'White birch forests, Cyrillic highway distance signs on blue backgrounds, wide boulevards.'
  }
];
