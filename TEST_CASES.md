# Toolshop test cases

Site: https://practicesoftwaretesting.com
API: https://api.practicesoftwaretesting.com

- **Automated:** all 35 test cases (27 UI, 8 API). UI cases run in Chromium, Firefox and WebKit.
- **Test data:** see `test-data/`. Product names and prices are read from the site during the test, because the data can reset.

Priority: **High** = blocks buying or logging in, **Medium** = important feature, **Low** = small check.

## Login (`tests/ui/login.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| LOGIN-01 | customer can log in with valid credentials | 1. Open the login page<br>2. Enter the demo customer's email and password<br>3. Click Login | The account page opens with the title "My account" | High |
| LOGIN-02 | login fails with invalid credentials | 1. Open the login page<br>2. Enter an unknown email and a wrong password<br>3. Click Login | "Invalid email or password" is shown and the login page stays open | High |
| LOGIN-03 | empty login form shows required field errors | 1. Open the login page<br>2. Click Login without typing anything | "Email is required" and "Password is required" are shown | Medium |
| LOGIN-04 | badly formed email shows an error | 1. Open the login page<br>2. Enter "not-an-email" and a password<br>3. Click Login | "Email format is invalid" is shown | Medium |
| LOGIN-05 | customer can log out | 1. Log in as the demo customer<br>2. Choose Sign out in the user menu<br>3. Open the account page | The "Sign in" link is back, and the account page leads to the login page | High |

## Search (`tests/ui/search.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| SEARCH-01 | search shows only matching products | 1. Open the home page<br>2. Read the first product's name<br>3. Search for that name | At least one product is shown, and every product shown contains that name | High |
| SEARCH-02 | search for an unknown product shows a message | 1. Open the home page<br>2. Search for "zzzz-no-such-product" | "There are no products found." is shown and the list is empty | Medium |
| SEARCH-03 | reset clears the search and shows products again | 1. Search for an unknown product<br>2. Click the reset (X) button | The search caption disappears and products are shown again | Medium |
| SEARCH-04 | search ignores upper and lower case | 1. Open the home page<br>2. Search for the first product's name in lower case | That product is in the results | Low |

## Product list (`tests/ui/product-list.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| LIST-01 | products can be sorted by price, low to high | 1. Open the home page<br>2. Choose "Price (Low - High)" | Prices go from lowest to highest | Medium |
| LIST-02 | products can be sorted by price, high to low | 1. Open the home page<br>2. Choose "Price (High - Low)" | Prices go from highest to lowest | Medium |
| LIST-03 | category filter shows only products of that category | 1. Open the home page<br>2. Tick the "Pliers" category<br>3. Open every product shown | Every product page shows the category "Pliers" | Medium |
| LIST-04 | products can be sorted by name, A to Z | 1. Open the home page<br>2. Choose "Name (A - Z)" | Names are in alphabetical order | Low |
| LIST-05 | product page shows the same price as the list | 1. Open the home page<br>2. Read the first product's price<br>3. Open that product | Both prices are the same | Medium |

## Cart (`tests/ui/cart.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| CART-01 | cart shows the added product and the correct total | 1. Open the first product in stock<br>2. Add 2 to the cart<br>3. Open the cart | The name and quantity are correct, and line price and total are price × 2 | High |
| CART-02 | changing the quantity updates the total | 1. Add 1 product and open the cart<br>2. Change the quantity to 3 | The total is price × 3 and the cart icon shows 3 | High |
| CART-03 | removing the only product empties the cart | 1. Add 1 product and open the cart<br>2. Click the remove button | "The cart is empty." is shown and the product is gone | High |

## Checkout (`tests/ui/checkout.spec.js`)

Precondition for all: one product is in the cart and the sign-in step is open.

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| CHECKOUT-01 | customer can place an order | 1. Log in as the demo customer<br>2. Fill in the address<br>3. Pay with Cash on Delivery<br>4. Confirm the order | "Payment was successful" is shown, then an invoice number like INV-123 | High |
| CHECKOUT-02 | guest can place an order | 1. Continue as guest<br>2. Fill in the address<br>3. Pay with Cash on Delivery<br>4. Confirm the order | "Payment was successful" is shown, then an invoice number like INV-123 | High |
| CHECKOUT-03 | payment is blocked until the address is filled in | 1. Continue as guest<br>2. Look at the proceed button<br>3. Fill in the address | The button is disabled at first and enabled after the address is filled in | Medium |
| CHECKOUT-04 | order cannot be confirmed without a payment method | 1. Go to the payment step as guest<br>2. Look at the Confirm button<br>3. Choose Cash on Delivery | The button is disabled at first and enabled after choosing | Medium |

## Registration (`tests/ui/register.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| REGISTER-01 | valid registration is sent and opens the login page | 1. Open the registration page<br>2. Fill in valid data<br>3. Click Register | The correct data is sent and the login page opens. The server answer is mocked, so no real account is created | High |
| REGISTER-02 | registration with an existing email shows an error | 1. Open the registration page<br>2. Fill in valid data with the demo customer's email<br>3. Click Register | "A customer with this email address already exists." is shown | Medium |
| REGISTER-03 | empty registration form shows required field errors | 1. Open the registration page<br>2. Click Register without typing anything | Errors for first name, email and password are shown | Medium |

## Contact (`tests/ui/contact.spec.js`)

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| CONTACT-01 | visitor can send a contact message | 1. Open the contact page<br>2. Fill in all fields with a message of at least 50 characters<br>3. Click Send | "Thanks for your message! We will contact you shortly." is shown | Medium |
| CONTACT-02 | too short contact message shows an error | 1. Open the contact page<br>2. Fill in all fields with the message "Too short"<br>3. Click Send | "Message must be minimal 50 characters" is shown and no success message appears | Low |
| CONTACT-03 | no success message is shown when the server fails | 1. Mock the server so it answers with status 500<br>2. Send a valid message | No success message is shown | Medium |

## API: products (`tests/api/products.spec.js`)

| ID | Test case | Request | Expected result | Priority |
|---|---|---|---|---|
| API-01 | product list returns products with the expected fields | `GET /products` | 200, and every product has an id, a name and a numeric price | High |
| API-02 | one product has the same details as in the list | `GET /products/{id}` | 200, with the same id, name and price as in the list | Medium |
| API-03 | search returns only matching products | `GET /products/search?q={name}` | 200, and every result contains the name | Medium |
| API-04 | unknown product returns 404 | `GET /products/does-not-exist` | 404 with "Requested item not found" | Low |

## API: users (`tests/api/users.spec.js`)

| ID | Test case | Request | Expected result | Priority |
|---|---|---|---|---|
| API-05 | login returns a token that opens the profile | `POST /users/login`, then `GET /users/me` with the token | 200 for both, and the profile has the customer's email | High |
| API-06 | login with invalid credentials returns 401 | `POST /users/login` | 401 with "Unauthorized" | High |
| API-07 | profile without a token returns 401 | `GET /users/me` | 401 | High |

## API: brands (`tests/api/brands.spec.js`)

| ID | Test case | Request | Expected result | Priority |
|---|---|---|---|---|
| API-08 | brand list returns brands with the expected fields | `GET /brands` | 200, and every brand has an id and a name | Low |
