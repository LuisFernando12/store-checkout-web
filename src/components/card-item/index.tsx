import type { Product } from "../../services/api";

interface Props {
  product: Product;
  selected: boolean;
  onAdd: () => void;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    Number(value),
  );

export const CardItem = ({ product, selected, onAdd }: Props) => (
  <article
    className={`min-w-0 rounded-card border shadow-2xs bg-paper p-4 transition-colors ${selected ? "border-accent shadow-[0_0_0_2px_#176b4d12]" : "border-line"}`}
  >
    <p className="mt-3.25 mb-1.25 text-[9px] font-extrabold uppercase tracking-widest text-accent">
      Cuidado essencial
    </p>
    <h3 className="m-0 font-display text-base leading-[1.3] font-bold">
      {product.name}
    </h3>
    <p className="my-1.75 mt-1.75 mb-3 min-h-10 text-xs leading-[1.55] text-muted">
      {product.description}
    </p>
    <div className="flex items-center justify-between gap-2">
      <strong className="text-[15px]">{formatPrice(product.price)}</strong>
      <button
        className="min-h-9 rounded-full border-0 bg-accent-soft px-3 text-[11px] font-extrabold text-accent"
        onClick={onAdd}
      >
        {selected ? "Selecionado" : "Adicionar"}
      </button>
    </div>
  </article>
);
