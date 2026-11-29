/* ============================================================
   ALL ROUNDER CHACHA - SHOP SETTINGS + MENU
   The owner can edit this file without touching app.js.
   Leave a setting empty ('' or 0) and it is simply not shown.
   ============================================================ */
window.SHOP = {
  name: 'All Rounder Chacha Cafe',
  whatsapp: '919699922818',                 // orders go ONLY to this number (country code + number)
  callNumbers: ['+919699922818', '+918888898016', '+918700321430'],
  upi: '9326531061@ptaxis',
  payee: 'Himanshu Kumar',
  muttonOff: 50,                            // Rs off per mutton dish (any dish with "mutton" in its name)

  // ---- Trust information (fill these in; only filled lines are shown) ----
  address: '',        // e.g. 'Shop 12, Main Road, Agra'
  mapUrl: '',         // Google Maps link to the shop
  deliveryArea: '',   // e.g. 'Within 5 km of the shop'
  eta: '',            // e.g. '30-45 minutes' (only promise what you can keep)
  minOrder: 0,        // minimum delivery order in Rs, 0 = none
  fssai: '',          // FSSAI licence number
  cancelNote: 'To change or cancel an order, message us on WhatsApp as soon as possible, before the food is prepared.'
};

/* Popular picks shown before the full menu. "name" must match a dish below.
   Add img: 'assets/xyz.jpg' to show a photo, or emoji: '...' for a simple card. */
window.POPULAR = [
  { name: 'Mutton Curry', img: 'assets/curry.jpg' },
  { name: 'Mutton Roll', img: 'assets/roll.jpg' },
  { name: 'Butter Chicken', emoji: '🍗' },
  { name: 'Chicken Biryani', emoji: '🍛' },
  { name: 'Paneer Butter Masala', emoji: '🧈' },
  { name: 'Chicken Momos', emoji: '🥟' },
  { name: 'Chole Bhature', emoji: '🫓' },
  { name: 'Cold Coffee', emoji: '🥤' }
];

/* MENU FORMAT:  "# Category"  then one dish per line:  Name|price   or   Name|halfPrice|fullPrice  */
window.MENU_TEXT = `
# Breakfast
Aloo Paratha|70
Aloo Pyaz Paratha|70
Aloo Cheese Paratha|90
Gobhi Paratha|100
Gobhi Cheese Paratha|130
Paneer Paratha|110
Paneer Cheese Paratha|140
Besan Chilla|90
Paneer Chilla|120
Poori Chole|100
Chole Bhature|100
Pav Bhaji|120
Mix Pakora|130
Paneer Pakora|200
# Lunch / Dinner (Half | Full)
Rajma|120|230
Chole|120|230
Aloo Jeera|120|230
Punjabi Kadhi|120|230
Aloo Mutter|120|230
Mix Veg|120|230
Dal Fry|110|200
Dal Tadka|140|240
Dal Makhni|170|320
Dum Aloo|150|280
Egg Curry|160|300
Egg Bhurji|90|170
Paneer Bhurji|180|350
Mutter Paneer|170|340
Shahi Paneer|190|380
Kadhai Paneer|200|400
Paneer 2 Piyaza|220|400
Paneer Butter Masala|200|390
Paneer Chatpata|220|400
Paneer Lababdar|220|430
# Chaap / Tikka (Half | Full)
Afghani Chaap|140|250
Malai Chaap|140|250
Tandoori Chaap|140|250
Achari Chaap|140|250
Gravy Chaap|160|280
Masala Gravy Chaap|180|350
Paneer Tikka|240
Malai Paneer Tikka|240
Achari Paneer Tikka|240
Afghani Paneer Tikka|260
Chicken Tikka|300|550
Achari Chicken Tikka|300|550
Afghani Chicken Tikka|300|550
Malai Chicken Tikka|320|600
# Non-Veg (Half | Full)
Mutton Soup|250
Mutton Curry|600|1150
Mutton Masala|630|1250
Chicken Pakora|250|500
Tandoori Chicken|300|580
Butter Chicken|300|580
Afghani Chicken|320|600
Kadhai Chicken|320|600
Lemon Chicken|320|600
Chicken Masala|320|600
Chicken Curry|320|600
# Roti
Tandori Butter Roti|15
Butter Tawa Roti|20
Pyaz Roti|40
Lacha Paratha|60
Butter Naan|40
Garlic Naan|60
Allo Naan|60
Butter Naan Cheese|70
Allo Cheese Naan|80
Paneer Naan|80
Garlic Cheese Naan|90
Chur Chur Naan|100
# Kulcha
Aloo Kulche|100
Aloo Cheese Kulche|120
Mix Veg Kulcha|130
Gobhi Kulcha|130
Amritsari Kulcha|150
Paneer Kulcha|150
Gobhi Cheese Kulcha|150
Mashroom Cheese Kulcha|160
Chur Chur Kulcha|160
Paneer Cheese Kulcha|170
Special Cheese Kulcha|180
# Rice / Biryani
Steam Rice|70
Zeera Rice|100
Lemon Rice|100
Khichdi|130
Veg Biryani|150
Egg Biryani|160
Chicken Biryani|200
Paneer Biryani|200
# Indian Thali & Chawal
Rajma Chawal|140
Kadhi Chawal|140
Dal Chawal|140
Chole Chawal|140
Veg Thali|150
Dal Makhni Chawal|180
Paneer Thali|200
Sahi Paneer Chawal|200
Veg Deluxe Thali|250
Chicken Thali|300
# Chinese
Chowmein|100
Egg Chowmein|130
Hakka Noodles|130
Paneer Chowmein|150
Chilly Garlic Noodles|150
Singapori Chowmein|170
Chicken Chowmein|200
Veg Manchurian|150
Veg Fried Rice|150
Egg Fried Rice|180
Paneer Fried Rice|180
Chicken Fried Rice|200
Chilly Paneer|270|500
Chilly Chicken|300|580
# Momos & Snacks (Half | Full)
Veg Momos|60|110
Veg Fried Momos|80|150
Veg Kurkure Momos|100|200
Paneer Momos|100|200
Chicken Momos|110|200
Tandoori Momos|120|230
Afghani Momos|130|230
Lemon Momos|130|230
Paneer Kurkure Momos|130|220
Chicken Fried Momo|130|240
Chicken Kurkure Momos|130|250
Masala Cream Momos|150|250
Jhol Momos|150|250
French Fries|100
Spring Roll|100
Peri Peri Fries|130
Chilli Potato|140
Honey Chilli Potato|150
# Rolls
Veg Roll|70
Aloo Roll|80
Egg Roll|100
Veg Cheese Roll|100
Aloo Cheese Roll|110
Paneer Roll|120
Chicken Roll|140
Egg Cheese Roll|140
Paneer Cheese Roll|140
Masala Chaap Roll|160
Chicken Cheese Roll|160
Malai Chaap Roll|160
Double Egg Roll|170
Chicken Special Roll|180
Tandoori Chaap Roll|190
Masala Chaap Cheese Roll|190
Achari Chicken Roll|200
Masala Soya Chaap Roll|200
Makhni Chicken Roll|200
Sejwan Chicken Roll|200
Malai Roll|220
Tandoori Chicken Roll|220
Chicken Kebab Roll|230
Mutton Roll|300
Mutton Seekh Roll|260
# Burgers
Chowmein Burger|60
Veg Burger|70
Tandoori Burger|80
Veg Cheese Burger|90
Paneer Burger|100
Double Patty Burger|110
Double Cheese Burger|110
Tandoori Cheese Burger|110
Chicken Burger|120
Paneer Cheese Burger|130
Chicken Cheese Burger|150
# Sandwich
Aloo Toast|70
Aloo Cheese Toast|100
Veg Grilled Sandwich|100
Egg Sandwich|110
Bombay Sandwich|120
Veg Cheese Sandwich|130
Egg Cheese Sandwich|140
Paneer Sandwich|140
Chicken Sandwich|160
Corn Sandwich|160
Paneer Cheese Sandwich|170
Corn Cheese Sandwich|180
Chicken Cheese Sandwich|200
# Pasta & Maggie
Masala Maggie|50
Veg Maggie|60
Butter Maggie|60
Egg Maggie|80
Cheese Maggie|90
Veg Cheese Maggie|90
Macroni|90
Chicken Maggie|110
Egg Macroni|110
Cheese Macaroni|120
Chicken Cheese Maggie|140
Red Sauce Pasta|170
White Sauce Pasta|170
Chicken Pasta|200
# Omelet
Boiled Egg|40
Plain Omelet|60
Bread Omelet|70
Plain Cheese Omelet|90
Bread Cheese Omelet|100
# Chakhna
Fry Paapad|40
Roasted Paapad|50
Masala Papad|50
Kurkure Chaat|80
Lays Chaat|80
Egg Bhurji (Plate)|90
Boondi Raita|100
Green Salad|100
Sweet Corn|120
Raita Mix|130
Mix Salad|130
Cream Salad|140
Peanut Chaat|150
Paneer Sweet Corn|180
Crispy Corn|180
Aloo Kebab|200
Veg Kebab|250
Veg Seekh Kebab|250
Fish Kebab|250
Chicken Salad|250
Chicken Wings|280
Roasted Chicken|300
Chicken Kebab|430
# Shakes & Beverages
Lemon Soda|60
Jeera Soda|60
Limaka Soda|60
Nimbu Paani|60
Nimbu Shikanji|60
Black Soda|60
Sweet Lassi|90
Cold Coffee|90
Oreo Shake|100
Chocolate Milk Shake|110
Mint Mojito|110
Secret Lassi Dry Fruit|120
Cold Coffee Ice Cream|130
Kitkat Milkshake|130
Strawberry Milk Shake|150
Banana Milk Shake|150
`;
