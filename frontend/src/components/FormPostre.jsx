import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../api/config';

export default function FormPostre() {
  const { id } = useParams(); // Captura el ID si existe en la URL
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  // Estados del formulario
  const [form, setForm] = useState({
    nombre: '',
    categoria: '',
    precio: '',
    descripcion: '',
    imagen_url: '',
    ingredientes: [],
    tamanos: [],
    rating: 5,
    disponible: true,
  });

  // Si es edición, cargamos los datos del postre al montar el componente
  useEffect(() => {
    if (esEdicion) {
      axios.get(`${API_URL}/postres/${id}`)
        .then(res => {
          const p = res.data;
          setForm({
            nombre: p.nombre || '',
            categoria: p.categoria || '',
            precio: p.precio || '',
            descripcion: p.descripcion || '',
            imagen_url: p.imagen_url || '',
            ingredientes: typeof p.ingredientes === 'string' ? JSON.parse(p.ingredientes) : (p.ingredientes || []),
            tamanos: typeof p.tamanos === 'string' ? JSON.parse(p.tamanos) : (p.tamanos || []),
            rating: p.rating || 5,
            disponible: p.disponible ?? true,
          });
        })
        .catch(err => console.error("Error al cargar postre para editar:", err));
    }
  }, [id, esEdicion]);

  // Manejador para enviar el formulario (Crear o Actualizar)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (esEdicion) {
        // Petición PUT para actualizar el backend existente
        await axios.put(`${API_URL}/postres/${id}`, form);
        alert('¡Postre actualizado con éxito! 🍰');
      } else {
        // Petición POST para crear uno nuevo
        await axios.post(`${API_URL}/postres`, form);
        alert('¡Postre creado con éxito! 🍰');
      }
      navigate('/'); // Redirigir al panel de administración
    } catch (error) {
      console.error("Error al guardar el postre:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="...">
      {/* Cambiar dinámicamente los textos de la interfaz */}
      <h2 className="text-2xl font-black">
        {esEdicion ? 'Editar Postre de la Casa' : 'Nuevo Postre de la Casa'}
      </h2>
      
      {/* ... Tus inputs actuales enlazados al estado 'form' ... */}
      
      <button type="submit" className="...">
        {esEdicion ? 'Guardar Cambios' : 'Subir Catálogo'}
      </button>
    </form>
  );
}