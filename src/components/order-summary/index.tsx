import type { Product } from "../../services/api";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

export function OrderSummary({
  product,
  quantity,
  subtotal,
  orderId,
}: {
  product: Product | null;
  quantity: number;
  subtotal: number;
  orderId?: string;
}) {
  return (
    <aside className="rounded-card border border-line bg-paper p-6.25 max-[520px]:p-4.5">
      <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
        Sua sacola
      </p>
      <h2 className="mt-1.25 mb-4.5 font-display text-[21px] leading-tight font-bold tracking-tight">
        Resumo do pedido
      </h2>
      {product ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5">
          <div className="min-w-0">
            <strong className="block overflow-hidden text-xs text-ellipsis">
              {product.name}
            </strong>
            <small className="mt-0.75 block text-[10px] text-muted">
              Quantidade: {quantity}
            </small>
          </div>
          <b className="whitespace-nowrap text-xs">{formatPrice(subtotal)}</b>
        </div>
      ) : (
        <p className="text-xs leading-relaxed text-muted">
          Sua sacola está vazia.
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
      {orderId && (
        <p className="rounded-[9px] bg-ground p-2.25 text-[10px] text-muted">
          Pedido #{orderId.slice(0, 8).toUpperCase()}
        </p>
      )}
      <p className="mt-3.25 text-center text-[10px] text-muted">
        Pagamento protegido via PIX
      </p>
    </aside>
  );
}
