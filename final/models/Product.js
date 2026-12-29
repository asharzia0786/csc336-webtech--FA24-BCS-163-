const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative']
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: ['Paper & Tissues', 'Cleaning', 'Bundles'],
        message: 'Category must be Paper & Tissues, Cleaning, or Bundles'
      }
    },
    image: {
      type: String,
      trim: true,
      default: '/assets/essentials-bundle.svg'
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    stock: {
      type: Number,
      min: [0, 'Stock cannot be negative'],
      default: 10
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);
