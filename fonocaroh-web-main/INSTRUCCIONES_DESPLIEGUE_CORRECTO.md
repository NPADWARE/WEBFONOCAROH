# 🚀 Instrucciones para Despliegue Correcto en Hostinger

## ⚠️ PROBLEMA ACTUAL

Los archivos JavaScript y CSS no se están cargando porque:
- La carpeta `_nuxt/` no se subió completamente
- Las imágenes no se subieron
- El archivo `.htaccess` actualizado no está en el servidor

**Errores vistos**: `MIME type 'text/html'` significa que los archivos **NO EXISTEN** en el servidor.

---

## 📂 PASO 1: Eliminar TODO el Contenido Antiguo (CRÍTICO)

**⚠️ MUY IMPORTANTE**: Debes eliminar TODO primero, de lo contrario los archivos nuevos no se subirán correctamente.

### En Hostinger File Manager:

1. Ve a: **Panel de Hostinger → File Manager**
2. Navega a: **`public_html/`** (o el directorio raíz de tu sitio)
3. **Selecciona TODO** (Ctrl+A o checkbox en la parte superior)
4. Haz clic en **"Delete"** / **"Eliminar"**
5. **Confirma la eliminación**

### ✅ Verificación:
- La carpeta `public_html/` debe quedar **COMPLETAMENTE VACÍA**
- No debe haber NINGÚN archivo ni carpeta

---

## 📤 PASO 2: Subir Archivos Nuevos COMPLETOS

### Opción A: File Manager de Hostinger (RECOMENDADO)

1. **Ve a la carpeta local**:
   ```
   C:\Users\bryan\Documents\FONOCAROH\my-project\.output\public\
   ```

2. **Selecciona TODO el contenido DENTRO de la carpeta public**:
   - ✅ Carpeta `_nuxt/` (con 95 archivos JS/CSS)
   - ✅ Carpeta `img/` (con todas las imágenes)
   - ✅ Carpeta `about/`
   - ✅ Carpeta `admin/`
   - ✅ Carpeta `blog/`
   - ✅ Carpeta `checkout/`
   - ✅ Carpeta `contact/`
   - ✅ Carpeta `courses/`
   - ✅ Y TODAS las demás carpetas y archivos
   - ✅ Archivo `.htaccess` (IMPORTANTE)
   - ✅ Archivos `200.html`, `404.html`
   - ✅ Archivo `favicon.ico`
   - ✅ Archivo `robots.txt`
   - ✅ Archivo `sitemap.xml`

3. **Comprime TODO en un archivo ZIP**:
   - Selecciona todo el contenido
   - Clic derecho → "Comprimir en..." / "Send to → Compressed folder"
   - Nómbralo: `fonocaroh-deploy.zip`

4. **Sube el ZIP a Hostinger**:
   - En File Manager de Hostinger
   - Ve a `public_html/`
   - Clic en **"Upload"** / **"Subir"**
   - Arrastra `fonocaroh-deploy.zip`
   - **Espera que termine de subir al 100%**

5. **Extrae el ZIP**:
   - Clic derecho en `fonocaroh-deploy.zip`
   - Selecciona **"Extract"** / **"Extraer"**
   - Asegúrate de extraer EN `public_html/` (no en una subcarpeta)
   - Elimina el archivo `fonocaroh-deploy.zip` después

### Opción B: FTP (FileZilla u otro)

1. **Configura tu cliente FTP**:
   - Host: `ftp.fonocaroh.com` (o el que te dio Hostinger)
   - Usuario: Tu usuario FTP de Hostinger
   - Contraseña: Tu contraseña FTP
   - Puerto: 21

2. **Conecta y navega**:
   - Lado izquierdo (local): `C:\Users\bryan\Documents\FONOCAROH\my-project\.output\public\`
   - Lado derecho (servidor): `public_html/`

3. **Selecciona TODO y arrastra**:
   - Selecciona todo el contenido del lado izquierdo
   - Arrastra al lado derecho
   - **IMPORTANTE**: Configura FileZilla para:
     - Sobrescribir archivos existentes
     - Transferir archivos ocultos (`.htaccess`)

4. **Espera que termine**:
   - No cierres FileZilla hasta que TODO se haya subido
   - Verifica el log que no haya errores

---

## ✅ PASO 3: Verificar que los Archivos se Subieron Correctamente

### En Hostinger File Manager, verifica que existan:

1. **Carpeta `_nuxt/`**:
   ```
   public_html/_nuxt/
   ```
   - Debe tener **aproximadamente 95 archivos**
   - Verifica que existan archivos como:
     - `BXj5Be4N.js`
     - `entry.BB6gdr-o.css`
     - `default.C7pbsM9v.css`

2. **Carpeta `img/`**:
   ```
   public_html/img/
   ```
   - Debe tener subcarpetas:
     - `logos/` (con fonocaroh.jpg, cenad-logo.jpg, etc.)
     - `cursos/`
     - `docentes/`
     - `instructors/`

3. **Archivo `.htaccess`**:
   ```
   public_html/.htaccess
   ```
   - ⚠️ Este archivo puede estar OCULTO
   - En File Manager, activa "Mostrar archivos ocultos"
   - Verifica que tenga contenido (no esté vacío)

4. **Archivos HTML**:
   ```
   public_html/index.html
   public_html/200.html
   public_html/404.html
   ```

### 🔍 Checklist de Verificación:

- [ ] Carpeta `_nuxt/` existe con ~95 archivos
- [ ] Carpeta `img/` existe con subcarpetas
- [ ] Archivo `.htaccess` existe y no está vacío
- [ ] Archivo `index.html` existe en la raíz
- [ ] Carpetas de páginas existen: `about/`, `courses/`, `contact/`, etc.

---

## 🧹 PASO 4: Limpiar Caché de Hostinger

1. Ve a: **Panel de Hostinger → Tu sitio web**
2. Busca la sección **"Performance"** / **"Rendimiento"** o **"Website"**
3. Encuentra la opción **"Clear Cache"** / **"Limpiar Caché"** / **"Purge Cache"**
4. Haz clic en **"Clear All Cache"** / **"Limpiar todo el caché"**
5. **Espera 2-3 minutos** para que se limpie

---

## 🌐 PASO 5: Limpiar Caché del Navegador

### Método 1: Forzar Recarga (Más Fácil)
```
Windows: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

### Método 2: Modo Incógnito
1. Abre una ventana de incógnito/privada
2. Visita: https://fonocaroh.com

### Método 3: Limpiar Caché Completo
1. Navegador → Configuración → Privacidad
2. "Limpiar datos de navegación"
3. Selecciona:
   - ✅ Caché de imágenes y archivos
   - ✅ Cookies y datos de sitios
4. Rango de tiempo: **"Todo el tiempo"**
5. Limpia

---

## 🔍 PASO 6: Verificar que Todo Funciona

Abre: https://fonocaroh.com

### ✅ Deberías ver:
- ✅ Sitio con colores y diseño correcto (Tailwind CSS funcionando)
- ✅ Menú de navegación bien formateado
- ✅ Imágenes cargando correctamente
- ✅ Sin errores en la consola del navegador (F12)
- ✅ Enlaces de redes sociales funcionando

### ❌ Si ves errores:

#### Error: "MIME type 'text/html'"
**Causa**: Los archivos NO se subieron correctamente
**Solución**: Repite desde el PASO 1

#### Error: "404 Not Found"
**Causa**: La estructura de carpetas es incorrecta
**Solución**:
- Verifica que los archivos estén en `public_html/` NO en `public_html/public/`
- La estructura debe ser: `public_html/_nuxt/`, NO `public_html/public/_nuxt/`

#### Imágenes con error 422
**Causa**: La carpeta `img/` no se subió
**Solución**: Sube manualmente la carpeta `img/` desde `.output/public/img/`

---

## 🆘 Troubleshooting

### Problema: El ZIP no se puede extraer
**Solución**:
- Sube los archivos por FTP (Opción B)
- O sube carpeta por carpeta manualmente

### Problema: Archivo .htaccess no se ve
**Solución**:
- En File Manager, ve a: Settings → Show Hidden Files
- Activa "Mostrar archivos ocultos"
- El archivo `.htaccess` debería aparecer

### Problema: Subo los archivos pero sigue sin funcionar
**Solución**:
1. Verifica que los archivos estén en `public_html/` directamente
2. NO deben estar en `public_html/public/` ni en `public_html/.output/`
3. La estructura correcta es:
   ```
   public_html/
   ├── _nuxt/
   ├── img/
   ├── about/
   ├── .htaccess
   ├── index.html
   └── ... (otros archivos)
   ```

---

## 📊 Estructura Final Esperada en Hostinger

```
public_html/
├── .htaccess                    ← Archivo importante
├── 200.html
├── 404.html
├── favicon.ico
├── index.html
├── robots.txt
├── sitemap.xml
├── _nuxt/                       ← 95 archivos JS/CSS
│   ├── BXj5Be4N.js
│   ├── entry.BB6gdr-o.css
│   ├── default.C7pbsM9v.css
│   └── ... (92 archivos más)
├── img/                         ← Todas las imágenes
│   ├── logos/
│   │   ├── fonocaroh.jpg
│   │   ├── cenad-logo.jpg
│   │   ├── biofotonica.png
│   │   ├── escuela-peruana.png
│   │   ├── medical-prime.jpg
│   │   └── enterex.jpg
│   ├── cursos/
│   ├── docentes/
│   └── instructors/
├── about/
│   └── index.html
├── admin/
├── blog/
├── checkout/
├── contact/
├── courses/
└── ... (otras carpetas)
```

---

## 🎯 Resumen Rápido

1. **Elimina TODO** en `public_html/`
2. **Sube TODO** desde `.output/public/`
3. **Verifica** que `_nuxt/`, `img/`, `.htaccess` existan
4. **Limpia caché** de Hostinger
5. **Fuerza recarga** en navegador (`Ctrl + Shift + R`)

---

**Fecha**: 11 de Noviembre de 2025
**Archivos listos en**: `C:\Users\bryan\Documents\FONOCAROH\my-project\.output\public\`
**Total de archivos en _nuxt**: 95
**Total de imágenes**: ~50+

✅ **Todos los archivos están listos y correctos localmente**
⚠️ **Solo necesitas subirlos correctamente a Hostinger**
