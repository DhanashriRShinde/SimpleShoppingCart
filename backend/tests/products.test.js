const request = require('supertest');
const app = require('../server');

describe('Products API', () => {
  test('GET /api/products should return array of products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('GET /api/products should return products with required fields', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    const products = response.body;
    
    products.forEach(product => {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('imageUrl');
      
      expect(typeof product.id).toBe('number');
      expect(typeof product.name).toBe('string');
      expect(typeof product.price).toBe('number');
      expect(typeof product.imageUrl).toBe('string');
      
      expect(product.name.length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0);
      expect(product.imageUrl.length).toBeGreaterThan(0);
    });
  });

  test('GET /api/products should return unique product IDs', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    const products = response.body;
    const ids = products.map(product => product.id);
    const uniqueIds = [...new Set(ids)];
    
    expect(ids.length).toBe(uniqueIds.length);
  });

  test('GET /api/products should return at least 5 products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(response.body.length).toBeGreaterThanOrEqual(5);
  });
});
