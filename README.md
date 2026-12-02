# Store Checkout Web

A responsive React storefront and checkout flow for a PIX payment API. Customers can browse products, create an account or sign in, create a checkout, scan or copy a PIX code, and view the payment result.

## Features

- Product catalog loaded from the API.
- Single-product cart with adjustable quantity.
- Customer registration and login.
- Authenticated checkout flow.
- PIX QR code display and copy-and-paste payment code.
- Automatic payment status refresh while waiting for payment.
- Payment approval and rejection simulation controls in development builds only.
- Payment confirmation and rejection screens.
- Responsive layouts for desktop and mobile.

## Tech stack

- React 19
- TypeScript
- Vite 8
- React Router
- Tailwind CSS 4
- `qrcode.react` for QR code rendering
- Oxlint

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- pnpm
- A running Store Checkout API

## Getting started

Install the dependencies:

```bash
pnpm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Configure the API base URL in `.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

Start the development server:

```bash
pnpm dev
```

Vite prints the frontend URL in the terminal, usually `http://localhost:5173`.

The frontend requires the Store Checkout API to be running. See the [API repository README](https://github.com/LuisFernando12/store-checkout/blob/main/README.md) for backend setup instructions.

## Configuration

The application uses the following environment variable:

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL used by the frontend to communicate with the API, including any path prefix such as `/api`. |

Example:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

In development, Vite forwards requests made to `/api` to the configured API URL.

In production, the client requests the configured API URL directly. If the API is hosted on a different origin, it must allow requests from the frontend origin.

Vite environment variables are included in the generated client bundle. Do not store secrets in them.

## Available scripts

```bash
pnpm dev       # Start the Vite development server
pnpm build     # Type-check and create a production build in dist/
pnpm preview   # Serve the production build locally
pnpm lint      # Run Oxlint
```

To create and preview a production build:

```bash
pnpm build
pnpm preview
```

The preview server serves the built frontend. The API must remain available at the configured base URL.

## Application routes

| Route | Screen | Behavior |
| --- | --- | --- |
| `/` | Products and cart | Loads the product catalog and allows the customer to select a product and quantity. |
| `/login` | Sign in | Authenticates the customer and creates an order and PIX payment. |
| `/register` | Create account | Registers a customer and redirects to the login screen. |
| `/payment` | PIX payment | Displays the QR code, payment code, and order summary. Automatically refreshes the order status while awaiting payment. |
| `/rejection` | Payment not completed | Displays the rejected payment state and allows navigation back to the existing PIX payment or the cart. |
| `/confirmation` | Payment confirmed | Displays the order reference and amount after payment approval. |

## API integration

The frontend communicates with the Store Checkout API through a typed HTTP client.

The following endpoints are used:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/product` | Load the product catalog. |
| `POST` | `/user` | Register a customer. |
| `POST` | `/auth/login` | Authenticate the customer and obtain an access token. |
| `POST` | `/checkout` | Create an order and request a PIX payment. |
| `GET` | `/order/:id` | Refresh the current order status. |
| `POST` | `/checkout/simulate-approve/:paymentId` | Simulate payment approval in development. |
| `POST` | `/checkout/simulate-decline/:paymentId` | Simulate payment rejection in development. |

Authenticated requests include the access token in the `Authorization: Bearer <token>` header.

The payment screen periodically checks the order status through the API while waiting for payment.

API errors are handled by the frontend and displayed in the relevant screens.

## Checkout behavior

- The cart supports one product per order, with an adjustable quantity.
- Registration and authentication are separate steps. After registration, the customer is redirected to the login screen.
- After successful authentication, the application creates the checkout and requests a PIX payment.
- The QR code is generated from the PIX code returned by the API.
- Payment status is periodically refreshed while the customer is on the payment screen.
- Payment simulation controls are available only in development builds.
- After a payment rejection, the customer can return to the existing PIX screen or go back to the cart.
- Payment retry for an existing order is not implemented. Starting a new checkout creates a new order and payment.
- Checkout state, including the access token and payment response, is kept in React context in memory. It is not persisted in local storage.

## Project structure

```text
src/
├── components/       Shared header, progress, cart, product, and order summary UI
├── context/          Checkout state and API-backed actions
├── pages/            Cart, login, registration, PIX, rejection, and confirmation screens
├── services/
│   └── api.ts        Typed HTTP client for the checkout API
├── App.tsx           Application routes and shared checkout layout
├── main.tsx          Application entry point
└── index.css         Tailwind import and project design tokens
```
