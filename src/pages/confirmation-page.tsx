import { Navigate, useNavigate } from "react-router";
import { useCheckout } from "../context/use-checkout";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

export function ConfirmationPage() {
  const navigate = useNavigate();
  const { checkout, resetCheckout } = useCheckout();
  if (!checkout) return <Navigate to="/" replace />;

  function backToStore() {
    resetCheckout();
    navigate("/");
  }

  return (
    <section className="mx-auto w-[min(560px,100%)] rounded-card border border-line bg-paper p-10 text-center max-[520px]:p-[30px_20px]">
      <div
        className="mx-auto mb-4.5 grid size-14.5 place-items-center rounded-full bg-accent-soft text-[27px] font-bold text-accent"
        aria-hidden="true"
      >
        ✓
      </div>
      <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
        Tudo certo
      </p>
      <h2 className="mt-2.25 mb-2.25 font-display text-2xl font-bold tracking-[-.03em]">
        Pagamento confirmado
      </h2>
      <p className="mx-auto mb-6 max-w-85 text-xs leading-relaxed text-muted">
        Seu pedido foi aprovado. Obrigado por escolher cuidar de você.
      </p>
      <div className="mb-5.75 grid grid-cols-[1fr_auto] gap-2.75 rounded-xl bg-ground p-4 text-left text-xs">
        <span className="text-muted">Pedido</span>
        <strong>#{checkout.order.id.slice(0, 8).toUpperCase()}</strong>
        <span className="text-muted">Total pago</span>
        <strong>{formatPrice(Number(checkout.payment.amount))}</strong>
      </div>
      <button
        className="min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white"
        onClick={backToStore}
      >
        Voltar à loja
      </button>
    </section>
  );
}
