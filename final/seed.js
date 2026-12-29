require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// P = (N mod 5) + 8 = (63 mod 5) + 8 = 11 products
const products = [
  {
    name: 'Kitchen Towel Roll',
    price: 550,
    category: 'Paper & Tissues',
    image: '/assets/kitchen-towel.svg',
    description: 'Soft, strong, and absorbent 2-ply kitchen towel roll (17 metres per roll) for wiping spills and drying dishes.',
    stock: 15
  },
  {
    name: 'Hygiene Tissue Box',
    price: 500,
    category: 'Paper & Tissues',
    image: '/assets/tissue-box.svg',
    description: 'Gentle everyday facial tissue box made with unscented 2-ply sheets for home and office desks.',
    stock: 12
  },
  {
    name: 'Toilet Paper Pack',
    price: 850,
    category: 'Paper & Tissues',
    image: '/assets/toilet-paper.svg',
    description: 'Long-lasting soft toilet paper pack designed for everyday household comfort and reliability.',
    stock: 10
  },
  {
    name: 'Dish Wash',
    price: 280,
    category: 'Cleaning',
    image: '/assets/dish-wash.svg',
    description: 'Grease-cutting liquid dish wash that rinses clean and leaves plates, glasses, and utensils spotless.',
    stock: 20
  },
  {
    name: 'Pop-Up Tissue',
    price: 200,
    category: 'Paper & Tissues',
    image: '/assets/pop-up-tissue.svg',
    description: 'Compact pop-up tissue pack ideal for dining tables, kitchens, and everyday quick cleanups.',
    stock: 18
  },
  {
    name: 'Essentials Bundle',
    price: 2350,
    category: 'Bundles',
    image: '/assets/essentials-bundle.svg',
    description: 'Complete starter pack combining our core paper products and cleaning supplies at a bundle discount.',
    stock: 8
  },
  {
    name: 'Just the Roll Bundle',
    price: 2400,
    category: 'Bundles',
    image: '/assets/roll-bundle.svg',
    description: 'Bulk household bundle of kitchen towel rolls and toilet paper packs to keep your home stocked.',
    stock: 3
  },
  {
    name: 'Floor Cleaner',
    price: 330,
    category: 'Cleaning',
    image: '/assets/floor-cleaner.svg',
    description: 'Fresh everyday floor cleaner suitable for tile, marble, and laminate surfaces with a light scent.',
    stock: 14
  },
  {
    name: 'Ultra Absorbent Towel Twin Pack',
    price: 1050,
    category: 'Paper & Tissues',
    image: '/assets/kitchen-towel.svg',
    description: 'Value twin pack of heavy-duty kitchen towel rolls built for busy kitchens and tough messes.',
    stock: 10
  },
  {
    name: 'Kitchen Cleaning Duo',
    price: 580,
    category: 'Bundles',
    image: '/assets/dish-wash.svg',
    description: 'Handy pair of Dish Wash and Floor Cleaner essentials bundled for simple weekly home upkeep.',
    stock: 0
  },
  {
    name: 'Lemon Fresh Floor Cleaner 1L',
    price: 490,
    category: 'Cleaning',
    image: '/assets/floor-cleaner.svg',
    description: 'Large 1-litre bottle of lemon-scented floor cleaner that tackles daily dirt without sticky residue.',
    stock: 16
  }
];

async function seedDatabase() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('Error: MONGO_URI is not defined in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} products successfully.`);
  } catch (err) {
    console.error('Database seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
