# 🎯 FONOCAROH - Plataforma E-learning y E-commerce

> **Plataforma completa para especialización en fonoaudiología con sistema de ventas integrado**

![Nuxt 3](https://img.shields.io/badge/Nuxt-3.x-00DC82.svg)
![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D.svg)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1.svg)
![Mercado Pago](https://img.shields.io/badge/Mercado%20Pago-API-0080FF.svg)

## 🚀 **Características Principales**

- ✅ **Sistema de Descuentos Administrable** - Panel admin para configurar descuentos por volumen
- ✅ **Pagos Reales con Mercado Pago** - Integración completa con checkout y webhooks
- ✅ **Seguridad Robusta** - Autenticación JWT + bcrypt, refresh tokens
- ✅ **"Arma tu Cajita"** - E-commerce de productos fonoaudiológicos
- ✅ **SEO Optimizado** - Meta tags, sitemap, structured data
- ✅ **Admin Dashboard** - Gestión completa de productos, descuentos y configuración
- ✅ **Responsive Design** - Diseño adaptativo para móviles y desktop

## 🛠️ **Stack Tecnológico**

- **Frontend:** Nuxt 3 + Vue 3 + TailwindCSS
- **Backend:** Nitro Server + API Routes
- **Base de Datos:** MySQL 8.x
- **Pagos:** Mercado Pago + WebPay Plus (Transbank)
- **Autenticación:** JWT + bcrypt
- **Deployment:** PM2 + Nginx + SSL

## ⚡ **Instalación Rápida**

### **1. Clonar y Configurar**
```bash
git clone <repository-url> fonocaroh
cd fonocaroh
npm install
```

### **2. Configurar Variables de Entorno**
```bash
# Copiar ejemplo y editar
cp .env.example .env

# Generar contraseña hash para admin
npm run hash-password "tu_contraseña_admin"

# Editar .env con las credenciales generadas
```

### **3. Inicializar Base de Datos**
```bash
# Crear base de datos MySQL
mysql -u root -p
CREATE DATABASE fonocaroh;
quit

# Inicializar tablas y datos
npm run setup
```

### **4. Testing del Sistema**
```bash
# Verificar que todo está configurado correctamente
npm run test

# Debe mostrar: "🎉 ¡TODOS LOS TESTS PASARON!"
```

### **5. Iniciar Desarrollo**
```bash
npm run dev
```

🌐 **Sitio:** http://localhost:3000
🔧 **Admin:** http://localhost:3000/admin

## 📋 **Comandos Disponibles**

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview de build
npm run start        # Iniciar producción

# Scripts de utilidad
npm run setup        # Inicializar base de datos
npm run test         # Testing completo del sistema
npm run hash-password # Generar hash de contraseña
```

## 🎛️ **Panel de Administración**

### **Acceso Admin**
- **URL:** `/admin`
- **Email:** Configurado en `.env` (`ADMIN_EMAIL`)
- **Password:** Hash configurado en `.env` (`ADMIN_PASSWORD_HASH`)

### **Funcionalidades Admin**
- 📦 **Productos:** Gestión completa del catálogo
- 💰 **Descuentos:** Configuración de reglas por volumen
- 💳 **Pagos:** Estado de conexiones y configuración
- 📝 **Blog:** Gestión de contenido
- ⚙️ **Configuración:** Settings generales del sitio

## 💳 **Configuración de Pagos**

### **Mercado Pago (Recomendado)**
```bash
# 1. Crear cuenta en https://www.mercadopago.cl/developers
# 2. Obtener credenciales y configurar en .env:

NUXT_PUBLIC_MP_PUBLIC_KEY=TEST-tu-public-key  # Para testing
NUXT_MP_ACCESS_TOKEN=TEST-tu-access-token     # Para testing

# Para producción usar credenciales APP_USR-
```

### **WebPay Plus (Transbank)**
```bash
NUXT_WEBPAY_COMMERCE_CODE=597055555532  # Testing
NUXT_WEBPAY_ENVIRONMENT=integration     # Testing
```

## 🗄️ **Base de Datos**

### **Tablas Principales**
- `discount_rules` - Reglas de descuento administrables
- `products` - Catálogo de productos (JSON fallback incluido)

### **Migraciones**
```bash
# Archivo: database/migrations/001_create_discount_rules.sql
# Ejecutar con: npm run setup
```

## 🔒 **Seguridad Implementada**

- ✅ **Contraseñas hasheadas** con bcrypt (salt rounds: 12)
- ✅ **JWT con refresh tokens** (15min access + 7 días refresh)
- ✅ **Cookies httpOnly** seguras
- ✅ **Rate limiting** contra timing attacks
- ✅ **Validación de inputs** en todas las APIs
- ✅ **SQL injection protection** con prepared statements

## 🚀 **Despliegue en Producción**

### **Guía Completa**
Ver archivo: `PRODUCTION_GUIDE.md`

### **Checklist Pre-Producción**
```bash
# 1. Testing completo
npm run test

# 2. Build optimizado
npm run build

# 3. Variables de entorno de producción configuradas
# 4. Base de datos en servidor configurada
# 5. Certificado SSL configurado
# 6. PM2 + Nginx configurados
```

## 📊 **Funcionalidades E-commerce**

### **"Arma tu Cajita"**
- 🛒 Catálogo de productos fonoaudiológicos
- 💰 Descuentos automáticos por volumen (2-5+ productos)
- 🎯 Filtros por categoría y búsqueda
- 📱 Carrito persistente (localStorage)
- 💳 Checkout completo con múltiples métodos de pago

### **Sistema de Descuentos**
- 📈 Configurable desde admin
- 🎯 Basado en cantidad de productos
- 💸 Límites máximos opcionales
- 📅 Fechas de vigencia configurables
- ✅ Activación/desactivación instantánea

## 🎨 **Diseño y UX**

- 🎨 **TailwindCSS** con componentes personalizados
- 📱 **Responsive** - Mobile-first design
- ⚡ **Performance** optimizado con lazy loading
- 🎯 **Conversión** optimizada con CTAs estratégicos
- 🌈 **Gradientes** y animaciones sutiles

## 📈 **SEO y Marketing**

- 🔍 **Meta tags** dinámicos por página
- 🗺️ **Sitemap** automático
- 📊 **Structured data** para rich snippets
- 🎯 **Landing pages** competitivas
- 📱 **Social media** cards optimizadas

## 🆘 **Soporte y Troubleshooting**

### **Problemas Comunes**

**Database connection failed:**
```bash
# Verificar MySQL corriendo y credenciales
mysql -u root -p
systemctl status mysql
```

**JWT Secret not configured:**
```bash
# Generar nuevo secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Mercado Pago errors:**
```bash
# Verificar credenciales en logs
npm run dev
# Revisar consola para errores de MP
```

### **Logs Útiles**
```bash
# En desarrollo
npm run dev  # Logs en consola

# En producción
pm2 logs fonocaroh
tail -f /var/log/nginx/error.log
```

## 📚 **Documentación Adicional**

- 📖 **Setup Completo:** `SETUP_PAGOS.md`
- 🚀 **Producción:** `PRODUCTION_GUIDE.md`
- 🔧 **Admin:** `ADMIN_SETUP.md`
- 🗄️ **MySQL:** `MYSQL_MIGRATION.md`

## 🤝 **Contribuir**

1. Fork del proyecto
2. Crear rama para feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 **Licencia**

Este proyecto es propietario de FONOCAROH.

## 📞 **Contacto**

- 🌐 **Web:** https://fonocaroh.com
- 📧 **Email:** admin@fonocaroh.com
- 💬 **Soporte:** [Crear Issue](../../issues)

---

**🎉 ¡Sistema completo y listo para recibir ventas reales! 🚀**