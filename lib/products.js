import { promises as fs } from 'fs';
import path from 'path';

const productsPath = path.join(process.cwd(), 'data', 'products.json');

export async function getProducts() {
  try {
    const data = await fs.readFile(productsPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading products:', error);
    return [];
  }
}

export async function getProductById(id) {
  try {
    const products = await getProducts();
    return products.find(p => p.id === id) || null;
  } catch (error) {
    console.error('Error getting product:', error);
    return null;
  }
}

export async function addProduct(product) {
  try {
    const products = await getProducts();
    const newId = String(Math.max(...products.map(p => parseInt(p.id))) + 1);
    const newProduct = {
      id: newId,
      ...product
    };
    
    products.push(newProduct);
    await fs.writeFile(productsPath, JSON.stringify(products, null, 2));
    return newProduct;
  } catch (error) {
    console.error('Error adding product:', error);
    throw new Error('Failed to add product');
  }
}
