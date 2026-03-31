// Please don't change the pre-written code
// Import the necessary modules here

import ProductModel from '../models/product.model.js';
const model = new ProductModel();

export default class ProductController {
  getProducts = (req, res) => {
  let products = model.fetchProducts();
  res.render("product" , { products });
  };
}
