# 🚀 GUÍA DE PRODUCCIÓN - FONOCAROH

## ✅ **PRE-DESPLIEGUE CHECKLIST**

### **1. Configuración de Seguridad**
```bash
# Generar contraseña hash para admin
node scripts/hash-password.js "tu_contraseña_super_segura"

# Actualizar .env con credenciales reales
JWT_SECRET=tu_jwt_secret_de_64_caracteres_generado_aleatoriamente
ADMIN_EMAIL=admin@fonocaroh.com
ADMIN_PASSWORD_HASH=$2b$12$hash_generado_arriba
```

### **2. Base de Datos**
```bash
# Crear base de datos en servidor
mysql -u root -p
CREATE DATABASE fonocaroh;
GRANT ALL PRIVILEGES ON fonocaroh.* TO 'fonocaroh_user'@'%';
FLUSH PRIVILEGES;

# Inicializar tablas
node scripts/init-database.js
```

### **3. Mercado Pago (Producción)**
```bash
# Obtener credenciales reales en https://www.mercadopago.cl/developers
NUXT_PUBLIC_MP_PUBLIC_KEY=APP_USR-tu-public-key-real
NUXT_MP_ACCESS_TOKEN=APP_USR-tu-access-token-real
```

### **4. Testing Pre-Producción**
```bash
# Ejecutar tests completos
node scripts/test-system.js

# Debe mostrar: "🎉 ¡TODOS LOS TESTS PASARON!"
```

---

## 🌐 **VARIABLES DE ENTORNO PRODUCCIÓN**

### **Archivo .env (Producción)**
```bash
# ===== BASE =====
NODE_ENV=production
NUXT_PUBLIC_BASE_URL=https://tu-dominio.com

# ===== SEGURIDAD =====
ADMIN_EMAIL=admin@fonocaroh.com
ADMIN_PASSWORD_HASH=$2b$12$tu_hash_real
JWT_SECRET=tu_jwt_secret_de_64_caracteres_aleatorio

# ===== BASE DE DATOS =====
DB_HOST=tu-servidor-mysql.com
DB_USER=fonocaroh_user
DB_PASSWORD=contraseña_super_segura
DB_NAME=fonocaroh
DB_PORT=3306

# ===== MERCADO PAGO PRODUCCIÓN =====
NUXT_PUBLIC_MP_PUBLIC_KEY=APP_USR-tu-public-key-real
NUXT_MP_ACCESS_TOKEN=APP_USR-tu-access-token-real

# ===== WEBPAY PRODUCCIÓN =====
NUXT_WEBPAY_COMMERCE_CODE=tu-commerce-code-real
NUXT_WEBPAY_API_KEY=tu-api-key-real
NUXT_WEBPAY_ENVIRONMENT=production

# ===== ANALYTICS =====
NUXT_PUBLIC_GTAG_ID=G-TU-GOOGLE-ANALYTICS-ID
```

---

## 🏗️ **DESPLIEGUE EN HOSTINGER (VPS)**

### **1. Preparar Servidor**
```bash
# Conectar por SSH
ssh root@tu-ip-servidor

# Actualizar sistema
apt update && apt upgrade -y

# Instalar Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt-get install -y nodejs

# Instalar PM2 para procesos
npm install -g pm2

# Instalar Nginx
apt install nginx -y

# Instalar MySQL (si no está)
apt install mysql-server -y
```

### **2. Subir Código**
```bash
# En tu máquina local
npm run build

# Comprimir proyecto (excluir node_modules)
tar -czf fonocaroh.tar.gz --exclude='node_modules' --exclude='.git' .

# Subir al servidor (usar FileZilla o SCP)
scp fonocaroh.tar.gz root@tu-ip:/var/www/

# En el servidor
cd /var/www
tar -xzf fonocaroh.tar.gz
mv proyecto-extraido fonocaroh
cd fonocaroh
npm install --production
```

### **3. Configurar PM2**
```bash
# Crear ecosystem.config.js
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'fonocaroh',
    script: '.output/server/index.mjs',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      NITRO_PORT: 3000
    },
    max_memory_restart: '1G',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
}
EOF

# Crear directorio de logs
mkdir logs

# Iniciar aplicación
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### **4. Configurar Nginx**
```bash
# Crear configuración
cat > /etc/nginx/sites-available/fonocaroh << 'EOF'
server {
    listen 80;
    server_name tu-dominio.com www.tu-dominio.com;

    # Redirigir HTTP a HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name tu-dominio.com www.tu-dominio.com;

    # SSL Configuration (usar Certbot para Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/tu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tu-dominio.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_comp_level 6;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Static files
    location /_nuxt/ {
        alias /var/www/fonocaroh/.output/public/_nuxt/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /img/ {
        alias /var/www/fonocaroh/.output/public/img/;
        expires 1y;
        add_header Cache-Control "public";
    }

    # Main app
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Habilitar sitio
ln -s /etc/nginx/sites-available/fonocaroh /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### **5. SSL con Let's Encrypt**
```bash
# Instalar Certbot
apt install certbot python3-certbot-nginx -y

# Obtener certificado
certbot --nginx -d tu-dominio.com -d www.tu-dominio.com

# Auto-renovación
crontab -e
# Agregar: 0 3 * * * /usr/bin/certbot renew --quiet
```

---

## 📊 **MONITOREO POST-DESPLIEGUE**

### **1. Logs del Sistema**
```bash
# Ver logs de la aplicación
pm2 logs fonocaroh

# Ver logs de Nginx
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# Ver estado de procesos
pm2 status
pm2 monit
```

### **2. Testing en Producción**
```bash
# Verificar que el sitio carga
curl -I https://tu-dominio.com

# Verificar API de descuentos
curl https://tu-dominio.com/api/discounts/active

# Verificar admin (debe redirigir a login)
curl -I https://tu-dominio.com/admin
```

### **3. Backup Automático**
```bash
# Script de backup diario
cat > /root/backup-fonocaroh.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/fonocaroh"
mkdir -p $BACKUP_DIR

# Backup de base de datos
mysqldump -u fonocaroh_user -p'contraseña' fonocaroh > $BACKUP_DIR/db_$DATE.sql

# Backup de archivos
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/fonocaroh

# Limpiar backups antiguos (mantener 7 días)
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completado: $DATE"
EOF

chmod +x /root/backup-fonocaroh.sh

# Programar backup diario
echo "0 2 * * * /root/backup-fonocaroh.sh" | crontab -
```

---

## 🚨 **TROUBLESHOOTING COMÚN**

### **Error: Cannot connect to database**
```bash
# Verificar MySQL corriendo
systemctl status mysql
systemctl start mysql

# Verificar credenciales
mysql -u fonocaroh_user -p
```

### **Error: JWT Secret not configured**
```bash
# Verificar .env tiene JWT_SECRET
grep JWT_SECRET /var/www/fonocaroh/.env

# Reiniciar app después de cambios
pm2 restart fonocaroh
```

### **Mercado Pago no funciona**
```bash
# Verificar credenciales en logs
pm2 logs fonocaroh | grep -i mercado

# Verificar que son credenciales APP_USR (no TEST)
grep MP_PUBLIC_KEY /var/www/fonocaroh/.env
```

### **Sitio lento**
```bash
# Verificar uso de memoria
pm2 monit
free -h

# Verificar logs de Nginx
tail -f /var/log/nginx/access.log
```

---

## 🎯 **CHECKLIST FINAL**

- [ ] ✅ Tests pasan: `node scripts/test-system.js`
- [ ] 🔒 HTTPS configurado y funcionando
- [ ] 💳 Mercado Pago con credenciales reales
- [ ] 🗄️ Base de datos con respaldo programado
- [ ] 📊 PM2 corriendo en modo cluster
- [ ] 🌐 Nginx con compresión y cache
- [ ] 📈 Google Analytics configurado
- [ ] 🔄 Auto-renovación SSL programada
- [ ] 📱 Sitio responsive en móviles
- [ ] 🛒 Flujo de compra completo probado

**¡El sistema está listo para recibir ventas reales! 🎉**