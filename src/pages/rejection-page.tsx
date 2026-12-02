import { Navigate, useNavigate } from "react-router";
import { useCheckout } from "../context/use-checkout";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

export function RejectionPage() {
  const navigate = useNavigate();
  const { checkout, paymentRejected, busy, setPaymentRejected} = useCheckout();
  if (!checkout || !paymentRejected) return <Navigate to="/payment" replace />;

  async function tryAgain() {
    setPaymentRejected(false)
    navigate("/payment");
  }

  return (
    <section className="mx-auto w-full max-w-162.5 rounded-card border border-line bg-paper p-8 max-[520px]:p-5">
      <div
        className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-danger-soft font-display text-[30px] leading-none font-bold text-danger"
        aria-hidden="true"
      >
        ×
      </div>
      <p className="m-0 text-center text-[11px] font-extrabold uppercase tracking-[.13em] text-danger">
        Pagamento não concluído
      </p>
      <h2 className="mx-auto mt-2 mb-3 max-w-130 text-center font-display text-[30px] leading-tight font-bold tracking-[-.04em] max-[520px]:text-[25px]">
        Não foi possível confirmar seu pagamento
      </h2>
      <p className="mx-auto mb-5 max-w-125 text-center text-sm leading-relaxed text-muted">
        O pagamento via PIX não foi confirmado. Confira o status no app do seu
        banco e tente novamente.
      </p>
      <div className="mx-auto mb-6 flex w-fit flex-wrap items-center justify-center gap-2 rounded-full bg-ground px-4 py-2 text-xs text-muted">
        <span>Pedido</span>
        <strong className="text-ink">
          #{checkout.order.id.slice(0, 8).toUpperCase()}
        </strong>
        <span aria-hidden="true">·</span>
        <strong className="text-ink">
          {formatPrice(Number(checkout.payment.amount))}
        </strong>
      </div>
      <div className="mb-5 h-px bg-line" />
      <div className="rounded-xl bg-ground p-5 max-[520px]:p-4">
        <h3 className="mb-3 font-display text-base font-bold">
          O que você pode fazer
        </h3>
        <ul className="m-0 grid list-disc gap-2 pl-5 text-xs leading-relaxed text-muted">
          <li>Verifique no app do banco se o PIX foi concluído.</li>
          <li>Se não foi, gere um novo PIX e tente novamente.</li>
        </ul>
      </div>
      <p className="my-4 text-center text-[11px] leading-relaxed text-muted">
        Se o valor já foi debitado, aguarde a atualização do status antes de
        tentar novamente.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          className="min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
          disabled={busy}
          onClick={tryAgain}
        >
          {busy ? "Gerando novo PIX…" : "Voltar ao PIX"}
        </button>
        <button
          className="min-h-12 w-full rounded-full border border-line bg-white px-4 py-3 text-[13px] font-extrabold text-ink"
          onClick={() => navigate("/")}
        >
          Voltar à sacola
        </button>
      </div>
      <p className="mt-5 mb-0 text-center text-xs text-muted">
        Precisa de ajuda?{" "}
        <strong className="font-bold text-accent">Fale com a gente</strong>
      </p>
    </section>
  );
}
