CREATE TABLE IF NOT EXISTS etapas_proceso (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    hash_actual VARCHAR(64)
);

CREATE TABLE IF NOT EXISTS historial_etapas (
    id SERIAL PRIMARY KEY,
    etapa_id INTEGER REFERENCES etapas_proceso(id) ON DELETE CASCADE,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    hash_anterior VARCHAR(64),
    hash_nuevo VARCHAR(64) NOT NULL,
    fecha_cambio TIMESTAMPTZ DEFAULT NOW()
);
