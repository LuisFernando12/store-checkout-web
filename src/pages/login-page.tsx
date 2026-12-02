import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { FormEvent } from "react";
import { OrderSummary } from "../components/order-summary";
import { useCheckout } from "../context/use-checkout";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const accountCreated = (location.state as { registered?: boolean } | null)?.registered;
  const {
    selectedProduct,
    quantity,
    subtotal,
    email,
    password,
    setEmail,
    setPassword,
    login,
    busy,
  } = useCheckout();
  if (!selectedProduct) return <Navigate to="/" replace />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    if (await login(event)) navigate("/payment");
  }

  return (
    <section className="grid grid-cols-1 items-start gap-4.5 md:grid-cols-[minmax(0,1fr)_330px]">
      <article className="rounded-card border border-line bg-paper p-6.25 max-[520px]:p-4.5">
        <p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">
          Seu pedido, com segurança
        </p>
        <h2 className="mt-2.25 mb-2.25 font-display text-2xl leading-[1.2] font-bold tracking-[-.03em]">
          Que bom ter você de volta
        </h2>
        <p className="mb-5.5 text-xs leading-relaxed text-muted">
          Entre com o e-mail e a senha da sua conta para confirmar o pedido e
          gerar seu PIX.
        </p>
        {accountCreated && (
          <p className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800" role="status">
            Conta criada com sucesso. Entre com seu e-mail e senha para continuar.
          </p>
        )}
        <form className="grid gap-2.25" onSubmit={submit}>
          <label className="mt-1 text-[11px] font-bold" htmlFor="email">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            required
            className="min-h-11.25 w-full rounded-[10px] border border-line bg-white px-3.25 py-2.75 text-[13px] outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
          />
          <label className="mt-1 text-[11px] font-bold" htmlFor="password">
            Senha
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Sua senha"
            required
            className="min-h-11.25 w-full rounded-[10px] border border-line bg-white px-3.25 py-2.75 text-[13px] outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
          />
          <button
            className="mt-2.25 min-h-12 w-full rounded-full border-0 bg-accent px-4 py-3 text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={busy}
          >
            {busy ? "Entrando…" : "Entrar e gerar meu PIX"}
          </button>
        </form>
        <p className="mt-3.25 text-center text-[10px] leading-normal text-muted">
          Use os mesmos dados cadastrados na loja.
        </p>
        <p className="mt-2 text-center text-xs text-muted">Ainda não tem conta? <Link className="font-bold text-accent no-underline hover:underline" to="/register">Criar conta</Link></p>
      </article>
      <OrderSummary
        product={selectedProduct}
        quantity={quantity}
        subtotal={subtotal}
      />
      <button
        className="col-span-full mt-px justify-self-center border-0 bg-transparent p-1.25 text-xs font-bold text-accent"
        onClick={() => navigate("/")}
      >
        ← Voltar à sacola
      </button>
    </section>
  );
}
