import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, MessageCircle } from "lucide-react";
import { loginAdminReq } from "../api/postres.api";

export default function LoginAdmin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setServerError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.email.trim()) next.email = "Ingresa tu correo.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Ingresa un correo válido.";
    if (!form.password) next.password = "Ingresa tu contraseña.";

    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("loading");
    setServerError("");
    try {
      const { data } = await loginAdminReq({ email: form.email, password: form.password });
      const token = data?.token || data?.accessToken;
      if (!token) throw new Error("La autenticación no devolvió un token.");
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch (error) {
      setServerError(error?.response?.data?.message || "No pudimos iniciar sesión. Verifica tus datos.");
      setStatus("idle");
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF9F6] text-[#35102F]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_520px]">
        <section className="relative hidden overflow-hidden bg-[#35102F] lg:flex lg:flex-col lg:justify-between">
          <img
            src="/fondo.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#35102F]/25 via-[#35102F]/55 to-[#35102F]/95" />

          <button
            type="button"
            onClick={() => navigate("/")}
            className="relative z-10 m-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Volver a la tienda
          </button>

          <div className="relative z-10 mx-12 mb-12 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-[#F8DF4A]">Acceso administrativo</p>
            <h1 className="mt-4 text-5xl font-bold leading-[1.02] text-white">
              Tu cocina.<br />Tus pedidos.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/75">
              Gestiona productos y pedidos desde un espacio pensado para mantener tu negocio organizado.
            </p>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-[380px]">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#625B60] transition hover:text-[#861A4B] lg:hidden"
            >
              <ArrowLeft size={18} />
              Volver a la tienda
            </button>

            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#861A4B]">Dulce Inspiración</p>
              <h2 className="mt-3 text-[34px] font-bold leading-tight text-[#35102F]">Inicia sesión</h2>
              <p className="mt-2 text-sm leading-6 text-[#625B60]">
                Accede al panel de administración.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-8">
              <div>
                <label htmlFor="email" className="text-sm font-semibold text-[#35102F]">Correo electrónico</label>
                <div className="relative mt-2">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#861A4B]/60" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="nombre@empresa.com"
                    aria-invalid={!!errors.email}
                    className={`h-12 w-full rounded-lg border bg-white pl-11 pr-4 text-sm outline-none transition ${
                      errors.email
                        ? "border-red-500 focus:ring-2 focus:ring-red-500/10"
                        : "border-[#35102F]/15 focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10"
                    }`}
                  />
                </div>
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="password" className="text-sm font-semibold text-[#35102F]">Contraseña</label>
                <div className="relative mt-2">
                  <LockKeyhole size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#861A4B]/60" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={form.password}
                    onChange={update("password")}
                    placeholder="••••••••"
                    aria-invalid={!!errors.password}
                    className={`h-12 w-full rounded-lg border bg-white pl-11 pr-11 text-sm outline-none transition ${
                      errors.password
                        ? "border-red-500 focus:ring-2 focus:ring-red-500/10"
                        : "border-[#35102F]/15 focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#625B60] hover:text-[#861A4B]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#625B60]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 accent-[#861A4B]"
                  />
                  Recordarme
                </label>
                <button type="button" className="text-sm font-semibold text-[#861A4B] hover:underline">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              {serverError && (
                <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#861A4B] text-sm font-bold text-white shadow-[0_8px_20px_rgba(134,26,75,.18)] transition hover:bg-[#35102F] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </form>

            <div className="mt-8 border-t border-[#35102F]/10 pt-5 text-center">
              <a
                href="https://wa.me/584147654321"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#625B60] transition hover:text-[#861A4B]"
              >
                <MessageCircle size={16} />
                ¿Necesitas ayuda? Contáctanos
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
