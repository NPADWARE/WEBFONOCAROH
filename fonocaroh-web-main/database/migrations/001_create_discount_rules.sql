-- Crear tabla de reglas de descuento
CREATE TABLE IF NOT EXISTS discount_rules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  min_items INT NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  max_discount DECIMAL(10,2) NULL, -- Descuento máximo en pesos
  active BOOLEAN DEFAULT TRUE,
  start_date DATE NULL,
  end_date DATE NULL,
  description TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  -- Validaciones
  CONSTRAINT check_percentage CHECK (percentage >= 0 AND percentage <= 100),
  CONSTRAINT check_min_items CHECK (min_items >= 1),
  CONSTRAINT check_max_discount CHECK (max_discount IS NULL OR max_discount >= 0),
  CONSTRAINT check_dates CHECK (start_date IS NULL OR end_date IS NULL OR start_date <= end_date)
);

-- Insertar reglas por defecto
INSERT INTO discount_rules (name, min_items, percentage, description) VALUES
('Descuento Básico', 2, 5.00, 'Descuento inicial por compra de 2 o más productos'),
('Descuento Intermedio', 3, 10.00, 'Descuento mejorado por compra de 3 o más productos'),
('Descuento Avanzado', 4, 15.00, 'Descuento avanzado por compra de 4 o más productos'),
('Descuento Premium', 5, 20.00, 'Descuento máximo por compra de 5 o más productos');

-- Crear índices para optimizar consultas
CREATE INDEX idx_discount_active ON discount_rules(active);
CREATE INDEX idx_discount_min_items ON discount_rules(min_items);
CREATE INDEX idx_discount_dates ON discount_rules(start_date, end_date);