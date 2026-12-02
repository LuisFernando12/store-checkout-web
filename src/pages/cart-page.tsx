import { useNavigate } from "react-router";
import { CardCart } from "../components/card-cart";
import { CardItem } from "../components/card-item";
import { useCheckout } from "../context/use-checkout";

export function CartPage() {
  const navigate = useNavigate();
  const {
    products,
    loadingProducts,
    productError,
    selectedProduct,
    quantity,
    subtotal,
    busy,
    selectProduct,
    setQuantity,
    clearError,
  } = useCheckout();

  function continueToLogin() {
    clearError();
    if (selectedProduct) navigate("/login");
  }

  return (
    <section className="grid grid-cols-1 items-start gap-7 md:grid-cols-[minmax(0,1fr)_350px]">
      <div className="min-w-0">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
              Escolhas para sua rotina
            </p>
            <h2 className="mt-1.25 mb-0 font-display text-[21px] leading-tight font-bold tracking-tight">
              Nossos produtos
            </h2>
          </div>
          <span className="text-xs text-muted">
            {products.length} {products.length === 1 ? "produto" : "produtos"}
          </span>
        </div>
        {loadingProducts && (
          <div className="grid min-h-32.5 content-center justify-items-center gap-2.5 rounded-card border border-dashed border-line p-5 text-center text-[13px] text-muted">
            Carregando produtos…
          </div>
        )}
        {!loadingProducts && productError && (
          <div className="grid min-h-32.5 content-center justify-items-center gap-2.5 rounded-card border border-dashed border-line p-5 text-center text-[13px] text-[#8a3b2e]">
            {productError}
            <button
              className="border-0 bg-transparent p-1.25 text-xs font-bold text-accent"
              onClick={() => window.location.reload()}
            >
              Tentar novamente
            </button>
          </div>
        )}
        {!loadingProducts && !productError && products.length === 0 && (
          <div className="grid min-h-32.5 content-center justify-items-center gap-2.5 rounded-card border border-dashed border-line p-5 text-center text-[13px] text-muted">
            Ainda não há produtos disponíveis.
          </div>
        )}
        <div className="grid grid-cols-3 gap-3 max-md:grid-cols-2 max-[520px]:grid-cols-1">
          {products.map((product) => (
            <CardItem
              key={product.id}
              product={product}
              selected={selectedProduct?.id === product.id}
              onAdd={() => selectProduct(product)}
            />
          ))}
        </div>
        <p className="mt-3.5 text-[11px] leading-normal text-muted">
          Para este checkout, selecione um produto por pedido. Você pode ajustar
          a quantidade na sacola.
        </p>
      </div>
      <div className="max-md:order-first">
        <CardCart
          product={selectedProduct}
          quantity={quantity}
          subtotal={subtotal}
          busy={busy}
          onQuantityChange={setQuantity}
          onContinue={continueToLogin}
        />
      </div>
    </section>
  );
}
