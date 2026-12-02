import { useContext } from "react";
import { CheckoutContext } from "./checkout-context-core";

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) throw new Error("useCheckout must be used within CheckoutProvider");
  return context;
}
