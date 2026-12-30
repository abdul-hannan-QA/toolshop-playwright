// @ts-check

/** Calls to the /users part of the API. */
export class UsersApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  /**
   * Log in. A successful response contains an access token.
   * @param {import('../test-data/users.js').User} user
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async login(user) {
    return this.request.post('/users/login', {
      data: { email: user.email, password: user.password },
    });
  }

  /**
   * Get the profile of the logged-in user.
   * @param {string} [token] Leave out to call the API without logging in
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async getProfile(token) {
    return this.request.get('/users/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  }
}
