import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { api } from "../services/api";
import type { CheckoutResponse, OrderStatus, Product } from "../services/api";
import type { CheckoutContextValue } from "./checkout-context-core";
import { CheckoutContext } from "./checkout-context-core";

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [checkout, setCheckout] = useState<CheckoutResponse | null>(null);
  const [paymentRejected, setPaymentRejected] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .products()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch((cause: unknown) => {
        if (active)
          setProductError(
            cause instanceof Error
              ? cause.message
              : "Não foi possível carregar os produtos.",
          );
      })
      .finally(() => {
        if (active) setLoadingProducts(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const subtotal = useMemo(
    () => (selectedProduct ? Number(selectedProduct.price) * quantity : 0),
    [selectedProduct, quantity],
  );

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedProduct) return false;
    setBusy(true);
    setError("");
    try {
      const session = await api.login(email, password);
      setAccessToken(session.accessToken);
      const result = await api.checkout(
        session.accessToken,
        selectedProduct.id,
        quantity,
      );
      setCheckout(result);
      setPaymentRejected(false);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível entrar e criar o pedido.",
      );
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedProduct) return false;
    setBusy(true);
    setError("");
    try {
      await api.createUser(name.trim(), email.trim(), password);
      setEmail(email.trim());
      setPassword("");
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível criar sua conta.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function approvePayment() {
    if (!checkout) return false;
    setBusy(true);
    setError("");
    try {
      await api.approvePayment(accessToken, checkout.payment.id);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível confirmar o pagamento.",
      );
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function declinePayment() {
    if (!checkout) return false;
    setBusy(true);
    setError("");
    try {
      await api.declinePayment(accessToken, checkout.payment.id);
      setPaymentRejected(true);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível rejeitar o pagamento.",
      );
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function retryCheckout() {
    if (!selectedProduct || !accessToken) return false;
    setBusy(true);
    setError("");
    try {
      const result = await api.checkout(accessToken, selectedProduct.id, quantity);
      setCheckout(result);
      setPaymentRejected(false);
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível gerar um novo PIX.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  const currentOrderId = checkout?.order.id;
  const refreshOrderStatus = useCallback(async (): Promise<OrderStatus | null> => {
    if (!currentOrderId || !accessToken) return null;
    const latestOrder = await api.orderStatus(accessToken, currentOrderId);
    setCheckout((current) => current?.order.id === currentOrderId
      ? { ...current, order: { ...current.order, orderStatus: latestOrder.orderStatus } }
      : current);
    return latestOrder.orderStatus;
  }, [accessToken, currentOrderId]);

  async function copyPixCode() {
    if (!checkout?.payment.pixCode) return;
    try {
      await navigator.clipboard.writeText(checkout.payment.pixCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError(
        "Não foi possível copiar automaticamente. Selecione e copie o código PIX.",
      );
    }
  }

  function resetCheckout() {
    setSelectedProduct(null);
    setQuantity(1);
    setPassword("");
    setAccessToken("");
    setCheckout(null);
    setPaymentRejected(false);
    setError("");
  }

  const value: CheckoutContextValue = {
    products,
    loadingProducts,
    productError,
    selectedProduct,
    quantity,
    subtotal,
    name,
    email,
    password,
    checkout,
    paymentRejected,
    busy,
    error,
    copied,
    selectProduct: (product) => {
      setSelectedProduct(product);
      setQuantity(1);
      setError("");
    },
    setQuantity: (nextQuantity) => setQuantity(Math.max(1, nextQuantity)),
    setEmail,
    setName,
    setPassword,
    clearError: () => setError(""),
    login,
    register,
    setPaymentRejected,
    approvePayment,
    declinePayment,
    retryCheckout,
    refreshOrderStatus,
    copyPixCode,
    resetCheckout,
  };

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}
