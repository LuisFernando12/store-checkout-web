# Store Checkout Web

A responsive React storefront and checkout flow for a PIX payment API. Customers can browse products, create an account or sign in, create a checkout, scan or copy a PIX code, and view the payment result.

## Features

- Product catalog loaded from the API.
- Single-product cart with adjustable quantity. The current checkout API accepts one product per order.
- Account registration and login.
- Authenticated order and PIX payment creation.
- PIX QR code display and copy-and-paste payment code.
- Automatic payment status refresh while the customer waits for payment.
- Payment approval and rejection simulation controls in development builds only.
- Payment confirmation and rejection pages.
- Responsive layouts for desktop and mobile.

## Tech stack

- React 19 and TypeScript
- Vite 8
- React Router
- Tailwind CSS 4
- `qrcode.react` for PIX QR code rendering
- Oxlint

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by the installed Vite version)
- pnpm
- A running Store Checkout API and its base URL configured through `VITE_API_BASE_URL`

## Run the frontend

From the project directory, create a local environment file and configure the API URL:

```bash
pnpm install
cp .env.example .env.local
```

Edit `.env.local` and set `VITE_API_BASE_URL` to the API origin and prefix, for example `http://localhost:3000/api`. Then start Vite:

```bash
pnpm dev
```

Vite prints the frontend URL in the terminal, usually `http://localhost:5173`. In development, the browser sends requests to the same-origin `/api` path and Vite forwards them to the host and path configured in `VITE_API_BASE_URL`. The API host is not hard-coded in the Vite configuration. Restart Vite after changing `.env.local`.

## Run the API

The frontend expects the Store Checkout API to be available separately. If you have the API repository beside this one in the workspace, start it in another terminal:

```bash
cd ../store-checkout
cp .env.example .env
```

Configure the API's database, JWT, and payment gateway values in `.env`. The checkout API requires a reachable Juntos Se Faz-compatible gateway to create or simulate PIX payments. Then start the API and PostgreSQL with Docker Compose:

```bash
docker compose up --build -d
```

The API is available at `http://localhost:3000`; Swagger UI is at `http://localhost:3000/api/docs`. Check the API repository's README for its full environment variable list and development options.

The catalog is populated by the API. If it is empty, create products through the API's `POST /api/product` endpoint (also available in Swagger) before trying the checkout flow.

## Configuration

The API client requires `VITE_API_BASE_URL`; it has no default. Set it to the full API base URL, including any path prefix such as `/api`.

For a local API, configure `.env.local` like this:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

For another environment, use its API URL instead. In production, the client requests that configured URL directly, so the API must permit browser requests from the frontend origin when it is cross-origin. Set `VITE_API_BASE_URL` in the production build environment; Vite variables are included in the generated client bundle, so do not put secrets in them. If the variable is missing, API requests show a configuration error instead of silently using a fallback host.

## Available scripts

```bash
pnpm dev       # Start the Vite development server
pnpm build     # Type-check and create a production build in dist/
pnpm preview   # Serve the production build locally
pnpm lint      # Run Oxlint
```

To preview the production build:

```bash
pnpm build
pnpm preview
```

The preview server serves the built frontend; the API must still be available at the configured API base URL.

## Checkout flow and routes

| Route | Screen | Behavior |
| --- | --- | --- |
| `/` | Products and cart | Loads products and lets the customer select one product and quantity. |
| `/login` | Sign in | Authenticates the customer and creates an order and PIX payment. |
| `/register` | Create account | Creates an account, then redirects to sign in. Registration does not sign the customer in or create an order automatically. |
| `/payment` | PIX payment | Displays the QR code, payment code, and order summary, and refreshes the order status automatically while awaiting payment. |
| `/rejection` | Payment not completed | Explains a rejected payment and offers navigation back to the PIX or cart. |
| `/confirmation` | Payment confirmed | Shows the order reference and amount after approval. |

The checkout state (cart, access token, and payment response) is kept in React context in memory. Reloading or opening a checkout route in a new tab clears that state and redirects to the product list where required.

## API endpoints used

The client calls these routes under the `/api` prefix:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/product` | Load the catalog. |
| `POST` | `/user` | Register a customer. |
| `POST` | `/auth/login` | Obtain a bearer access token. |
| `POST` | `/checkout` | Create an order and request a PIX payment. |
| `GET` | `/order/:id` | Refresh the current order status on the payment screen. |
| `POST` | `/checkout/simulate-approve/:paymentId` | Simulate approval from the payment screen in development. |
| `POST` | `/checkout/simulate-decline/:paymentId` | Simulate rejection from the payment screen in development. |

Checkout and simulation requests include the access token in the `Authorization: Bearer <token>` header. API errors are displayed in the relevant screen.

## Development notes

- Payment simulation buttons are gated by Vite's `import.meta.env.DEV` flag and are omitted from production builds.
- The API creates a payment code through its configured gateway. The QR code renders the returned PIX code; it is not a placeholder.
- After a simulated rejection, the payment status is rejected by the API. A new payment attempt should use a new checkout/payment rather than approve the rejected payment again.
- The frontend does not persist customer credentials or checkout state in local storage.

## Project structure

```text
src/
├── components/       Shared header, progress, cart, product, and order summary UI
├── context/          Checkout state and API-backed actions
├── pages/            Cart, login, registration, PIX, rejection, and confirmation screens
├── services/api.ts   Typed HTTP client for the checkout API
├── App.tsx           Routes and shared checkout layout
└── index.css         Tailwind import and project design tokens
```
