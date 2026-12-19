-- Up (Aplicar migración)

CREATE TABLE IF NOT EXISTS postres (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    imagen_url VARCHAR(255),
    categoria VARCHAR(50) NOT NULL, -- 'tortas', 'quesillos', 'mini-postres', etc.
    ingredientes TEXT[] DEFAULT '{}', -- Array de textos: ['Huevo', 'Leche condensada']
    disponible BOOLEAN NOT NULL DEFAULT TRUE,
    destacado BOOLEAN NOT NULL DEFAULT FALSE,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    
    -- Para manejar tamaños (Pequeño, Mediano, Grande) con precios dinámicos si lo necesitas.
    -- Guardará algo como: [{"tamano": "Grande", "precio_adicional": 5.00}]
    tamanos JSONB DEFAULT '[]'::jsonb, 
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices para optimizar las búsquedas rápidas en tu e-commerce
CREATE INDEX IF NOT EXISTS idx_postres_categoria ON postres(categoria);
CREATE INDEX IF NOT EXISTS idx_postres_disponible ON postres(disponible);


