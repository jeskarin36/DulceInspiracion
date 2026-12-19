import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DetallePostre from './pages/postre';
import NotFound from './pages/NotFound';
import CreatePostre from './pages/CreatePostre';
import UpdatePostre from './pages/UpdatePostre';
import ProtectedRoutes from './components/ProtectedRoutes';
import DashboardAdmin from './pages/DashboardAdmin';
import Nosotros from './components/Nosotros';

import Cart from './components/Cart';
import Login from './pages/Login';
import CatalogoEkomartPostres from './components/Postres';
import ContactoView from './pages/Contacto';
import { trackVisit, trackWhatsApp } from './analytics';
import { CurrencyProvider } from './currency';

function PublicLayout() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Funciones del Carrito
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevCart, { ...product, cantidad: 1 }];
    });
    setIsCartOpen(true); // Abre el panel lateral al añadir
  };

  const updateQuantity = (id, delta) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === id) {
        const nuevaCantidad = item.cantidad + delta;
        return nuevaCantidad > 0 ? { ...item, cantidad: nuevaCantidad } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeItem = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const totalItemsCount = cart.reduce((acc, item) => acc + item.cantidad, 0);


  return (
    <div className="relative min-h-screen bg-slate-50 font-body">
      {/* Pasamos los estados al Navbar */}
      <Navbar cartCount={totalItemsCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* Outlet inyecta las páginas (Home, Nosotros, etc.) y les pasa addToCart mediante context */}
      <Outlet context={{ addToCart }} />

      <Footer />

      {/* PANEL LATERAL DEL CARRITO (Cart Drawer global) */}
      {isCartOpen && (
       <Cart updateQuantity={updateQuantity} removeItem={removeItem} cart={cart}   setIsCartOpen={setIsCartOpen}  />
      )}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    trackVisit();
    const onWhatsAppClick = (event) => {
      const link = event.target.closest?.("a[href*='wa.me']");
      if (link) trackWhatsApp();
    };
    document.addEventListener("click", onWhatsAppClick);
    return () => document.removeEventListener("click", onWhatsAppClick);
  }, []);

  return (
    <CurrencyProvider>
      <Router>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<CatalogoEkomartPostres />} />
            <Route path="/detallespostre" element={<DetallePostre />} />
            <Route path="/Nosotros" element={<Nosotros />} />
            <Route path="/Contacto" element={<ContactoView />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/Dashboard" element={<DashboardAdmin />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/admin/nuevo-postre" element={<CreatePostre />} />
            <Route path="/admin/editar-postre/:id" element={<UpdatePostre />} />
          </Route>
        </Routes>
      </Router>
    </CurrencyProvider>
  );
}