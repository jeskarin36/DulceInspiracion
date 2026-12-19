import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="w-full min-h-[75vh] flex flex-col items-center justify-center px-4 py-16 font-sans text-center bg-white">
      
      {/* Ilustración / Icono temático */}
      <div className="relative mb-6">
        <span className="text-[120px] sm:text-[150px] font-black text-secondary leading-none select-none">
          404
        </span>
        {/* Emoji de postre flotando/cayéndose en el centro */}
        <div className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl animate-bounce">
          🍰
        </div>
      </div>

      {/* Mensajes de error */}
      <h1 className="text-2xl sm:text-3xl font-black text-primary tracking-tight max-w-md mx-auto">
        ¡Ups! Este postre no está en el menú
      </h1>
      
      <p className="mt-3 text-xs sm:text-sm font-medium text-slate-500 max-w-sm mx-auto leading-relaxed">
        La página que estás buscando se ha esfumado como el azúcar glass o nunca existió. ¡No te preocupes, la cocina sigue abierta!
      </p>

      {/* Botones de acción */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <Link
          to="/"
          className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-bold text-xs px-6 h-12 rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
        >
          <Home className="h-4 w-4" />
          Regresar al Inicio
        </Link>
        
        <button
          onClick={() => window.history.back()}
          className="w-full sm:w-auto border border-slate-200 hover:border-slate-300 text-slate-600 font-bold text-xs px-6 h-12 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver atrás
        </button>
      </div>

    </div>
  );
}