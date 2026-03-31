import{ products }from '../assets/products.js';

export default class ProductModel {
  fetchProducts() {
    // Simply return the array of products imported from the file
    return products;
  }
}