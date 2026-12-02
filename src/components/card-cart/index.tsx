import type { Product } from "../../services/api";

interface Props {
  product: Product | null;
  quantity: number;
  subtotal: number;
  busy: boolean;
  onQuantityChange: (quantity: number) => void;
  onContinue: () => void;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

export const CardCart = ({
  product,
  quantity,
  subtotal,
  busy,
  onQuantityChange,
  onContinue,
}: Props) => (
  <aside className="rounded-card border border-line bg-paper p-5.5 max-[520px]:p-4.5 shadow-2xs">
    <div className="mb-5 flex items-center justify-between gap-2">
      <div>
        <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
          Sua sacola
        </p>
        <h2 className="mt-1.25 mb-0 font-display text-[21px] leading-tight font-bold tracking-tight">
          Resumo do pedido
        </h2>
      </div>
      <span className="rounded-full bg-ground px-2.5 py-[7
      px] text-[11px] whitespace-nowrap text-muted">
        {product
          ? `${quantity} ${quantity === 1 ? "item" : "itens"}`
          : "0 itens"}
      </span>
    </div>
    {product ? (
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5">
        <div className="min-w-0">
          <strong className="block overflow-hidden text-xs text-ellipsis">
            {product.name}
          </strong>
          <small className="mt-0.75 block text-[10px] text-muted">
            {formatPrice(Number(product.price))} cada
          </small>
          <div
            className="mt-1.75 inline-flex items-center gap-2.75 rounded-full border border-line"
            aria-label="Quantidade"
          >
            <button
              className="h-6 w-6.25 border-0 bg-transparent text-base text-accent"
              aria-label="Diminuir quantidade"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              −
            </button>
            <span className="text-[11px] font-bold">{quantity}</span>
            <button
              className="h-6 w-6.25 border-0 bg-transparent text-base text-accent"
              aria-label="Aumentar quantidade"
              onClick={() => onQuantityChange(quantity + 1)}
            >
              +
            </button>
          </div>
        </div>
        <b className="whitespace-nowrap text-xs">{formatPrice(subtotal)}</b>
      </div>
    ) : (
      <p className="text-xs leading-relaxed text-muted">
        Adicione um produto para começar seu pedido.
      </p>
    )}
    <div className="my-4.25 h-px bg-line" />
    <div className="my-2.75 flex justify-between gap-3 text-xs">
      <span>Subtotal</span>
      <strong>{formatPrice(subtotal)}</strong>
    </div>
    <div className="my-2.75 flex justify-between gap-3 text-[10px] text-muted">
      <span>Entrega</span>
      <span className="text-right">Calculada no próximo passo</span>
    </div>
    <div className="my-4.25 h-px bg-line" />
    <div className="my-2.75 flex items-center justify-between gap-3 text-[15px]">
      <strong>Total</strong>
      <strong>{formatPrice(subtotal)}</strong>
    </div>
    <button
      className="mt-1.25 min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
      disabled={!product || busy}
      onClick={onContinue}
    >
      Continuar para pagamento
    </button>
    <p className="mt-3.25 text-center text-[10px] text-muted">
      Pagamento protegido via PIX
    </p>
  </aside>
);
