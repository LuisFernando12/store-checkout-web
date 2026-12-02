import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { OrderSummary } from "../components/order-summary";
import { useCheckout } from "../context/use-checkout";
import { QRCodeSVG } from "qrcode.react";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

export function PaymentPage() {
  const navigate = useNavigate();
  const {
    selectedProduct,
    quantity,
    subtotal,
    checkout,
    paymentRejected,
    busy,
    copied,
    approvePayment,
    declinePayment,
    copyPixCode,
    refreshOrderStatus,
    setPaymentRejected,
  } = useCheckout();
  const [statusCheckFailed, setStatusCheckFailed] = useState(false);
  const orderId = checkout?.order.id;

  useEffect(() => {
    if (!orderId || paymentRejected) return;

    let active = true;
    let checking = false;
    const checkStatus = async () => {
      if (checking) return;
      checking = true;
      try {
        const status = await refreshOrderStatus();
        if (!active || !status) return;
        setStatusCheckFailed(false);
        if (status === "REJECTED") setPaymentRejected(true);
      } catch {
        if (active) setStatusCheckFailed(true);
      } finally {
        checking = false;
      }
    };

    void checkStatus();
    const intervalId = window.setInterval(() => void checkStatus(), 5000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [orderId, paymentRejected, refreshOrderStatus, setPaymentRejected]);

  if (!selectedProduct || !checkout) return <Navigate to="/" replace />;
  if (paymentRejected) return <Navigate to="/rejection" replace />;

  const orderStatus = checkout.order.orderStatus;
  const statusLabel = statusCheckFailed
    ? "Não foi possível atualizar"
    : orderStatus === "PAID"
      ? "Pagamento aprovado"
      : orderStatus === "REJECTED"
        ? "Pagamento rejeitado"
        : "Aguardando pagamento";
  const statusTone = statusCheckFailed
    ? "bg-ground text-muted"
    : orderStatus === "PAID"
      ? "bg-accent-soft text-accent"
      : orderStatus === "REJECTED"
        ? "bg-danger-soft text-danger"
        : "bg-[#fff5df] text-[#805b12]";
  async function confirmPayment() {
    if (await approvePayment()) navigate("/confirmation");
  }
  async function rejectPayment() {
    if (await declinePayment()) navigate("/rejection");
  }

  return (
    <section className="grid grid-cols-1 items-start gap-4.5 md:grid-cols-[minmax(0,1fr)_330px]">
      <article className="rounded-card border border-line bg-paper p-6.25 max-[520px]:p-4.5">
        <div className="flex items-center justify-between gap-3.75 max-[520px]:items-start max-[520px]:flex-col max-[520px]:gap-0.5">
          <div>
            <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
              Pague com PIX
            </p>
            <h2 className="mt-1.25 mb-0 font-display text-xl font-bold tracking-tight">
              Finalize em poucos segundos
            </h2>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[10px] font-bold whitespace-nowrap ${statusTone}`}
            role="status"
            aria-live="polite"
          >
            <span
              className={`size-1.5 rounded-full ${statusCheckFailed ? "bg-muted" : orderStatus === "PAID" ? "bg-accent" : orderStatus === "REJECTED" ? "bg-danger" : "bg-highlight"}`}
              aria-hidden="true"
            />
            {statusLabel}
          </span>
        </div>
        <div className="my-5.5 grid grid-cols-[minmax(220px,.9fr)_minmax(0,1.1fr)] items-center gap-8 max-sm:grid-cols-1 max-sm:justify-items-center max-sm:gap-5">
          <figure className="relative m-0 w-full max-w-67.5">
            <span className="absolute -top-2.5 -right-2.5 z-10 rounded-full bg-accent px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              PIX
            </span>
            <div className="relative grid aspect-square w-full place-items-center rounded-[30px_12px_30px_12px] border border-line bg-white p-5 shadow-[0_18px_40px_-28px_rgba(23,35,30,.5)]">
              <span
                className="absolute top-7 left-0 h-16 w-1 rounded-r-full bg-accent"
                aria-hidden="true"
              />
              <QRCodeSVG
                value={checkout.payment.pixCode}
                size={204}
                level="M"
                marginSize={0}
                title="QR Code para pagamento via PIX"
              />
            </div>
            <figcaption className="mt-3 text-center text-[11px] leading-relaxed text-muted">
              Abra o app do banco e escaneie o código
            </figcaption>
          </figure>
          <div className="grid gap-2.25 max-sm:w-full">
            <p className="m-0 text-[10px] font-extrabold tracking-widest text-muted">
              VALOR DO PEDIDO
            </p>
            <strong className="-mt-1.25 font-display text-[30px] font-bold tracking-[-.04em] max-[520px]:text-[28px]">
              {formatPrice(Number(checkout.payment.amount))}
            </strong>
            <p className="m-0 text-xs leading-relaxed text-muted">
              Abra o app do seu banco e use o código PIX copia e cola abaixo.
            </p>
            <label className="mt-1 text-[11px] font-bold" htmlFor="pix-code">
              Código PIX
            </label>
            <textarea
              className="min-h-21.5 w-full resize-y break-all rounded-[10px] border border-line bg-ground px-3.25 py-2.75 text-[10px] leading-normal text-ink outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
              id="pix-code"
              value={checkout.payment.pixCode ?? ""}
              readOnly
              rows={4}
            />
            <button
              className="min-h-10.5 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white"
              onClick={copyPixCode}
            >
              {copied ? "Código copiado" : "Copiar código PIX"}
            </button>
          </div>
        </div>
        {import.meta.env.DEV && (
          <>
            <div className="mb-3.25 text-[10px] leading-normal text-muted">
              No ambiente local, use as ações abaixo para simular o resultado do
              pagamento PIX.
            </div>
            <button
              className="min-h-12 w-full rounded-full border-0 bg-accent-soft px-4 py-3 text-[13px] font-extrabold text-accent disabled:cursor-not-allowed disabled:opacity-60"
              onClick={confirmPayment}
              disabled={busy}
            >
              {busy ? "Confirmando…" : "Simular aprovação do PIX"}
            </button>
            <button
              className="mt-4 min-h-12 w-full rounded-full border-0 bg-danger-soft px-4 py-3 text-[13px] font-extrabold text-danger disabled:cursor-not-allowed disabled:opacity-60"
              onClick={rejectPayment}
              disabled={busy}
            >
              {busy ? "Rejeitando…" : "Simular rejeição do PIX"}
            </button>
          </>
        )}
        {orderStatus === "PAID" && (
          <button
            className="mt-4 min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white"
            onClick={() => navigate("/confirmation")}
          >
            Ver confirmação do pedido
          </button>
        )}
      </article>
      <OrderSummary
        product={selectedProduct}
        quantity={quantity}
        subtotal={subtotal}
        orderId={checkout.order.id}
      />
    </section>
  );
}
