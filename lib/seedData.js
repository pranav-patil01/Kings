export const CATEGORIES = [
  { id: 'beverages',     name: 'Beverages',      emoji: '🥤' },
  { id: 'soups',         name: 'Soups',           emoji: '🍲' },
  { id: 'starters',      name: 'Starters',        emoji: '🥘' },
  { id: 'lite_starters', name: 'Lite Starters',   emoji: '🍟' },
  { id: 'main_course',   name: 'Main Course',     emoji: '🍛' },
  { id: 'kofta',         name: 'Kofta Special',   emoji: '🥙' },
  { id: 'dal',           name: 'Dal',             emoji: '🫘' },
  { id: 'sweet',         name: 'Sweet Special',   emoji: '🍮' },
  { id: 'basmati',       name: 'Basmati & Rice',  emoji: '🍚' },
  { id: 'noodles',       name: 'Rice & Noodles',  emoji: '🍜' },
  { id: 'bread',         name: 'Roti & Bread',    emoji: '🫓' },
]

export const BAR_CATEGORIES = [
  { id: 'beer',       name: 'Beer',       emoji: '🍺' },
  { id: 'whisky',     name: 'Whisky',     emoji: '🥃' },
  { id: 'vodka',      name: 'Vodka',      emoji: '🍸' },
  { id: 'rum',        name: 'Rum',        emoji: '🥃' },
  { id: 'cocktails',  name: 'Cocktails',  emoji: '🍹' },
  { id: 'mocktails',  name: 'Mocktails',  emoji: '🧃' },
  { id: 'bar_snacks', name: 'Bar Snacks', emoji: '🍿' },
]

export const SPIRIT_SIZES = [
  { ml: 30,       label: '30ml',         multiplier: 1 },
  { ml: 60,       label: '60ml',         multiplier: 2 },
  { ml: 90,       label: '90ml',         multiplier: 3 },
  { ml: 'bottle', label: 'Full Bottle',  multiplier: 10 },
]

export const BEER_SIZES = [
  { ml: 330, label: '330ml Can',    multiplier: 1 },
  { ml: 650, label: '650ml Bottle', multiplier: 1.8 },
]

const IMG = {
  beverages: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80',
  soups:     'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80',
  paneer:    'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&q=80',
  fried:     'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&q=80',
  curry:     'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80',
  dal:       'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
  biryani:   'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80',
  rice:      'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=500&q=80',
  noodles:   'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=500&q=80',
  bread:     'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
  palak:     'https://images.unsplash.com/photo-1656686461797-39a76c9d5a08?w=500&q=80',
  kofta:     'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80',
  sweet:     'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
  lassi:     'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=500&q=80',
  beer:      'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80',
  whisky:    'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=500&q=80',
  vodka:     'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=500&q=80',
  cocktail:  'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&q=80',
  mocktail:  'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&q=80',
  snacks:    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&q=80',
}

export const SEED_MENU = [
  // BEVERAGES
  { category:'beverages', name:'Mineral Water',    price:20,  image:IMG.beverages, description:'Chilled packaged mineral water',                      available:true, popular:false, isBar:false },
  { category:'beverages', name:'Tea',              price:25,  image:IMG.beverages, description:'Freshly brewed chai with milk, ginger & cardamom',   available:true, popular:true,  isBar:false },
  { category:'beverages', name:'Milk Glass',       price:70,  image:IMG.beverages, description:'Full-cream warm or cold milk',                        available:true, popular:false, isBar:false },
  { category:'beverages', name:'Ness Coffee',      price:45,  image:IMG.beverages, description:'Instant coffee with hot milk and sugar',              available:true, popular:false, isBar:false },
  { category:'beverages', name:'Cold Drink 300ml', price:25,  image:IMG.beverages, description:'Chilled 300ml soft drink',                            available:true, popular:false, isBar:false },
  { category:'beverages', name:'Cold Drink 500ml', price:50,  image:IMG.beverages, description:'Chilled 500ml soft drink',                            available:true, popular:false, isBar:false },
  { category:'beverages', name:'Fresh Lime Soda',  price:60,  image:IMG.beverages, description:'Fresh lime with chilled soda and mint',               available:true, popular:true,  isBar:false },
  { category:'beverages', name:'Fresh Lime Water', price:45,  image:IMG.beverages, description:'Fresh lime with chilled water and sugar',             available:true, popular:false, isBar:false },
  { category:'beverages', name:'Butter Milk',      price:30,  image:IMG.lassi,     description:'Cool spiced chaas with cumin and ginger',             available:true, popular:false, isBar:false },
  { category:'beverages', name:'Lassi',            price:65,  image:IMG.lassi,     description:'Thick creamy blended yogurt drink',                   available:true, popular:true,  isBar:false },
  { category:'beverages', name:'Lassi Special',    price:85,  image:IMG.lassi,     description:'Premium thick lassi with fresh fruits',               available:true, popular:false, isBar:false },
  // SOUPS
  { category:'soups', name:'Veg Manchow Soup',   price:110, image:IMG.soups, description:'Classic Indo-Chinese soup with crispy noodles', available:true, popular:true,  isBar:false },
  { category:'soups', name:'Tomato Soup',         price:90,  image:IMG.soups, description:'Creamy blended tomato soup with butter swirl',  available:true, popular:false, isBar:false },
  { category:'soups', name:'Sweet Corn Soup',     price:100, image:IMG.soups, description:'Thick sweet corn soup with vegetables',          available:true, popular:false, isBar:false },
  // STARTERS
  { category:'starters', name:'Paneer Tikka',        price:240, image:IMG.paneer, description:'Smoky grilled paneer cubes with mint chutney',        available:true, popular:true,  isBar:false },
  { category:'starters', name:'Veg Seekh Kebab',     price:200, image:IMG.fried,  description:'Spiced vegetable kebabs grilled on skewer',           available:true, popular:false, isBar:false },
  { category:'starters', name:'Paneer 65',           price:230, image:IMG.paneer, description:'Crispy deep-fried spiced paneer bites',               available:true, popular:true,  isBar:false },
  { category:'starters', name:'Gobi Manchurian Dry', price:180, image:IMG.fried,  description:'Crispy cauliflower tossed in manchurian sauce',        available:true, popular:false, isBar:false },
  // LITE STARTERS
  { category:'lite_starters', name:'Samosa (2 pcs)',    price:40,  image:IMG.fried, description:'Crispy fried samosa with tamarind chutney', available:true, popular:true, isBar:false },
  { category:'lite_starters', name:'Veg Spring Roll',   price:120, image:IMG.fried, description:'Crispy rolls filled with vegetables',       available:true, popular:false, isBar:false },
  { category:'lite_starters', name:'Pav Bhaji',         price:110, image:IMG.curry, description:'Spiced mashed vegetables with butter pav',  available:true, popular:true, isBar:false },
  // MAIN COURSE
  { category:'main_course', name:'Paneer Butter Masala', price:260, image:IMG.curry,  description:'Rich creamy tomato-cashew paneer curry',       available:true, popular:true,  isBar:false },
  { category:'main_course', name:'Palak Paneer',         price:240, image:IMG.palak,  description:'Fresh spinach with paneer in mild spiced gravy',available:true, popular:true,  isBar:false },
  { category:'main_course', name:'Shahi Paneer',         price:270, image:IMG.curry,  description:'Royal cashew-cream paneer dish',                available:true, popular:false, isBar:false },
  { category:'main_course', name:'Veg Kolhapuri',        price:230, image:IMG.curry,  description:'Fiery dry coconut-based veg curry from Kolhapur', available:true, popular:true, isBar:false },
  { category:'main_course', name:'Mix Veg',              price:200, image:IMG.curry,  description:'Seasonal vegetables in a rich gravy',           available:true, popular:false, isBar:false },
  // KOFTA
  { category:'kofta', name:'Malai Kofta',      price:270, image:IMG.kofta, description:'Soft paneer-potato balls in creamy white gravy', available:true, popular:true,  isBar:false },
  { category:'kofta', name:'Lauki Kofta',      price:220, image:IMG.kofta, description:'Bottle gourd kofta in tangy tomato curry',       available:true, popular:false, isBar:false },
  // DAL
  { category:'dal', name:'Dal Tadka',   price:160, image:IMG.dal, description:'Yellow dal with ghee tadka and spices', available:true, popular:true,  isBar:false },
  { category:'dal', name:'Dal Makhani', price:200, image:IMG.dal, description:'Black lentil dal cooked overnight with butter', available:true, popular:true, isBar:false },
  // SWEET
  { category:'sweet', name:'Gulab Jamun (2 pcs)', price:70,  image:IMG.sweet, description:'Soft milk-solid balls in rose sugar syrup', available:true, popular:true, isBar:false },
  { category:'sweet', name:'Ice Cream',           price:80,  image:IMG.sweet, description:'Scoop of vanilla, chocolate or strawberry',  available:true, popular:false, isBar:false },
  // BASMATI / RICE
  { category:'basmati', name:'Veg Biryani',        price:220, image:IMG.biryani, description:'Aromatic basmati rice with seasonal veg',          available:true, popular:true,  isBar:false },
  { category:'basmati', name:'Paneer Biryani',     price:260, image:IMG.biryani, description:'Fragrant rice layered with spiced paneer',          available:true, popular:true,  isBar:false },
  { category:'basmati', name:'Jeera Rice',         price:130, image:IMG.rice,    description:'Steamed basmati rice with cumin',                    available:true, popular:false, isBar:false },
  // NOODLES
  { category:'noodles', name:'Veg Fried Rice',     price:160, image:IMG.rice,    description:'Indo-Chinese style stir-fried rice',   available:true, popular:true,  isBar:false },
  { category:'noodles', name:'Hakka Noodles',      price:150, image:IMG.noodles, description:'Stir-fried noodles with vegetables',    available:true, popular:true,  isBar:false },
  { category:'noodles', name:'Schezwan Noodles',   price:170, image:IMG.noodles, description:'Spicy Schezwan-style noodles',           available:true, popular:false, isBar:false },
  // BREAD
  { category:'bread', name:'Roti',          price:25,  image:IMG.bread, description:'Soft whole wheat roti',         available:true, popular:false, isBar:false },
  { category:'bread', name:'Butter Roti',   price:35,  image:IMG.bread, description:'Soft roti with salted butter',  available:true, popular:true,  isBar:false },
  { category:'bread', name:'Tandoori Roti', price:40,  image:IMG.bread, description:'Crispy roti from the tandoor',  available:true, popular:false, isBar:false },
  { category:'bread', name:'Naan',          price:50,  image:IMG.bread, description:'Leavened fluffy naan bread',    available:true, popular:true,  isBar:false },
  { category:'bread', name:'Garlic Naan',   price:65,  image:IMG.bread, description:'Naan topped with garlic butter', available:true, popular:true, isBar:false },
  { category:'bread', name:'Butter Naan',   price:60,  image:IMG.bread, description:'Naan with generous butter',     available:true, popular:false, isBar:false },
  { category:'bread', name:'Paratha',       price:50,  image:IMG.bread, description:'Flaky layered whole-wheat paratha', available:true, popular:false, isBar:false },
  // BAR ITEMS
  { category:'beer',      name:'Kingfisher Strong', price:130, image:IMG.beer,    description:'330ml can, full-strength lager',       available:true, popular:true,  isBar:true, hasSizes:true, sizeType:'beer' },
  { category:'beer',      name:'Tuborg',             price:120, image:IMG.beer,    description:'330ml can, crisp Danish lager',         available:true, popular:false, isBar:true, hasSizes:true, sizeType:'beer' },
  { category:'whisky',    name:'Royal Stag',         price:110, image:IMG.whisky,  description:'Smooth blended Indian whisky',          available:true, popular:true,  isBar:true, hasSizes:true, sizeType:'spirit' },
  { category:'whisky',    name:'Officers Choice',    price:90,  image:IMG.whisky,  description:'Classic Indian blended whisky',         available:true, popular:false, isBar:true, hasSizes:true, sizeType:'spirit' },
  { category:'vodka',     name:'Magic Moments',      price:110, image:IMG.vodka,   description:'India\'s premium vodka',                available:true, popular:false, isBar:true, hasSizes:true, sizeType:'spirit' },
  { category:'rum',       name:'Old Monk',           price:90,  image:IMG.vodka,   description:'Legendary dark rum, aged 7 years',     available:true, popular:true,  isBar:true, hasSizes:true, sizeType:'spirit' },
  { category:'cocktails', name:'Mojito',             price:180, image:IMG.cocktail,description:'Classic rum cocktail with lime & mint', available:true, popular:true,  isBar:true },
  { category:'cocktails', name:'Long Island Iced Tea',price:250, image:IMG.cocktail,description:'Classic multi-spirit cocktail',        available:true, popular:true,  isBar:true },
  { category:'mocktails', name:'Virgin Mojito',      price:120, image:IMG.mocktail,description:'Refreshing lime soda mocktail',         available:true, popular:true,  isBar:true },
  { category:'mocktails', name:'Blue Lagoon',        price:140, image:IMG.mocktail,description:'Blue curacao mocktail with citrus',     available:true, popular:false, isBar:true },
  { category:'bar_snacks',name:'Masala Peanuts',     price:60,  image:IMG.snacks,  description:'Spiced roasted peanuts',                available:true, popular:true,  isBar:true },
  { category:'bar_snacks',name:'French Fries',       price:120, image:IMG.snacks,  description:'Crispy golden fries with ketchup',      available:true, popular:true,  isBar:true },
]
