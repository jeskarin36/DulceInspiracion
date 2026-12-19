import React, { useState, useRef, useEffect } from 'react';
import {
  X, Save, CheckCircle2, AlertCircle,
  Upload, Cake
} from 'lucide-react';
import { createPostreReq, getPostreByIdReq, updatePostreReq } from '../api/postres.api';

export default function NuevoPostre({ isOpen, onClose, productId, onSuccess }) {
  const esEdicion = Boolean(productId);

  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '0.00',
    categoria: '',
    disponible: true,
    destacado: false,
    rating: '5.0',
  });

  const [imagenFile, setImagenFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);

  const [ingredienteInput, setIngredienteInput] = useState('');
  const [ingredientes, setIngredientes] = useState([]);

  const [tamanoInput, setTamanoInput] = useState('');
  const [tamanos, setTamanos] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  useEffect(() => {
    if (isOpen) {
      setStatus({ type: null, message: '' });
      if (esEdicion && productId) {
        const cargarPostre = async () => {
          try {
            const res = await getPostreByIdReq(productId);
            const p = res.data;

            setFormData({
              nombre: p.nombre || '',
              descripcion: p.descripcion || '',
              precio: p.precio ? p.precio.toString() : '0.00',
              categoria: p.categoria || '',
              disponible: p.disponible ?? true,
              destacado: p.destacado ?? false,
              rating: p.rating ? p.rating.toString() : '5.0',
            });

            let ingredientesFinales = [];
            try {
              let parsed = typeof p.ingredientes === 'string' ? JSON.parse(p.ingredientes) : p.ingredientes;
              if (typeof parsed === 'string') parsed = JSON.parse(parsed);
              ingredientesFinales = Array.isArray(parsed) ? parsed : [];
            } catch (e) {
              ingredientesFinales = typeof p.ingredientes === 'string'
                ? p.ingredientes.replace(/[\[\]"]/g, '').split(',').map(i => i.trim()).filter(Boolean)
                : [];
            }

            let tamanosFinales = [];
            try {
              let parsed = typeof p.tamanos === 'string' ? JSON.parse(p.tamanos) : p.tamanos;
              if (typeof parsed === 'string') parsed = JSON.parse(parsed);
              tamanosFinales = Array.isArray(parsed) ? parsed : [];
            } catch (e) {
              tamanosFinales = typeof p.tamanos === 'string'
                ? p.tamanos.replace(/[\[\]"]/g, '').split(',').map(t => t.trim()).filter(Boolean)
                : [];
            }

            setIngredientes(ingredientesFinales);
            setTamanos(tamanosFinales);

            if (p.imagen_url) {
              setPreviewUrl(p.imagen_url);
            }
          } catch (error) {
            console.error("Error al cargar el postre para editar:", error);
            setStatus({ type: 'error', message: 'No se pudo cargar la información del postre.' });
          }
        };
        cargarPostre();
      } else {
        setFormData({
          nombre: '',
          descripcion: '',
          precio: '0.00',
          categoria: '',
          disponible: true,
          destacado: false,
          rating: '5.0',
        });
        setIngredientes([]);
        setTamanos([]);
        setImagenFile(null);
        setPreviewUrl('');
      }
    }
  }, [isOpen, productId, esEdicion]);

  if (!isOpen) return null;

  const isFormInvalid = () => {
    return (
      !formData.nombre.trim() ||
      !formData.categoria.trim() ||
      (!imagenFile && !previewUrl) ||
      !formData.precio ||
      parseFloat(formData.precio) <= 0
    );
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagenFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removerImagen = () => {
    setImagenFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const agregarIngrediente = (e) => {
    e.preventDefault();
    if (ingredienteInput.trim() && !ingredientes.includes(ingredienteInput.trim())) {
      setIngredientes([...ingredientes, ingredienteInput.trim()]);
      setIngredienteInput('');
    }
  };

  const removerIngrediente = (indexToRemove) => {
    setIngredientes(ingredientes.filter((_, index) => index !== indexToRemove));
  };

  const agregarTamano = (e) => {
    e.preventDefault();
    if (tamanoInput.trim() && !tamanos.includes(tamanoInput.trim())) {
      setTamanos([...tamanos, tamanoInput.trim()]);
      setTamanoInput('');
    }
  };

  const removerTamano = (indexToRemove) => {
    setTamanos(tamanos.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    const data = new FormData();
    data.append('nombre', formData.nombre.trim());
    data.append('descripcion', formData.descripcion.trim());
    data.append('precio', parseFloat(formData.precio).toFixed(2));
    data.append('categoria', formData.categoria.trim());
    data.append('disponible', formData.disponible);
    data.append('destacado', formData.destacado);
    data.append('rating', parseFloat(formData.rating).toFixed(1));
    data.append('ingredientes', JSON.stringify(ingredientes));
    data.append('tamanos', JSON.stringify(tamanos));

    if (imagenFile) {
      data.append('imagen', imagenFile);
    }

    try {
      if (esEdicion) {
        await updatePostreReq(productId, data);
      } else {
        await createPostreReq(data);
      }

      setStatus({ type: 'success', message: '¡Guardado con éxito!' });
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 800);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.error || 'Error al guardar el postre.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#2A0827]/55 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[94vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-2xl border border-white/70 bg-[#FBF8F4] shadow-[0_32px_90px_rgba(42,8,39,.38)]">
        <header className="flex shrink-0 items-center justify-between border-b border-[#E8C372]/30 bg-[#5C1056] px-5 py-5 shadow-[0_8px_24px_rgba(92,16,86,.18)] sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8C372]/50 bg-[#E63B8B] text-white shadow-[0_6px_16px_rgba(230,59,139,.28)]">
              <Cake className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold leading-5 text-white/75">Catálogo / Productos</p>
              <h3 className="mt-1 font-heading text-2xl font-bold leading-tight tracking-tight text-white">
                {esEdicion ? 'Editar postre' : 'Nuevo postre de la casa'}
              </h3>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20">
            <X className="h-4 w-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto">
          {status.message && (
            <div className={`mx-5 mt-5 flex items-center gap-2.5 rounded-xl border p-3 text-sm sm:mx-7 ${
              status.type === 'success' ? 'border-[#9FDCD3] bg-[#DDF4F1] text-[#0E6F65]' : 'border-[#F2C3CB] bg-[#FFF0F2] text-[#B33A4C]'
            }`}>
              {status.type === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
              <span className="font-semibold">{status.message}</span>
            </div>
          )}

          <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-5">
              <section className="rounded-2xl border border-[#E8DDD4] bg-white p-5 shadow-[0_2px_12px_rgba(62,41,33,.04)]">
                <div className="mb-5">
                  <h4 className="text-base font-bold text-[#3E2921]">Información del producto</h4>
                  <p className="mt-1 text-sm leading-5 text-[#6F5A4F]">Estos datos aparecen en el catálogo y en la ficha de compra.</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Nombre del postre <span className="text-[#C90061]">*</span></label>
                    <input type="text" name="nombre" required value={formData.nombre} onChange={handleChange} placeholder="Ej. Torta selva negra" className="h-12 w-full rounded-xl border border-[#CFC1B7] px-3.5 text-[15px] text-[#3E2921] placeholder:text-[#806C61] outline-none transition focus:border-[#EA0E7A] focus:ring-4 focus:ring-[#EA0E7A]/10" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Descripción</label>
                    <textarea name="descripcion" rows={5} value={formData.descripcion} onChange={handleChange} placeholder="Describe el sabor, la presentación y qué hace especial a este postre..." className="w-full resize-y rounded-xl border border-[#CFC1B7] px-3.5 py-3 text-[15px] leading-6 text-[#3E2921] placeholder:text-[#806C61] outline-none transition focus:border-[#EA0E7A] focus:ring-4 focus:ring-[#EA0E7A]/10" />
                    <p className="mt-1.5 text-right text-xs text-[#6F5A4F]">{formData.descripcion.length} caracteres</p>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#E8DDD4] bg-white p-5 shadow-[0_2px_12px_rgba(62,41,33,.04)]">
                <h4 className="text-base font-bold text-[#3E2921]">Ingredientes y opciones</h4>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Ingredientes</label>
                    <div className="flex gap-2">
                      <input type="text" value={ingredienteInput} onChange={(e) => setIngredienteInput(e.target.value)} placeholder="Ej. Chocolate" className="h-11 min-w-0 flex-1 rounded-xl border border-[#CFC1B7] px-3 text-[15px] text-[#3E2921] placeholder:text-[#806C61] outline-none focus:border-[#16AFA4]" />
                      <button type="button" onClick={agregarIngrediente} className="rounded-xl bg-[#168C84] px-3 text-sm font-bold text-white hover:bg-[#129C93]">Añadir</button>
                    </div>
                    <div className="mt-2 flex min-h-14 flex-wrap content-start gap-1.5 rounded-xl border border-dashed border-[#DCCBBB] bg-[#FCF9F5] p-2">
                      {ingredientes.map((ing, idx) => (
                        <span key={idx} className="flex items-center gap-1 rounded-full border border-[#EFE2D4] bg-white px-2.5 py-1 text-xs font-semibold text-[#5E4A3F]">{ing}<button type="button" onClick={() => removerIngrediente(idx)} className="text-[#B3A296] hover:text-[#D35468]"><X className="h-3 w-3" /></button></span>
                      ))}
                      {!ingredientes.length && <span className="px-1 py-1 text-sm italic text-[#6F5A4F]">Sin ingredientes agregados</span>}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Tamaños / porciones</label>
                    <div className="flex gap-2">
                      <input type="text" value={tamanoInput} onChange={(e) => setTamanoInput(e.target.value)} placeholder="Ej. Familiar" className="h-11 min-w-0 flex-1 rounded-xl border border-[#CFC1B7] px-3 text-[15px] text-[#3E2921] placeholder:text-[#806C61] outline-none focus:border-[#16AFA4]" />
                      <button type="button" onClick={agregarTamano} className="rounded-xl bg-[#168C84] px-3 text-sm font-bold text-white hover:bg-[#129C93]">Añadir</button>
                    </div>
                    <div className="mt-2 flex min-h-14 flex-wrap content-start gap-1.5 rounded-xl border border-dashed border-[#DCCBBB] bg-[#FCF9F5] p-2">
                      {tamanos.map((tam, idx) => (
                        <span key={idx} className="flex items-center gap-1 rounded-full border border-[#EFE2D4] bg-white px-2.5 py-1 text-xs font-semibold text-[#5E4A3F]">{tam}<button type="button" onClick={() => removerTamano(idx)} className="text-[#B3A296] hover:text-[#D35468]"><X className="h-3 w-3" /></button></span>
                      ))}
                      {!tamanos.length && <span className="px-1 py-1 text-sm italic text-[#6F5A4F]">Sin tamaños agregados</span>}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <section className="rounded-2xl border border-[#E8DDD4] bg-white p-5 shadow-[0_2px_12px_rgba(62,41,33,.04)]">
                <h4 className="mb-4 text-base font-bold text-[#3E2921]">Imagen</h4>
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                {!previewUrl ? (
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="flex h-52 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCCBBB] bg-[#FCF9F5] px-5 text-center transition hover:border-[#EA0E7A] hover:bg-[#FFF5F9]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCE1EB] text-[#EA0E7A]"><Upload className="h-5 w-5" /></span>
                    <span className="mt-3 text-base font-bold text-[#5C1056]">Añadir foto del producto</span>
                    <span className="mt-1 text-sm leading-5 text-[#6F5A4F]">Recomendado: 1200 × 1200 px<br />JPG o PNG</span>
                  </button>
                ) : (
                  <div className="relative h-52 overflow-hidden rounded-xl bg-[#F3ECEF]">
                    <img src={previewUrl} alt="Vista previa" className="h-full w-full object-cover" />
                    <button type="button" onClick={removerImagen} className="absolute right-2 top-2 rounded-full bg-[#D35468] p-2 text-white shadow-lg hover:bg-[#C3475C]"><X className="h-3.5 w-3.5" /></button>
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-[#E8DDD4] bg-white p-5 shadow-[0_2px_12px_rgba(62,41,33,.04)]">
                <h4 className="mb-4 text-base font-bold text-[#3E2921]">Organización</h4>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Categoría <span className="text-[#C90061]">*</span></label>
                    <input type="text" name="categoria" required list="categorias-sugeridas" value={formData.categoria} onChange={handleChange} placeholder="Ej. Tortas" className="h-11 w-full rounded-xl border border-[#CFC1B7] px-3 text-[15px] text-[#3E2921] placeholder:text-[#806C61] outline-none focus:border-[#EA0E7A]" />
                    <datalist id="categorias-sugeridas"><option value="Tortas" /><option value="Quesillos" /><option value="Gelatina" /><option value="Galletas" /><option value="Brownies" /></datalist>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#4A342C]">Precio <span className="text-[#C90061]">*</span></label>
                    <div className="flex h-11 items-center rounded-xl border border-[#CFC1B7] focus-within:border-[#EA0E7A] focus-within:ring-4 focus-within:ring-[#EA0E7A]/10">
                      <span className="pl-3 text-[15px] font-bold text-[#806C61]">$</span>
                      <input type="number" name="precio" required step="0.01" min="0.00" value={formData.precio} onChange={handleChange} className="h-full min-w-0 flex-1 rounded-xl px-2 text-[15px] font-semibold text-[#3E2921] outline-none" />
                    </div>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#E8DDD4] bg-white p-5 shadow-[0_2px_12px_rgba(62,41,33,.04)]">
                <h4 className="mb-3 text-base font-bold text-[#3E2921]">Estado de venta</h4>
                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E8DDD4] p-3">
                    <div><span className="block text-sm font-bold text-[#3E2921]">Disponible</span><span className="text-sm text-[#6F5A4F]">Visible para comprar</span></div>
                    <input type="checkbox" name="disponible" checked={formData.disponible} onChange={handleChange} className="h-4 w-4 accent-[#16AFA4]" />
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E8DDD4] p-3">
                    <div><span className="block text-sm font-bold text-[#3E2921]">Destacado</span><span className="text-sm text-[#6F5A4F]">Promocionar en inicio</span></div>
                    <input type="checkbox" name="destacado" checked={formData.destacado} onChange={handleChange} className="h-4 w-4 accent-[#EA0E7A]" />
                  </label>
                </div>
              </section>
            </aside>
          </div>

          <footer className="sticky bottom-0 flex items-center justify-between border-t border-[#E8DDD4] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
            <p className="hidden text-sm text-[#6F5A4F] sm:block">Los campos marcados con * son obligatorios.</p>
            <div className="ml-auto flex gap-2">
              <button type="button" onClick={onClose} className="h-10 rounded-xl px-4 text-sm font-bold text-[#806C61] hover:bg-[#F6F1ED]">Cancelar</button>
              <button type="submit" disabled={isSubmitting || isFormInvalid()} className="flex h-10 items-center gap-2 rounded-xl bg-[#EA0E7A] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(234,14,122,.25)] hover:bg-[#C90E68] disabled:cursor-not-allowed disabled:opacity-50">
                <Save className="h-4 w-4" /> {isSubmitting ? 'Guardando...' : (esEdicion ? 'Actualizar producto' : 'Guardar producto')}
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
}