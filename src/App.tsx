import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";
import { Header } from "./components/header";
import { Steps } from "./components/step";
import { useCheckout } from "./context/use-checkout";
import { CartPage } from "./pages/cart-page";
import { ConfirmationPage } from "./pages/confirmation-page";
import { LoginPage } from "./pages/login-page";
import { PaymentPage } from "./pages/payment-page";
import { RegisterPage } from "./pages/register-page";
import { RejectionPage } from "./pages/rejection-page";

const routeStages: Record<string, string> = {
  "/": "Sacola",
  "/login": "Entrar",
  "/register": "Criar conta",
  "/payment": "Pagamento",
  "/rejection": "Pagamento",
  "/confirmation": "Confirmação",
};

const routeTitles: Record<string, string> = {
  "/": "Pequenos rituais. Um dia mais leve.",
  "/login": "Entre para continuar",
  "/register": "Crie sua conta para continuar",
  "/payment": "Seu PIX está pronto",
  "/rejection": "Pagamento não concluído",
  "/confirmation": "Pagamento confirmado",
};

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { selectedProduct, quantity, error } = useCheckout();
  const currentPath = routeStages[pathname] ? pathname : "/";

  return (
    <main className="min-h-screen bg-ground font-body text-ink">
      <Header itemCount={selectedProduct ? quantity : 0} onBagClick={() => navigate("/")} />
      <div className="mx-auto w-[min(1120px,calc(100%-64px))] py-[38px] pb-16 max-[820px]:w-[min(680px,calc(100%-40px))] max-[820px]:pt-7 max-[520px]:w-[calc(100%-32px)] max-[520px]:py-[23px] max-[520px]:pb-10">
        <section className="mb-7 flex items-center justify-between gap-14 max-[820px]:mb-5 max-[820px]:flex-col max-[820px]:items-start max-[820px]:gap-[9px]">
          <div><p className="m-0 text-[11px] font-extrabold uppercase tracking-[.13em] text-accent">Ritual simples, cuidado de verdade</p><h1 className="mt-2 mb-0 max-w-[560px] font-display text-[clamp(30px,4vw,44px)] leading-[1.12] font-bold tracking-[-.045em] max-[520px]:text-[31px]">{routeTitles[currentPath]}</h1></div>
          <p className="w-[min(390px,40%)] text-sm leading-[1.7] text-muted max-[820px]:m-0 max-[820px]:w-auto max-[820px]:max-w-[470px] max-[520px]:text-xs">Fórmulas essenciais, feitas com ingredientes de origem natural e pensadas para a rotina real.</p>
        </section>
        <Steps items={["Sacola", currentPath === "/register" ? "Criar conta" : "Entrar", "Pagamento", "Confirmação"]} currentItem={routeStages[currentPath]} />
        {error && <div className="mb-[22px] rounded-[10px] border border-[#e9c8bd] bg-[#fff5f1] px-[15px] py-3 text-xs text-[#8a3b2e]" role="alert">{error}</div>}
        <Routes>
          <Route path="/" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/rejection" element={<RejectionPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;
