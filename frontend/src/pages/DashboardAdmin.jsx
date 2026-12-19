import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api/config";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  ChevronDown,
  CircleHelp,
  Edit3,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

import NuevoPostre from "../components/NuevoPostre";
import { deletePostreReq } from "@/api/postres.api";

const navSections = [
  {
    label: "Gestión",
    items: [
      { id: "inicio", label: "Inicio", icon: LayoutDashboard },
      { id: "catalogo", label: "Productos", icon: Package },
      { id: "ingresos", label: "Analítica", icon: TrendingUp },
    ],
  },
];

function MetricCard({ label, value, change, negative, caption, icon: Icon }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-[#E8D5E5] bg-white p-5 shadow-[0_8px_24px_rgba(92,16,86,.08)]"
    >
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-[#806C61]">{label}</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FCE1EB] text-[#E63B8B]">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#5C1056]">{value}</p>
      <div className="mt-3 flex items-center gap-1.5 text-xs">
        <span className={`flex items-center font-semibold ${negative ? "text-[#D35468]" : "text-[#23B3A6]"}`}>
          {negative ? <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" /> : <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" />}
          {change}
        </span>
        <span className="text-[#9A8579]">{caption}</span>
      </div>
    </motion.div>
  );
}

export default function DashboardAdmin() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({ visitors: 0, whatsapp: 0 });
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState({ name: "Jeskarin", role: "Propietaria" });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/postres`);
      setProducts(
        response.data.map((postre) => ({
          ...postre,
          id: postre.id,
          name: postre.nombre,
          category: postre.categoria,
          price: parseFloat(postre.precio) || 0,
          priceFormatted: `$${parseFloat(postre.precio || 0).toFixed(2)}`,
          image: postre.imagen_url,
          descripcion: postre.descripcion,
          disponible: postre.disponible ?? true,
          destacado: postre.destacado ?? false,
        }))
      );
    } catch (error) {
      console.error("Error al traer postres:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    axios
      .get(`${API_URL}/analytics/stats`)
      .then((response) => setAnalytics(response.data))
      .catch((error) => console.error("Error al traer analítica:", error));
    const storedUser = localStorage.getItem("userName");
    if (storedUser) setAdminUser((previous) => ({ ...previous, name: storedUser }));
  }, []);

  useEffect(() => {
    const closeProfile = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", closeProfile);
    return () => document.removeEventListener("mousedown", closeProfile);
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      [product.name, product.category].some(
        (value) => typeof value === "string" && value.toLowerCase().includes(term)
      )
    );
  }, [products, searchTerm]);

  const activeProducts = products.filter((product) => product.disponible).length;

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const handleCreate = () => {
    setSelectedProductId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (id) => {
    setSelectedProductId(id);
    setIsModalOpen(true);
  };

  const handleDelete = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await deletePostreReq(productToDelete.id);
      setProducts((previous) => previous.filter((product) => product.id !== productToDelete.id));
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    } catch (error) {
      console.error("Error al eliminar postre:", error);
    }
  };

  const logout = () => {
    ["token", "userName", "user"].forEach((key) => localStorage.removeItem(key));
    navigate("/");
  };

  const pageTitles = {
    inicio: "Inicio",
    catalogo: "Productos",
    ingresos: "Analítica",
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#3E2921]">
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.button
            aria-label="Cerrar navegación"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 z-40 bg-black/35 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col bg-[#3A082F] transition-transform duration-300 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        } ${desktopSidebarOpen ? "lg:translate-x-0" : "lg:-translate-x-full"}`}
      >
        <div className="flex h-[64px] items-center gap-3 px-4">
          <img src="/logo.jpeg" alt="Dulce Inspiración" className="h-10 w-10 rounded-full object-cover ring-2 ring-[#E8C372]" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">Dulce Inspiración</p>
            <p className="truncate text-[11px] text-[#E8C372]">Panel principal</p>
          </div>
          <button
            type="button"
            onClick={() => setDesktopSidebarOpen(false)}
            className="ml-auto hidden lg:inline-flex"
            title="Ocultar barra lateral"
          >
            <X className="h-4 w-4 text-white/60" />
          </button>
          <button type="button" onClick={() => setMobileNavOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          {navSections.map((section) => (
            <div key={section.label} className="mb-6">
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8C372]/80">{section.label}</p>
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`mb-1.5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold transition-colors ${
                      active
                        ? "bg-white text-[#3A082F] shadow-[0_8px_22px_rgba(0,0,0,.18)]"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className={`h-[19px] w-[19px] ${active ? "text-[#E63B8B]" : "text-white/75"}`} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto rounded-full bg-[#E63B8B]/15 px-2 py-0.5 text-[10px] font-bold text-[#E63B8B]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="px-3 pb-4 lg:px-4">
          <button
            type="button"
            onClick={handleCreate}
            title={!sidebarExpanded ? "Nuevo postre" : undefined}
            className={`flex items-center rounded-xl bg-[#E63B8B] text-white shadow-[0_8px_22px_rgba(230,59,139,.28)] transition-colors hover:bg-[#C92C76] ${
              sidebarExpanded ? "w-full justify-center gap-2 px-3 py-3.5" : "mx-auto h-11 w-11 justify-center"
            }`}
          >
            <Plus className="h-5 w-5 shrink-0" />
            {sidebarExpanded && <span className="text-sm font-bold">Nuevo postre</span>}
          </button>
        </div>

        <div className={`mt-auto border-t border-white/10 pt-4 ${sidebarExpanded ? "px-3 pb-4 lg:px-4" : "px-0 pb-4"}`}>
          <div className={`flex items-center ${sidebarExpanded ? "gap-3 px-1" : "justify-center"}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#23B3A6] font-body text-xs font-bold text-white">
              {adminUser.name?.charAt(0)?.toUpperCase()}
            </div>

            {sidebarExpanded && (
              <div className="min-w-0">
                <p className="truncate font-body text-xs font-bold text-white">{adminUser.name}</p>
                <p className="mt-0.5 font-body text-[8px] uppercase tracking-[0.12em] text-[#E8C372]">
                  Mi cuenta
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={logout}
            title={!sidebarExpanded ? "Cerrar sesión" : undefined}
            className={`mt-2 flex w-full items-center rounded-xl py-2.5 text-[13px] text-white/70 transition hover:bg-white/10 hover:text-white ${
              sidebarExpanded ? "gap-3 px-2" : "justify-center"
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {sidebarExpanded && <span className="font-body text-[10px] font-semibold">Cerrar sesión</span>}
          </button>
        </div>
      </aside>

      <div className={`transition-[padding] duration-300 ${desktopSidebarOpen ? "lg:pl-[240px]" : "lg:pl-0"}`}>
        <header className="sticky top-0 z-30 flex h-[64px] items-center gap-3 bg-[#3A082F] px-4 md:px-6">
          <button type="button" onClick={() => setDesktopSidebarOpen(true)} className={`h-9 w-9 items-center justify-center rounded-md text-white hover:bg-white/10 ${desktopSidebarOpen ? "hidden" : "hidden lg:flex"}`} title="Mostrar barra lateral">
            <Menu className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setMobileNavOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-md border border-[#dfe1e3] lg:hidden">
            <Menu className="h-4 w-4" />
          </button>
          <div className="relative hidden w-full max-w-[420px] md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar"
              className="h-9 w-full rounded-xl border border-white/20 bg-white/10 pl-9 pr-3 text-[13px] text-white placeholder:text-white/60 outline-none focus:border-[#E8C372] focus:ring-2 focus:ring-[#E8C372]/20"
            />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" className="flex h-9 w-9 items-center justify-center rounded-md text-white/80 hover:bg-white/10">
              <CircleHelp className="h-4 w-4" />
            </button>
            <button type="button" className="relative flex h-9 w-9 items-center justify-center rounded-md text-white/80 hover:bg-white/10">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#d72c0d]" />
            </button>
            <div className="relative" ref={profileRef}>
              <button type="button" onClick={() => setProfileOpen((value) => !value)} className="ml-1 flex h-9 items-center gap-2 rounded-md px-2 text-white hover:bg-white/10">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#303030] text-xs font-bold text-white">
                  {adminUser.name?.charAt(0)?.toUpperCase()}
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-white/70" />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute right-0 mt-2 w-48 rounded-lg border border-[#dfe1e3] bg-white p-1.5 shadow-lg">
                    <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-[13px] text-[#d72c0d] hover:bg-[#fff4f4]">
                      <LogOut className="h-4 w-4" /> Cerrar sesión
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-[#806C61]">Dulce Inspiración / {pageTitles[activeTab]}</p>
              <h1 className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#5C1056]">{pageTitles[activeTab]}</h1>
            </div>
            {activeTab !== "inicio" && activeTab !== "pedidos" && activeTab !== "clientes" && activeTab !== "ingresos" && (
              <button type="button" onClick={handleCreate} className="flex h-9 items-center gap-2 rounded-xl bg-[#E63B8B] px-3.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(230,59,139,.25)] hover:bg-[#C92C76]">
                <Plus className="h-4 w-4" /> Agregar producto
              </button>
            )}
          </div>

          {activeTab === "inicio" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="Ventas totales" value="—" change="Sin datos" caption="de ventas registradas" icon={TrendingUp} />
                <MetricCard label="Escritos por WhatsApp" value={analytics.whatsapp.toLocaleString("es")} change="Tiempo real" caption="clics de contacto" icon={ShoppingBag} />
                <MetricCard label="Productos activos" value={`${activeProducts}/${products.length}`} change="3.1%" caption="vs. mes anterior" icon={Package} />
                <MetricCard label="Visitantes" value={analytics.visitors.toLocaleString("es")} change="Tiempo real" caption="personas únicas" icon={Users} />
              </section>

              <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="rounded-2xl border border-[#E8D5E5] bg-white p-5 shadow-[0_8px_24px_rgba(92,16,86,.06)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-[15px] font-semibold text-[#5C1056]">Ventas en el tiempo</h2>
                      <p className="mt-1 text-xs text-[#806C61]">Historial de ventas por período</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F3ECEF] px-2.5 py-1 text-[11px] font-semibold text-[#806C61]">Sin datos</span>
                  </div>
                  <div className="mt-5 flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-[#DFC9DC] bg-[#FCF8FB] px-6 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCE1EB] text-[#E63B8B]">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#5C1056]">Aún no hay ventas registradas</p>
                    <p className="mt-1 max-w-sm text-xs leading-5 text-[#806C61]">
                      Cuando existan pedidos confirmados, aquí aparecerá el historial de ventas por período.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E8D5E5] bg-white p-5 shadow-[0_8px_24px_rgba(92,16,86,.06)]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-semibold text-[#5C1056]">Pedidos recientes</h2>
                    <button type="button" onClick={() => navigateTo("pedidos")} className="text-xs font-semibold text-[#E63B8B]">Ver todos</button>
                  </div>
                  <div className="mt-5 divide-y divide-[#ededed]">
                    {[
                      ["#1048", "María González", "$86.40", "Nuevo"],
                      ["#1047", "Carlos Pérez", "$124.00", "Preparando"],
                      ["#1046", "Ana Torres", "$54.90", "Entregado"],
                      ["#1045", "Luis Ramos", "$72.20", "Entregado"],
                    ].map(([id, name, amount, status]) => (
                      <div key={id} className="flex items-center gap-3 py-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0f0f0] text-xs font-semibold">
                          {name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold">{name}</p>
                          <p className="text-[11px] text-[#777]">Pedido {id} · {status}</p>
                        </div>
                        <p className="ml-auto text-[13px] font-semibold">{amount}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "catalogo" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="overflow-hidden rounded-2xl border border-[#E8D5E5] bg-white shadow-[0_8px_24px_rgba(92,16,86,.06)]">
                <div className="flex flex-col gap-3 border-b border-[#E8D5E5] p-3 sm:flex-row sm:items-center">
                  <div className="relative w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777]" />
                    <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Buscar productos" className="h-9 w-full rounded-xl border border-[#DFC9DC] pl-9 pr-3 text-[13px] outline-none focus:border-[#E63B8B] focus:ring-2 focus:ring-[#E63B8B]/20" />
                  </div>
                  <p className="text-xs text-[#777] sm:ml-auto">{filteredProducts.length} productos</p>
                </div>
                {loading ? (
                  <div className="p-10 text-center text-sm text-[#777]">Cargando productos...</div>
                ) : filteredProducts.length ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                      <thead className="border-b border-[#e1e3e5] bg-[#fafafa] text-[11px] uppercase text-[#777]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Producto</th>
                          <th className="px-4 py-3 font-semibold">Categoría</th>
                          <th className="px-4 py-3 font-semibold">Estado</th>
                          <th className="px-4 py-3 font-semibold">Precio</th>
                          <th className="px-4 py-3 text-right font-semibold">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((product) => (
                          <tr key={product.id} className="border-b border-[#ededed] last:border-0 hover:bg-[#fafafa]">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={product.image} alt="" className="h-12 w-12 rounded-md object-cover" />
                                <div>
                                  <p className="text-[13px] font-semibold">{product.name}</p>
                                  <p className="mt-0.5 max-w-[280px] truncate text-xs text-[#777]">{product.descripcion || "Sin descripción"}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-[13px] text-[#616161]">{product.category || "Sin categoría"}</td>
                            <td className="px-4 py-3">
                              <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${product.disponible ? "bg-[#DDF4F1] text-[#168C84]" : "bg-[#F3ECEF] text-[#806C61]"}`}>
                                {product.disponible ? "Activo" : "Agotado"}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-[13px] font-semibold">{product.priceFormatted}</td>
                            <td className="px-4 py-3">
                              <div className="flex justify-end">
                                <button type="button" onClick={() => handleEdit(product.id)} className="flex h-8 w-8 items-center justify-center rounded-md text-[#616161] hover:bg-[#ededed]" title="Editar">
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button type="button" onClick={() => handleDelete(product)} className="flex h-8 w-8 items-center justify-center rounded-md text-[#616161] hover:bg-[#fff0f0] hover:text-[#d72c0d]" title="Eliminar">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-14 text-center">
                    <Package className="mx-auto h-8 w-8 text-[#bbb]" />
                    <p className="mt-3 text-sm font-semibold">No se encontraron productos</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "ingresos" && (
            <div className="flex min-h-[430px] flex-col items-center justify-center rounded-xl border border-dashed border-[#c9cccf] bg-white text-center">
              <TrendingUp className="h-8 w-8 text-[#777]" />
              <h2 className="mt-4 text-lg font-semibold">Analítica</h2>
              <p className="mt-2 max-w-md text-sm text-[#777]">El módulo podrá mostrar tendencias, conversión y rendimiento por canal.</p>
            </div>
          )}
        </main>
      </div>

      <NuevoPostre isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} productId={selectedProductId} onSuccess={fetchProducts} />

      <AnimatePresence>
        {isDeleteModalOpen && productToDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 px-4">
            <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} className="w-full max-w-md rounded-xl bg-white p-5 shadow-2xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff0f0] text-[#d72c0d]">
                <Trash2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Eliminar producto</h3>
              <p className="mt-2 text-sm leading-6 text-[#616161]">
                ¿Eliminar <strong>{productToDelete.name}</strong>? Esta acción no se puede deshacer.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setIsDeleteModalOpen(false)} className="h-9 rounded-md border border-[#c9cccf] px-3 text-[13px] font-semibold">Cancelar</button>
                <button type="button" onClick={confirmDelete} className="h-9 rounded-md bg-[#d72c0d] px-3 text-[13px] font-semibold text-white">Eliminar</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}