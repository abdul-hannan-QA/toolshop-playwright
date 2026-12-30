import { test, expect } from '../../fixtures/test.js';
import { customer, unknownUser } from '../../test-data/users.js';

test('login returns a token that opens the profile', async ({ usersApi }) => {
  const loginResponse = await usersApi.login(customer);
  expect(loginResponse.status()).toBe(200);
  const { access_token: token } = await loginResponse.json();

  const profileResponse = await usersApi.getProfile(token);

  expect(profileResponse.status()).toBe(200);
  expect(await profileResponse.json()).toMatchObject({ email: customer.email });
});

test('login with invalid credentials returns 401', async ({ usersApi }) => {
  const response = await usersApi.login(unknownUser);

  expect(response.status()).toBe(401);
  expect(await response.json()).toEqual({ error: 'Unauthorized' });
});

test('profile without a token returns 401', async ({ usersApi }) => {
  const response = await usersApi.getProfile();

  expect(response.status()).toBe(401);
});
