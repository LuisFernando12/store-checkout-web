import { createContext } from "react";
import type { FormEvent } from "react";
import type { CheckoutResponse, OrderStatus, Product } from "../services/api";

export interface CheckoutContextValue {
  products: Product[];
  loadingProducts: boolean;
  productError: string;
  selectedProduct: Product | null;
  quantity: number;
  subtotal: number;
  name: string;
  email: string;
  password: string;
  checkout: CheckoutResponse | null;
  paymentRejected: boolean;
  busy: boolean;
  error: string;
  copied: boolean;
  selectProduct: (product: Product) => void;
  setQuantity: (quantity: number) => void;
  setEmail: (email: string) => void;
  setName: (name: string) => void;
  setPassword: (password: string) => void;
  setPaymentRejected: (rejected: boolean) => void;
  clearError: () => void;
  login: (event: FormEvent<HTMLFormElement>) => Promise<boolean>;
  register: (event: FormEvent<HTMLFormElement>) => Promise<boolean>;
  approvePayment: () => Promise<boolean>;
  declinePayment: () => Promise<boolean>;
  retryCheckout: () => Promise<boolean>;
  refreshOrderStatus: () => Promise<OrderStatus | null>;
  copyPixCode: () => Promise<void>;
  resetCheckout: () => void;
}

export const CheckoutContext = createContext<CheckoutContextValue | null>(null);
