-- Base de datos para FONOCAROH
-- Compatible con MySQL de Hostinger

-- Tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    long_description TEXT,
    category VARCHAR(100) NOT NULL DEFAULT 'general',
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    original_price DECIMAL(10,2) DEFAULT NULL,
    image VARCHAR(500) DEFAULT NULL,
    features JSON DEFAULT NULL,
    badge VARCHAR(100) DEFAULT NULL,
    badge_color VARCHAR(50) DEFAULT 'blue',
    in_stock BOOLEAN DEFAULT true,
    stock_quantity INT DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_active (active),
    INDEX idx_featured (featured)
);

-- Tabla de cursos
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    long_description TEXT,
    category VARCHAR(100) NOT NULL DEFAULT 'general',
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    original_price DECIMAL(10,2) DEFAULT NULL,
    image VARCHAR(500) DEFAULT NULL,
    duration VARCHAR(100) DEFAULT NULL,
    level VARCHAR(50) DEFAULT 'principiante',
    instructor VARCHAR(255) DEFAULT NULL,
    featured BOOLEAN DEFAULT false,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_active (active),
    INDEX idx_featured (featured),
    INDEX idx_level (level)
);

-- Tabla de posts/blog
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'general',
    tags JSON DEFAULT NULL,
    author VARCHAR(255) DEFAULT 'FONOCAROH',
    image VARCHAR(500) DEFAULT NULL,
    featured BOOLEAN DEFAULT false,
    published BOOLEAN DEFAULT true,
    active BOOLEAN DEFAULT true,
    views INT DEFAULT 0,
    likes INT DEFAULT 0,
    read_time INT DEFAULT 0,
    seo_title VARCHAR(255) DEFAULT NULL,
    seo_description TEXT DEFAULT NULL,
    seo_keywords TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    published_at TIMESTAMP DEFAULT NULL,
    INDEX idx_slug (slug),
    INDEX idx_category (category),
    INDEX idx_published (published),
    INDEX idx_active (active),
    INDEX idx_featured (featured),
    INDEX idx_published_at (published_at)
);

-- Tabla de configuración del sitio
CREATE TABLE IF NOT EXISTS site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (setting_key)
);

-- Insertar configuración por defecto
INSERT INTO site_settings (setting_key, setting_value) VALUES
('site_config', '{
    "site": {
        "name": "FONOCAROH",
        "description": "Centro especializado en neurorehabilitación fonoaudiológica",
        "url": "https://fonocaroh.com",
        "email": "contacto@fonocaroh.com",
        "phone": "+56 9 1234 5678",
        "address": "Dirección de FONOCAROH, Santiago, Chile",
        "logo": "/img/logo.png",
        "favicon": "/favicon.ico"
    },
    "social": {
        "instagram": "https://instagram.com/fonocaroh",
        "facebook": "https://facebook.com/fonocaroh",
        "linkedin": "https://linkedin.com/company/fonocaroh",
        "youtube": "",
        "twitter": ""
    },
    "business": {
        "hours": "Lunes a Viernes 9:00 - 18:00",
        "timezone": "America/Santiago",
        "currency": "CLP",
        "language": "es",
        "country": "Chile"
    },
    "features": {
        "blog": true,
        "courses": true,
        "products": true,
        "appointments": false,
        "newsletter": true,
        "analytics": true
    },
    "seo": {
        "keywords": "fonoaudiología, neurorehabilitación, terapia del habla, deglución, fotobiomodulación",
        "ogImage": "/img/og-image.jpg",
        "analyticsId": ""
    },
    "maintenance": {
        "enabled": false,
        "message": "Sitio web en mantenimiento. Volveremos pronto."
    }
}')
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);