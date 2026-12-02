export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface LoginResponse {
  accessToken: string;
  expiresAt: string;
}

export type OrderStatus = "PENDING" | "PAID" | "REJECTED";

export interface OrderStatusResponse {
  id: string;
  orderStatus: OrderStatus;
}

export interface CheckoutResponse {
  order: {
    id: string;
    orderStatus: string;
    amount: number | string;
    product?: Product;
    quantityProduct: number;
  };
  payment: {
    id: string;
    paymentStatus: string;
    amount: number | string;
    pixCode: string;
  };
}

const CONFIGURED_API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, "");

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!CONFIGURED_API_BASE_URL) {
    throw new Error(
      "VITE_API_BASE_URL is not configured. Set it in your local environment file before using the API.",
    );
  }

  const apiBaseUrl = import.meta.env.DEV ? "/api" : CONFIGURED_API_BASE_URL;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = "Não foi possível concluir a solicitação.";
    try {
      const body = (await response.json()) as { message?: string | string[] };
      if (Array.isArray(body.message)) message = body.message.join(" ");
      else if (body.message) message = body.message;
    } catch (error) {
        console.log("Error parsing JSON response:", error);
    }
    throw new Error(message);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const api = {
  products: () => request<Product[]>("/product"),
  createUser: (name: string, email: string, password: string) =>
    request<unknown>("/user", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email: string, password: string) =>
    request<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  checkout: (token: string, productId: string, quantityProduct: number) =>
    request<CheckoutResponse>("/checkout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ productId, quantityProduct }),
    }),
  orderStatus: (token: string, orderId: string) =>
    request<OrderStatusResponse>(`/order/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  approvePayment: (token: string, paymentId: string) =>
    request<void>(`/checkout/simulate-approve/${paymentId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }),
  declinePayment: (token: string, paymentId: string) =>
    request<void>(`/checkout/simulate-decline/${paymentId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }),
};
