# 📚 DOCUMENTACIÓN CONSOLIDADA - FONOCAROH

> **Guía completa del sistema e-commerce para fonoaudiología**

---

## 🎯 **QUICK START (5 minutos)**

### **1. Setup inicial**
```bash
npm install
cp .env.example .env
npm run hash-password "tu_contraseña_admin"
# Editar .env con el hash generado
```

### **2. Base de datos**
```bash
# Crear BD MySQL: CREATE DATABASE fonocaroh;
npm run setup
npm run test  # Debe mostrar: "🎉 ¡TODOS LOS TESTS PASARON!"
```

### **3. Iniciar**
```bash
npm run dev
# Sitio: http://localhost:3000
# Admin: http://localhost:3000/admin
```

---

## 🎛️ **PANEL DE ADMINISTRACIÓN**

### **Acceso**
- **URL:** `/admin`
- **Email:** Configurado en `.env` (ADMIN_EMAIL)
- **Password:** Hash configurado en `.env` (ADMIN_PASSWORD_HASH)

### **Funcionalidades Disponibles**

#### **💰 Gestión de Descuentos** (`/admin/descuentos`)
- ✅ Crear reglas por volumen (2+ productos = 5%, etc.)
- ✅ Configurar fechas de vigencia
- ✅ Límites máximos de descuento
- ✅ Activar/desactivar reglas
- ✅ Validaciones automáticas

#### **💳 Configuración de Pagos** (`/admin/pagos`)
- ✅ Estado de conexiones Mercado Pago
- ✅ Verificar credenciales WebPay
- ✅ Testing de conectividad
- ✅ Instrucciones de configuración

#### **📦 Gestión de Productos** (`/admin/productos`)
- ✅ CRUD completo de productos
- ✅ Categorías y filtros
- ✅ Control de stock
- ✅ Imágenes y descripiones

---

## 💳 **CONFIGURACIÓN DE PAGOS**

### **Mercado Pago (Configurado y Funcional)**

#### **Para Testing:**
```bash
# En .env
NUXT_PUBLIC_MP_PUBLIC_KEY=TEST-tu-public-key
NUXT_MP_ACCESS_TOKEN=TEST-tu-access-token
```

#### **Para Producción:**
1. Ir a https://www.mercadopago.cl/developers
2. Crear aplicación y obtener credenciales reales
3. Configurar en .env:
```bash
NUXT_PUBLIC_MP_PUBLIC_KEY=APP_USR-tu-public-key-real
NUXT_MP_ACCESS_TOKEN=APP_USR-tu-access-token-real
```

#### **Testing de Integración:**
- Página de prueba: `/arma-tu-cajita` → Agregar productos → `/checkout`
- Usar tarjetas test de Mercado Pago
- Verificar que redirecciona correctamente

### **WebPay Plus (Opcional)**
Para integración con Transbank:
```bash
NUXT_WEBPAY_COMMERCE_CODE=tu-commerce-code
NUXT_WEBPAY_API_KEY=tu-api-key
NUXT_WEBPAY_ENVIRONMENT=production
```

---

## 🛒 **FUNCIONALIDADES E-COMMERCE**

### **"Arma tu Cajita"** (`/arma-tu-cajita`)
- ✅ Catálogo dinámico de productos
- ✅ Filtros por categoría y búsqueda
- ✅ Descuentos automáticos por volumen
- ✅ Carrito persistente (localStorage)
- ✅ Cálculo dinámico de precios

### **Sistema de Descuentos**
```javascript
// Configurado desde admin, ejemplo:
2+ productos = 5% descuento
3+ productos = 10% descuento
4+ productos = 15% descuento
5+ productos = 20% descuento
```

### **Checkout** (`/checkout`)
- ✅ Formulario completo (datos, envío, pago)
- ✅ Validaciones en tiempo real
- ✅ Integración Mercado Pago real
- ✅ Manejo de errores y estados
- ✅ Confirmación por email (configurar SMTP)

### **Páginas de Resultado**
- ✅ `/pago/exitoso` - Confirmación de compra
- ✅ `/pago/fallido` - Manejo de errores
- ✅ `/pago/pendiente` - Pagos pendientes

---

## 🔒 **SEGURIDAD IMPLEMENTADA**

### **Autenticación Admin**
- ✅ **Bcrypt hash** (salt rounds: 12) para contraseñas
- ✅ **JWT + Refresh tokens** (15min access + 7 días refresh)
- ✅ **HttpOnly cookies** para mayor seguridad
- ✅ **Rate limiting** contra timing attacks

### **APIs Protegidas**
- ✅ **Middleware de autenticación** en todas las rutas admin
- ✅ **Validación de inputs** robusta
- ✅ **SQL injection protection** con prepared statements
- ✅ **CORS configurado** apropiadamente

### **Generación de Credenciales**
```bash
# Generar contraseña hash
npm run hash-password "tu_contraseña_segura"

# Generar JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🗄️ **BASE DE DATOS**

### **Configuración MySQL**
```bash
# Variables en .env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=fonocaroh
DB_PORT=3306
```

### **Inicialización Automática**
```bash
npm run setup
# Crea tabla discount_rules con datos por defecto
# Ejecuta migraciones desde database/migrations/
```

### **Tablas Creadas**
- `discount_rules` - Reglas de descuento administrables
- Fallback a JSON si BD no disponible

### **Backup (Producción)**
```bash
# Backup diario automático
mysqldump -u user -p fonocaroh > backup_$(date +%Y%m%d).sql
```

---

## 🚀 **DESPLIEGUE EN PRODUCCIÓN**

### **Pre-requisitos**
1. ✅ Testing pasando: `npm run test`
2. ✅ Build exitoso: `npm run build`
3. ✅ Variables de entorno de producción configuradas
4. ✅ Base de datos MySQL en servidor
5. ✅ Certificado SSL configurado

### **Hostinger VPS - Pasos Simplificados**

#### **1. Preparar Servidor**
```bash
# Conectar SSH
ssh root@tu-ip

# Instalar dependencias
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt-get install -y nodejs nginx mysql-server
npm install -g pm2
```

#### **2. Deploy Aplicación**
```bash
# Subir código compilado
npm run build
# Transferir .output/ al servidor

# En servidor
cd /var/www/fonocaroh
npm install --production
pm2 start ecosystem.config.js
```

#### **3. Configurar Nginx**
```nginx
# /etc/nginx/sites-available/fonocaroh
server {
    listen 443 ssl http2;
    server_name tu-dominio.com;

    ssl_certificate /etc/letsencrypt/live/tu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tu-dominio.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### **4. SSL con Let's Encrypt**
```bash
apt install certbot python3-certbot-nginx
certbot --nginx -d tu-dominio.com
```

### **Variables Producción**
```bash
# .env en servidor
NODE_ENV=production
NUXT_PUBLIC_BASE_URL=https://tu-dominio.com
ADMIN_PASSWORD_HASH=$2b$12$tu_hash_real
JWT_SECRET=tu_jwt_64_caracteres_aleatorio
NUXT_PUBLIC_MP_PUBLIC_KEY=APP_USR-tu-key-real
NUXT_MP_ACCESS_TOKEN=APP_USR-tu-token-real
```

---

## 🧪 **TESTING Y VALIDACIÓN**

### **Testing Automatizado**
```bash
npm run test
# Verifica:
# ✅ Seguridad (bcrypt, JWT)
# ✅ Base de datos (conexión, tablas)
# ✅ Pagos (configuración MP)
# ✅ Variables de entorno
```

### **Testing Manual**
1. **E-commerce completo:**
   - Agregar productos → Ver descuentos → Checkout → Pago exitoso
2. **Admin panel:**
   - Login → Gestionar descuentos → Verificar pagos
3. **Responsive:**
   - Probar en móviles y tablets

---

## 🆘 **TROUBLESHOOTING**

### **Problemas Comunes**

#### **"Database connection failed"**
```bash
# Verificar MySQL corriendo
systemctl status mysql
systemctl start mysql

# Verificar credenciales
mysql -u root -p
```

#### **"JWT Secret not configured"**
```bash
# Verificar .env tiene JWT_SECRET
grep JWT_SECRET .env

# Generar nuevo si falta
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### **"Mercado Pago errors"**
```bash
# Verificar logs
npm run dev  # En desarrollo
pm2 logs fonocaroh  # En producción

# Verificar credenciales
grep MP_PUBLIC_KEY .env
```

#### **"Admin login fails"**
```bash
# Regenerar hash de contraseña
npm run hash-password "nueva_contraseña"
# Actualizar ADMIN_PASSWORD_HASH en .env
```

### **Logs Útiles**
```bash
# Desarrollo
npm run dev  # Ver logs en consola

# Producción
pm2 logs fonocaroh
pm2 monit
tail -f /var/log/nginx/error.log
```

---

## 📊 **COMANDOS DE UTILIDAD**

### **NPM Scripts Disponibles**
```bash
npm run dev           # Desarrollo
npm run build         # Build producción
npm run preview       # Preview build
npm run start         # Iniciar producción

# Utilidades
npm run setup         # Inicializar BD
npm run test          # Testing completo
npm run hash-password # Generar hash password
```

### **Base de Datos**
```bash
# Reinicializar BD
npm run setup

# Backup manual
mysqldump -u user -p fonocaroh > backup.sql

# Restaurar backup
mysql -u user -p fonocaroh < backup.sql
```

---

## 📞 **SOPORTE**

### **Documentación Adicional**
- 📖 **Guía completa:** `PRODUCTION_GUIDE.md`
- 🚀 **Futuras mejoras:** `ROADMAP_FUTURAS_MEJORAS.md`
- 📋 **Resumen implementación:** `IMPLEMENTATION_SUMMARY.md`

### **Contacto**
- 🌐 **Web:** https://fonocaroh.com
- 📧 **Soporte:** admin@fonocaroh.com
- 💬 **Issues:** [GitHub Issues](../../issues)

---

**🎉 Sistema 100% funcional y listo para producción** ✨