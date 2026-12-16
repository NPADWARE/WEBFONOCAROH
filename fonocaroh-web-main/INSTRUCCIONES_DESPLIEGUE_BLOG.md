# Instrucciones para Desplegar el Blog en Hostinger

## ✅ Completado en Base de Datos
- [x] Tabla `posts` creada
- [x] Artículo "Láser/Fotobiomodulación" insertado

## 📋 Pasos para Completar el Despliegue

### Paso 1: Actualizar Credenciales de MySQL en Archivos PHP

Debes editar **2 archivos PHP** y reemplazar las credenciales:

#### Archivo 1: `public/api/posts/index.php`
Líneas 7-10:
```php
$host = 'srv1435.hstgr.io';
$user = 'u634446541_TU_USUARIO_REAL'; // ⚠️ Cambia esto
$pass = 'TU_CONTRASEÑA_REAL'; // ⚠️ Cambia esto
$db   = 'u634446541_fonocaroh';
```

#### Archivo 2: `public/api/posts/get.php`
Líneas 7-10:
```php
$host = 'srv1435.hstgr.io';
$user = 'u634446541_TU_USUARIO_REAL'; // ⚠️ Cambia esto
$pass = 'TU_CONTRASEÑA_REAL'; // ⚠️ Cambia esto
$db   = 'u634446541_fonocaroh';
```

### Paso 2: Hacer Build del Proyecto

En tu terminal local:

```bash
npm run build
```

Esto generará la carpeta `.output/` con todos los archivos compilados.

### Paso 3: Subir Archivos a Hostinger

Usando **File Manager** o **FTP**, sube estos archivos/carpetas a tu hosting:

#### Desde la carpeta `.output/public/`:
- Sube todo el contenido a tu carpeta raíz de Hostinger (ej: `public_html/`)
- **IMPORTANTE**: Asegúrate de que la carpeta `api/posts/` con los 2 archivos PHP se suba correctamente

#### Estructura esperada en Hostinger:
```
public_html/
├── api/
│   └── posts/
│       ├── index.php  ← CRUCIAL
│       └── get.php    ← CRUCIAL
├── _nuxt/
├── img/
├── index.html
└── ... (otros archivos)
```

### Paso 4: Verificar Permisos

En Hostinger File Manager:
1. Click derecho en la carpeta `api/posts/`
2. "Change Permissions" / "Cambiar permisos"
3. Asegúrate de que los archivos .php tengan permisos **644** o **755**

### Paso 5: Probar el Blog

Visita estas URLs:

1. **API de posts (debe mostrar JSON):**
   ```
   https://www.fonocaroh.com/api/posts/index.php
   ```
   Deberías ver: `{"posts":[...],"pagination":{...}}`

2. **Página del blog:**
   ```
   https://www.fonocaroh.com/blog
   ```
   Deberías ver el artículo del láser

3. **Artículo individual:**
   ```
   https://www.fonocaroh.com/blog/laser-fotobiomodulacion-fonoaudiologia-vale-pena-inversion-guia-valor-precios-criterios-clave
   ```

## 🐛 Solución de Problemas

### Si ves "No se encontraron artículos":
1. Verifica que los archivos PHP se hayan subido a `api/posts/`
2. Prueba acceder directamente al API: `https://www.fonocaroh.com/api/posts/index.php`
3. Si el API da error, revisa las credenciales de MySQL en los archivos PHP

### Si el API da error 500:
1. Revisa los **logs de error** en Hostinger (Panel → Sitios Web → tu sitio → Logs)
2. Verifica que las credenciales de MySQL sean correctas
3. Asegúrate de que tu IP está autorizada en MySQL remoto (o usa "Cualquier host")

### Si ves error de conexión MySQL:
1. Ve a Hostinger → MySQL Remoto
2. Añade "Cualquier host" (⚠️ temporalmente) o tu IP actual
3. Verifica el nombre de usuario y contraseña de MySQL

## ✅ Checklist Final

- [ ] Credenciales MySQL actualizadas en `index.php`
- [ ] Credenciales MySQL actualizadas en `get.php`
- [ ] Build ejecutado (`npm run build`)
- [ ] Archivos `.output/public/` subidos a Hostinger
- [ ] Carpeta `api/posts/` existe en Hostinger con los 2 archivos PHP
- [ ] API funciona: https://www.fonocaroh.com/api/posts/index.php
- [ ] Blog carga: https://www.fonocaroh.com/blog
- [ ] Artículo se visualiza correctamente

## 📞 Si Necesitas Ayuda

Si algo no funciona:
1. Verifica los logs de error en Hostinger
2. Prueba el API directamente en el navegador
3. Revisa que las credenciales MySQL sean correctas

¡El blog está casi listo! Solo necesitas completar estos pasos. 🚀
