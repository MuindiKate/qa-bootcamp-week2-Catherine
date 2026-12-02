import { test, expect } from '@playwright/test';
import { API } from './helpers/cart-api';

test.use({ extraHTTPHeaders: { Accept: 'application/json' } });

test('GET /products returns products with a name and price', async ({ request }) => {
  const response = await request.get(`${API}/products`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.data), 'data should be a list of products').toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(typeof product.name).toBe('string');
    expect(product.name.trim()).not.toBe('');
    expect(typeof product.price).toBe('number');
    expect(product.price).toBeGreaterThanOrEqual(0);
  }
});