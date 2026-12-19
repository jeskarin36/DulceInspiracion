import { useState } from 'react';
import {
  X, Trash2, Plus, Minus, ShoppingBag,
  Calendar, Clock, MapPin, Phone, User,
  MessageSquare
} from 'lucide-react';
import { trackWhatsApp } from '../analytics';
import { useCurrency } from '../currency';

const MORADO = '#5C1056';

export default function Cart({
  updateQuantity,
  removeItem,
  cart,
  setIsCartOpen
}) {
  const { formatPrice } = useCurrency();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    direccion: '',
    fecha: '',
    hora: 'Mañana (10:00 AM - 12:00 PM)',
    metodoPago: 'WhatsApp / Yape',
    notas: ''
  });

  const getNumericPrice = (price) =>
    parseFloat(String(price).replace('$', '')) || 0;

  const subtotal = cart.reduce(
    (acc, item) => acc + getNumericPrice(item.price) * item.cantidad,
    0
  );

  const metaEnvioGratis = 50;
  const envio = subtotal >= metaEnvioGratis ? 0 : 5;
  const total = subtotal + (subtotal > 0 ? envio : 0);

  const totalItemsCount = cart.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );

  const progresoEnvio = Math.min(
    (subtotal / metaEnvioGratis) * 100,
    100
  );

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const enviarPedidoWhatsApp = (e) => {
    e.preventDefault();

    const numeroTelefono = '584142305703';

    let mensaje = '¡Hola! 🛍️ Quiero realizar el siguiente pedido desde la web:\n\n';

    mensaje += `👤 *Cliente:* ${formData.nombre}\n`;
    mensaje += `📱 *Teléfono:* ${formData.telefono}\n`;
    mensaje += `📍 *Dirección:* ${formData.direccion}\n`;
    mensaje += `📅 *Fecha de entrega:* ${formData.fecha}\n`;
    mensaje += `⏰ *Hora:* ${formData.hora}\n`;
    mensaje += `💳 *Método de pago:* ${formData.metodoPago}\n`;

    if (promoCode) mensaje += `🎟️ *Código Promo:* ${promoCode}\n`;
    if (formData.notas) mensaje += `📝 *Notas:* ${formData.notas}\n`;

    mensaje += '\n------------------\n*DETALLE DEL PEDIDO:*\n';

    cart.forEach((item, index) => {
      mensaje += `${index + 1}. *${item.name}*\n`;

      if (item.categoria) {
        mensaje += `   - Sabor/Categoría: ${item.categoria}\n`;
      }

      mensaje += `   - Cantidad: ${item.cantidad}\n`;
      mensaje += `   - Precio unitario: ${formatPrice(getNumericPrice(item.price))}\n\n`;
    });

    mensaje += '------------------\n';
    mensaje += `*Subtotal:* ${formatPrice(subtotal)}\n`;
    mensaje += `*Envío:* ${envio === 0 ? '¡GRATIS!' : formatPrice(envio)}\n`;
    mensaje += `*Total Final:* *${formatPrice(total)}*\n\n`;
    mensaje += '¿Me confirman disponibilidad por favor? ✨';

    const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${encodeURIComponent(mensaje)}`;

    trackWhatsApp();
    window.open(urlWhatsApp, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden font-body">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* DRAWER */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="flex w-screen max-w-md flex-col bg-[#FFF9F6] shadow-2xl">

          {/* HEADER */}
          <div className="border-b border-[#5C1056]/10 bg-white px-5 pb-4 pt-5">

            <div className="relative mb-3 flex items-center justify-center">
              <h3 className="text-xl font-extrabold tracking-tight text-[#5C1056]">
                Tu Carrito ({totalItemsCount})
              </h3>

              <button
                onClick={() => setIsCartOpen(false)}
                className="absolute right-0 cursor-pointer rounded-full p-1 text-[#5C1056] transition-colors hover:bg-[#E3BBEA]/30"
              >
                <X className="h-6 w-6 stroke-[1.75]" />
              </button>
            </div>

            {/* ENVÍO GRATIS */}
            <div className="space-y-2 text-center">
              <p className="text-xs font-semibold text-[#5C1056]">
                {subtotal >= metaEnvioGratis ? (
                  <>
                    ¡Has desbloqueado{' '}
                    <span className="font-extrabold">ENVÍO GRATIS!</span> 🎉
                  </>
                ) : (
                  <>
                    Agrega{' '}
                    <span className="font-extrabold">
                      ${(metaEnvioGratis - subtotal).toFixed(2)}
                    </span>{' '}
                    más para{' '}
                    <span className="font-extrabold">ENVÍO GRATIS</span>
                  </>
                )}
              </p>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E3BBEA]/40">
                <div
                  className="h-full rounded-full bg-[#5C1056] transition-all duration-500 ease-out"
                  style={{ width: `${progresoEnvio}%` }}
                />
              </div>
            </div>
          </div>

          {/* PRODUCTOS */}
          <div className="flex-1 divide-y divide-[#5C1056]/10 overflow-y-auto px-5 py-2">

            {cart.length === 0 ? (
              <div className="space-y-3 py-24 text-center text-[#5C1056]/50">
                <ShoppingBag className="mx-auto h-12 w-12 stroke-1" />
                <p className="text-sm font-medium">
                  Tu carrito dulce está vacío
                </p>
              </div>
            ) : (
              cart.map((item) => {
                const precioUnitario = getNumericPrice(item.price);

                return (
                  <div key={item.id} className="flex items-start gap-4 py-5">

                    {/* IMAGEN */}
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#5C1056]/10 bg-white shadow-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* INFORMACIÓN */}
                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-[15px] font-bold capitalize leading-snug text-[#5C1056]">
                            {item.name}
                          </h4>

                          {item.categoria && (
                            <p className="mt-0.5 text-xs text-[#5C1056]/65">
                              Sabor: {item.categoria}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="cursor-pointer p-1 text-[#5C1056]/50 transition-colors hover:text-red-500"
                          title="Eliminar producto"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.75]" />
                        </button>
                      </div>

                      {/* CANTIDAD Y PRECIO */}
                      <div className="mt-3 flex items-center justify-between">

                        <div className="flex items-center rounded-full border border-[#5C1056]/30 bg-white px-1 py-0.5">

                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#5C1056] transition-colors hover:bg-[#E3BBEA]/40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>

                          <span className="px-3 text-xs font-bold text-[#5C1056]">
                            {item.cantidad}
                          </span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#5C1056] transition-colors hover:bg-[#E3BBEA]/40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>

                        </div>

                        <span className="text-[15px] font-bold text-[#5C1056]">
                          {formatPrice(precioUnitario * item.cantidad)}
                        </span>
                      </div>

                      {/* PERSONALIZAR */}
                      <button
                        type="button"
                        onClick={() => setIsCheckoutOpen(true)}
                        className="mt-3 w-full cursor-pointer rounded-full bg-[#5C1056] px-4 py-2 text-center text-xs font-semibold text-white transition-all hover:bg-[#420B3E]"
                      >
                        Personalizar dedicatoria o entrega ✨
                      </button>

                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* FOOTER MORADO */}
          {cart.length > 0 && (
            <div className="relative bg-[#5C1056] px-6 pb-5 pt-4 text-white">

              {/* ONDA SVG */}
              <div className="pointer-events-none absolute -top-4 left-0 w-full overflow-hidden leading-none">
                <svg
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                  className="relative block h-4 w-full fill-[#5C1056]"
                >
                  <path d="M0,40 C300,110 900,-20 1200,40 L1200,120 L0,120 Z" />
                </svg>
              </div>

              {/* CUPÓN */}
              <div className="mb-3">
                <button
                  type="button"
                  onClick={() => setShowPromo(!showPromo)}
                  className="flex w-full cursor-pointer items-center justify-between py-1 text-sm font-semibold hover:opacity-90"
                >
                  <span>Agregar código promocional</span>

                  <Plus
                    className={`h-4 w-4 transition-transform ${
                      showPromo ? 'rotate-45' : ''
                    }`}
                  />
                </button>

                {showPromo && (
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Escribe tu cupón aquí..."
                    className="mt-2 w-full rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                  />
                )}
              </div>

              {/* RESUMEN */}
              <div className="mb-4 space-y-1 text-sm">

                <div className="flex items-center justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span className="text-base font-bold">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-white/85">
                  <span>Envío estimado</span>
                  <span className="font-semibold">
                    {envio === 0 ? '¡GRATIS!' : formatPrice(envio)}
                  </span>
                </div>

              </div>

              {/* BOTÓN FINALIZAR */}
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E8C372] px-6 py-3.5 text-base font-extrabold text-[#5C1056] shadow-md transition-all hover:bg-[#F0D28E] hover:shadow-lg"
              >
                Finalizar Pedido
              </button>

             <p className="pt-4 text-center text-[11px] font-medium text-white/95">
  Pedido 100% fresco y hecho a mano • Confirmación directa
</p>
            </div>
          )}

        </div>
      </div>

      {/* MODAL CHECKOUT */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#35102F]/80 p-3 backdrop-blur-[2px] sm:p-6">
          <div className="my-auto w-full max-w-[980px] overflow-hidden rounded-2xl bg-[#FFFDFE] shadow-[0_28px_90px_rgba(53,16,47,.50)]">
            <div className="flex items-center justify-between border-b-4 border-[#E63B8B] bg-[#861A4B] px-6 py-5 sm:px-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#F8DF4A]">Checkout</p>
                <h2 className="mt-1 text-[26px] font-bold leading-tight text-white sm:text-[30px]">Finalizar Pedido Dulce</h2>
              </div>
              <button onClick={() => setIsCheckoutOpen(false)} aria-label="Cerrar" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#861A4B]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={enviarPedidoWhatsApp} className="grid max-h-[82vh] overflow-y-auto md:grid-cols-[minmax(0,1fr)_340px]">
              <div className="space-y-7 bg-white px-6 py-6 sm:px-8">
                <section>
                  <h3 className="text-sm font-bold text-[#35102F]">Datos de contacto</h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-[#625B60]">
                      Nombre completo *
                      <span className="relative mt-2 block">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#861A4B]/55" />
                        <input required name="nombre" value={formData.nombre} onChange={handleInputChange} placeholder="Laura Mendoza" className="h-11 w-full rounded-lg border border-[#35102F]/15 pl-9 pr-3 text-sm normal-case tracking-normal text-[#35102F] outline-none focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10" />
                      </span>
                    </label>
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-[#625B60]">
                      Teléfono / WhatsApp *
                      <span className="relative mt-2 block">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#861A4B]/55" />
                        <input required type="tel" name="telefono" value={formData.telefono} onChange={handleInputChange} placeholder="+58 414 7654321" className="h-11 w-full rounded-lg border border-[#35102F]/15 pl-9 pr-3 text-sm normal-case tracking-normal text-[#35102F] outline-none focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10" />
                      </span>
                    </label>
                  </div>
                </section>

                <section className="border-t border-[#35102F]/10 pt-7">
                  <h3 className="text-sm font-bold text-[#35102F]">Entrega</h3>
                  <label className="mt-4 block text-[11px] font-semibold uppercase tracking-wide text-[#625B60]">
                    Dirección / referencia *
                    <span className="relative mt-2 block">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#861A4B]/55" />
                      <input required name="direccion" value={formData.direccion} onChange={handleInputChange} placeholder="Av. Principal, edificio, referencia..." className="h-11 w-full rounded-lg border border-[#35102F]/15 pl-9 pr-3 text-sm normal-case tracking-normal text-[#35102F] outline-none focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10" />
                    </span>
                  </label>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-[#625B60]">
                      Fecha *
                      <span className="relative mt-2 block">
                        <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#861A4B]/55" />
                        <input required type="date" name="fecha" value={formData.fecha} onChange={handleInputChange} className="h-11 w-full rounded-lg border border-[#35102F]/15 pl-9 pr-3 text-sm normal-case tracking-normal text-[#35102F] outline-none focus:border-[#861A4B]" />
                      </span>
                    </label>
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-[#625B60]">
                      Hora aproximada *
                      <span className="relative mt-2 block">
                        <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#861A4B]/55" />
                        <select name="hora" value={formData.hora} onChange={handleInputChange} className="h-11 w-full appearance-none rounded-lg border border-[#35102F]/15 pl-9 pr-3 text-sm normal-case tracking-normal text-[#35102F] outline-none focus:border-[#861A4B]">
                          <option>Mañana (10:00 AM - 12:00 PM)</option>
                          <option>Tarde (02:00 PM - 05:00 PM)</option>
                          <option>Noche (05:00 PM - 07:00 PM)</option>
                        </select>
                      </span>
                    </label>
                  </div>
                </section>

                <section className="border-t border-[#35102F]/10 pt-7">
                  <h3 className="text-sm font-bold text-[#35102F]">Notas del pedido</h3>
                  <div className="relative mt-3">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-[#861A4B]/55" />
                    <textarea name="notas" rows="3" value={formData.notas} onChange={handleInputChange} placeholder="Mensaje para la torta, alergias o indicaciones especiales..." className="w-full resize-none rounded-lg border border-[#35102F]/15 py-2.5 pl-9 pr-3 text-sm text-[#35102F] outline-none focus:border-[#861A4B] focus:ring-2 focus:ring-[#861A4B]/10" />
                  </div>
                </section>
              </div>

              <aside className="border-t border-[#861A4B]/15 bg-[#FFF1F7] px-6 py-6 md:border-l md:border-t-0">
                <h3 className="text-sm font-bold text-[#35102F]">Resumen</h3>
                <div className="mt-4 space-y-3 rounded-xl border border-[#861A4B]/10 bg-white p-4 text-sm text-[#625B60]">
                  <div className="flex justify-between"><span>Productos ({totalItemsCount})</span><span className="font-semibold text-[#35102F]">{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between"><span>Envío</span><span className="font-semibold text-[#35102F]">{envio === 0 ? 'Gratis' : formatPrice(envio)}</span></div>
                  <div className="flex items-end justify-between border-t border-[#35102F]/10 pt-4">
                    <span className="font-bold text-[#35102F]">Total</span>
                    <span className="text-[24px] font-bold leading-none text-[#861A4B]">{formatPrice(total)}</span>
                  </div>
                </div>

                <h3 className="mt-7 text-sm font-bold text-[#35102F]">Método de pago</h3>
                <div className="mt-3 grid gap-2">
                  {['WhatsApp / Yape', 'Transferencia', 'Efectivo al entregar'].map((metodo) => (
                    <button key={metodo} type="button" onClick={() => setFormData({ ...formData, metodoPago: metodo })} className={`rounded-lg border px-3 py-3 text-left text-xs font-semibold transition ${formData.metodoPago === metodo ? 'border-[#861A4B] bg-white text-[#861A4B] shadow-sm' : 'border-[#35102F]/15 bg-[#FFFDFE] text-[#625B60] hover:border-[#861A4B]/50'}`}>
                      {metodo}
                    </button>
                  ))}
                </div>

                <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#861A4B] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(134,26,75,.22)] transition hover:bg-[#35102F]">
                  Confirmar y enviar por WhatsApp
                </button>
                <p className="mt-3 text-center text-[11px] leading-4 text-[#625B60]">Revisaremos disponibilidad y coordinaremos contigo.</p>
              </aside>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}