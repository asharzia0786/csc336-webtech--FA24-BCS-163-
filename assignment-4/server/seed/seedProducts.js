const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");

const SEED_PRODUCTS = [
  {
    id: "kitchen-towel",
    name: "Kitchen Towel Roll",
    category: "Kitchen products",
    price: 550,
    image: "assets/kitchen-towel.svg",
    alt: "Kitchen Towel Roll",
    description:
      "This kitchen towel roll is soft, strong and absorbent. It is useful for wiping spills, drying dishes and everyday kitchen cleaning.",
    specs: ["2-ply paper towel", "17 metres per roll", "Unscented"],
  },
  {
    id: "tissue-box",
    name: "Hygiene Tissue Box",
    category: "Paper products",
    price: 500,
    image: "assets/tissue-box.svg",
    alt: "Hygiene Tissue Box",
    description:
      "Soft facial and hygiene tissues packaged in a sturdy box for living rooms, desks, and bedrooms.",
    specs: ["150 2-ply sheets", "Gentle on skin", "Lint-free"],
  },
  {
    id: "toilet-paper",
    name: "Toilet Paper Pack",
    category: "Paper products",
    price: 850,
    image: "assets/toilet-paper.svg",
    alt: "Toilet Paper Pack",
    description:
      "Value multi-roll pack of soft, flushable toilet tissue made for everyday household comfort.",
    specs: ["Pack of 6 rolls", "2-ply embossed sheets", "Quick-dissolve tissue"],
  },
  {
    id: "dish-wash",
    name: "Dish Wash",
    category: "Cleaning supplies",
    price: 280,
    image: "assets/dish-wash.svg",
    alt: "Dish Wash",
    description:
      "Concentrated liquid dish wash that cuts through grease easily while rinsing clean without residue.",
    specs: ["500 ml bottle", "Mild lemon scent", "Tough on grease, gentle on hands"],
  },
  {
    id: "pop-up-tissue",
    name: "Pop-Up Tissue",
    category: "Paper products",
    price: 200,
    image: "assets/pop-up-tissue.svg",
    alt: "Pop-Up Tissue",
    description:
      "Compact single-pull pop-up tissue pack ideal for dining tables, cars, and travel bags.",
    specs: ["100 2-ply pulls", "Compact table size", "Unscented"],
  },
  {
    id: "essentials-bundle",
    name: "Essentials Bundle",
    category: "Value bundles",
    price: 2350,
    image: "assets/essentials-bundle.svg",
    alt: "Essentials Bundle",
    description:
      "Complete household starter bundle combining paper towels, facial tissues, dish wash, and surface basics.",
    specs: ["Includes 5 core items", "Saves 15% over single items", "Monthly family pack"],
  },
  {
    id: "roll-bundle",
    name: "Just the Roll Bundle",
    category: "Value bundles",
    price: 2400,
    image: "assets/roll-bundle.svg",
    alt: "Just the Roll Bundle",
    description:
      "Bulk roll bundle built for busy kitchens and households that go through paper rolls quickly.",
    specs: ["6 kitchen rolls + 6 bath rolls", "2-ply absorbent paper", "Bulk value savings"],
  },
  {
    id: "floor-cleaner",
    name: "Floor Cleaner",
    category: "Cleaning supplies",
    price: 330,
    image: "assets/floor-cleaner.svg",
    alt: "Floor Cleaner",
    description:
      "Low-foam floor cleaner formulated for tile, marble, and sealed wood floors with a fresh clean finish.",
    specs: ["1 litre bottle", "Streak-free formula", "Safe for marble and tile"],
  },
];

async function seed() {
  await connectDB(process.env.MONGO_URI);

  for (const product of SEED_PRODUCTS) {
    await Product.findOneAndUpdate(
      { id: product.id },
      { $set: product },
      { upsert: true, new: true, runValidators: true }
    );
  }

  console.log(`Seeded ${SEED_PRODUCTS.length} products into MongoDB.`);
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
