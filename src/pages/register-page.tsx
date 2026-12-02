import { Navigate, useNavigate } from "react-router";
import type { FormEvent } from "react";
import { OrderSummary } from "../components/order-summary";
import { useCheckout } from "../context/use-checkout";

export function RegisterPage() {
  const navigate = useNavigate();
  const {
    selectedProduct,
    quantity,
    subtotal,
    name,
    email,
    password,
    setName,
    setEmail,
    setPassword,
    register,
    busy,
  } = useCheckout();
  if (!selectedProduct) return <Navigate to="/" replace />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    if (await register(event)) navigate("/login", { state: { registered: true } });
  }

  return (
    <section className="grid grid-cols-1 items-start gap-4.5 md:grid-cols-[minmax(0,1fr)_330px]">
      <article className="rounded-card border border-line bg-paper p-6.25 max-[520px]:p-4.5">
        <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
          Cadastro seguro
        </p>
        <h2 className="mt-3 mb-1 font-display text-[23px] leading-[1.2] font-bold tracking-[-.03em]">
          Seus dados de acesso
        </h2>
        <p className="mb-4 text-[13px] leading-relaxed text-muted">
          Informe seu nome, e-mail e uma senha.
        </p>
        <form className="grid gap-3" onSubmit={submit}>
          <label className="mt-1 text-[11px] font-bold" htmlFor="register-name">
            Nome completo
          </label>
          <input
            className="min-h-11.25 w-full rounded-[10px] border border-line bg-white px-3.25 py-2.75 text-[13px] outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
            id="register-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Seu nome completo"
            required
          />
          <label
            className="mt-1 text-[11px] font-bold"
            htmlFor="register-email"
          >
            E-mail
          </label>
          <input
            className="min-h-11.25 w-full rounded-[10px] border border-line bg-white px-3.25 py-2.75 text-[13px] outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
            id="register-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            required
          />
          <label
            className="mt-1 text-[11px] font-bold"
            htmlFor="register-password"
          >
            Senha
          </label>
          <input
            className="min-h-11.25 w-full rounded-[10px] border border-line bg-white px-3.25 py-2.75 text-[13px] outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
            id="register-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Crie uma senha"
            required
          />
          <p className="-mt-1.5 text-[11px] text-muted">
            Use esta senha para acessar sua conta.
          </p>
          <button
            className="mt-1 min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={busy}
          >
            {busy ? "Criando conta…" : "Criar conta"}
          </button>
        </form>
        <p className="mt-3 text-center text-[10px] leading-normal text-muted">
          Ao continuar, você cria uma conta para acompanhar seu pedido.
        </p>
      </article>
      <div className="max-md:order-last">
        <OrderSummary
          product={selectedProduct}
          quantity={quantity}
          subtotal={subtotal}
        />
      </div>
      <button
        className="col-span-full mt-px justify-self-center border-0 bg-transparent p-1.25 text-xs font-bold text-accent"
        onClick={() => navigate("/login")}
      >
        ← Já tenho uma conta
      </button>
    </section>
  );
}
