# Imágenes de Cursos - FONOCAROH

Esta carpeta contiene todas las imágenes relacionadas con los cursos y programas de formación.

## 📁 Estructura de Carpetas

```
public/img/cursos/
├── landing/              # Imágenes para la landing page de cursos
├── deglucion/           # Curso de Evaluación de la Deglución
├── disfagia/            # Curso de Rehabilitación de Disfagia
├── fotobiomodulacion/   # Cursos de Fotobiomodulación
├── ela/                 # Curso Avanzado en ELA
├── nutricion/           # Curso de Nutrición Alternativa
├── pasantias/           # Pasantías en Fonoaudiología
└── ebooks/              # E-Books y recursos digitales
```

## 🖼️ Convenciones de Nomenclatura

### Para la Landing Page de Cursos:
- `curso-[nombre]-hero.jpg` - Imagen principal del curso
- `curso-[nombre]-card.jpg` - Imagen para la tarjeta del curso
- `curso-[nombre]-thumbnail.jpg` - Miniatura (400x300px recomendado)

### Para Páginas Individuales de Cursos:
- `modulo-[numero]-[tema].jpg` - Imágenes de módulos
- `instructor-[nombre].jpg` - Fotos de instructores
- `certificado-preview.jpg` - Vista previa del certificado

## 📐 Especificaciones Técnicas

### Tamaños Recomendados:
- **Cards de la landing**: 400x300px o 800x600px
- **Hero sections**: 1200x600px
- **Módulos**: 600x400px
- **Instructores**: 400x400px (cuadrada)

### Formatos:
- **JPG**: Para fotos e imágenes complejas
- **PNG**: Para imágenes con transparencias
- **WebP**: Para optimización (si es compatible)

## 🎨 Ejemplos de Uso

```vue
<!-- En la landing page -->
<img src="/img/cursos/landing/evaluacion-deglucion-card.jpg" alt="Curso Evaluación de la Deglución">

<!-- En página individual del curso -->
<img src="/img/cursos/deglucion/modulo-1-anatomia.jpg" alt="Módulo 1: Anatomía">
```

## 📝 Notas

- Todas las imágenes deben estar optimizadas para web
- Usar nombres descriptivos y consistentes
- Mantener una calidad visual uniforme
- Considerar versiones responsive para diferentes dispositivos