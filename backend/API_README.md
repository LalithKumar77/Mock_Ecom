# Mock E-Com Cart — Backend API & Postman Guide

This document explains how to run and test the backend APIs in Postman (or curl). It shows the request method, URL, headers, example body, and expected responses for each endpoint implemented in the project.

Base URL (local)
- http://localhost:3000

Postman tip
- Create an environment variable `baseUrl` = `http://localhost:3000` and use `{{baseUrl}}` in the requests.

Prerequisites
- Node + npm installed
- MongoDB accessible and `MONGO_URI` set in `.env` inside `backend/`.
- From `d:\MockE-ComCart\backend`:
  - npm install
  - npm run dev

Common headers
- Content-Type: application/json

Auth notes
- The project supports cookie-based auth (login sets `accessToken` and `refreshToken` cookies). If you use auth endpoints, Postman will store cookies automatically if the Cookie Jar is enabled.
- Cart ownership: when authenticated the server links cart to `userId` in token; otherwise it uses the guest owner `default`.

Endpoints

1) GET /api/products
- Purpose: return seeded mock products. Each product includes a public `id` (productId), `name`, and `price`.
- Request:
  - Method: GET
  - URL: {{baseUrl}}/api/products
- Response (200):
  ```json
  [
    { "id": "HHUhp", "name": "Vibe Hoodie", "price": 3339.17 },
    { "id": "...", "name": "Vibe T-Shirt", "price": 1669.17 }
  ]
  ```
- Postman test snippet (save first id):
  ```javascript
  pm.environment.set('firstProductId', pm.response.json()[0].id);
  ```

2) POST /api/cart
- Purpose: add product to the stored cart for the current owner (guest or logged-in user). Repeated adds merge quantity.
- Request:
  - Method: POST
  - URL: {{baseUrl}}/api/cart
  - Headers: Content-Type: application/json
  - Body (JSON):
    ```json
    { "productId": "HHUhp", "qty": 2 }
    ```
- Response (201):
  ```json
  { "items": [ { "productId":"HHUhp","name":"Vibe Hoodie","price":3339.17,"qty":2 } ], "total": 6678.34 }
  ```

3) GET /api/cart
- Purpose: fetch the stored cart for the current owner and computed total. Duplicate product entries are merged automatically.
- Request:
  - Method: GET
  - URL: {{baseUrl}}/api/cart
- Response (200):
  ```json
  { "items": [ { "productId":"HHUhp","name":"Vibe Hoodie","price":3339.17,"qty":5 } ], "total": 16695.85 }
  ```

4) DELETE /api/cart/:id
- Purpose: remove an item from the stored cart. Current implementation expects the product's public `productId` in the URL (for example: `HHUhp`). If you'd prefer deletion by subdocument `_id`, see notes below.
- Request:
  - Method: DELETE
  - URL: {{baseUrl}}/api/cart/HHUhp
- Response (200): updated cart and total.

5) POST /api/cart/checkout (and alias suggestion)
- Purpose: generate a mock receipt (total, timestamp, items) and clear the stored cart for the owner.
- Current endpoint implemented: POST /api/cart/checkout
- Assignment endpoint recommended: POST /api/checkout — you can add a route alias if desired. (See follow-ups below.)
- Behavior:
  - Accepts a required body `cartItems` (array of objects { productId, qty }).
  - Resolves `productId` against the products collection and uses stored `price`/`name` for the receipt.
  - Validates product existence and positive qty.
  - Returns the receipt and clears the stored cart for that owner.
- Request:
  - Method: POST
  - URL: {{baseUrl}}/api/cart/checkout
  - Headers: Content-Type: application/json
  - Body (JSON):
    ```json
    {
      "cartItems": [
        { "productId": "HHUhp", "qty": 2 },
        { "productId": "<anotherId>", "qty": 1 }
      ]
    }
    ```
- Example response (200):
  ```json
  {
    "receipt": {
      "total": 6678.34,
      "timestamp": "2025-11-06T12:34:56.789Z",
      "items": [ { "name":"Vibe Hoodie","price":3339.17,"qty":2 } ]
    }
  }
  ```
- Errors:
  - 400: invalid/missing `cartItems` or non-positive qty
  - 404: some `productId` not found { missing: [ ... ] }

Quick Postman Test for checkout (example)
- Save product id from GET /api/products as `product1`.
- POST /api/cart/checkout with body below and put this test in Tests tab to assert total:
  Body:
  ```json
  { "cartItems": [ { "productId": "{{product1}}", "qty": 2 } ] }
  ```
  Tests tab snippet:
  ```javascript
  pm.test('status 200', () => pm.response.to.have.status(200));
  const r = pm.response.json().receipt;
  pm.test('items present', () => pm.expect(r.items.length).to.be.above(0));
  pm.test('total positive', () => pm.expect(r.total).to.be.above(0));
  ```

Curl equivalents
- GET products:
  curl {{baseUrl}}/api/products
- Add to cart:
  curl -X POST {{baseUrl}}/api/cart -H "Content-Type: application/json" -d '{"productId":"HHUhp","qty":2}'
- Get cart:
  curl {{baseUrl}}/api/cart
- Delete item:
  curl -X DELETE {{baseUrl}}/api/cart/HHUhp
- Checkout:
  curl -X POST {{baseUrl}}/api/cart/checkout -H "Content-Type: application/json" -d '{"cartItems":[{"productId":"HHUhp","qty":2}]}'

Notes & recommended small changes
- Alias endpoint: Add `POST /api/checkout` that delegates to the same controller to match assignment wording.
- Stored-cart checkout: Currently `checkout` requires `cartItems` in the body. For UX you may allow an empty body to use the stored cart directly; I can implement that.
- DELETE behavior: we accept `productId` in URL to delete; optionally accept subdocument `_id` too.
- Merge-on-login: to preserve guest cart across login you can implement merging guest cart into user cart in `authController.loginHandler`.
- Formatting: totals are returned as raw numbers; format to two decimals in the frontend or server if needed.

6) PATCH /api/cart/:id — Update item quantity
- Purpose: increment or decrement the quantity of an item in the stored cart.
- Request:
  - Method: PATCH
  - URL: {{baseUrl}}/api/cart/:id
  - URL param `:id` is the product's public `productId` (e.g., `HHUhp`)
  - Headers: Content-Type: application/json
  - Body (JSON) — must include `action`:
    - Increment by 1:
      ```json
      { "action": "increment" }
      ```
    - Decrement by 1 (minimum qty is 1):
      ```json
      { "action": "decrement" }
      ```
- Example response (200):
  ```json
  { "items": [ { "productId":"HHUhp","name":"Vibe Hoodie","price":3339.17,"qty":3 } ], "total": 10017.51 }
  ```
- Errors:
  - 400: missing `productId`, missing `action`, or invalid action value
  - 404: cart not found or item not found in cart

- Curl examples:
  - Increment:
    ```bash
    curl -X PATCH http://localhost:3000/api/cart/HHUhp -H "Content-Type: application/json" -d '{"action":"increment"}'
    ```
  - Decrement:
    ```bash
    curl -X PATCH http://localhost:3000/api/cart/HHUhp -H "Content-Type: application/json" -d '{"action":"decrement"}'
    ```

- Notes:
  - Decrement stops at qty = 1 (item is not removed). To remove the item, use DELETE /api/cart/:id.
  - This endpoint only accepts `action: "increment"` or `action: "decrement"`. Direct quantity setting is not supported.

Where to go next
- I can (pick one):
  - add `POST /api/checkout` alias and allow empty-body stored-cart checkout (recommended),
  - make DELETE accept either `productId` or item `_id`,
  - create a Postman collection JSON for immediate import.

If you want any of those done now, tell me which and I'll implement it and update this README accordingly.

---
Backend folder: `d:\MockE-ComCart\backend`


