import { test, expect, request } from '@playwright/test';

test('Create Learning Instance API', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://api-url'
  });

  // Login
  const loginRes = await apiContext.post('/auth/login', {
    data: {
      username: 'your-username',
      password: 'your-password'
    }
  });

  expect(loginRes.status()).toBe(200);
  const token = (await loginRes.json()).token;

  // Create Learning Instance
  const createRes = await apiContext.post('/learning-instance', {
    headers: {
      Authorization: `Bearer ${token}`
    },
    data: {
      name: 'AI Instance',
      type: 'AI'
    }
  });

  expect(createRes.status()).toBe(201);

  const body = await createRes.json();

  // Field-level assertions
  expect(body).toHaveProperty('id');
  expect(body.name).toBe('AI Instance');
  expect(body.status).toBe('ACTIVE');
});
