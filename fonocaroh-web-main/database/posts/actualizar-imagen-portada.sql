-- Actualizar imagen de portada del artículo de Fotobiomodulación
-- Ejecutar este UPDATE en phpMyAdmin

UPDATE posts
SET image = '/img/blog/portada-blog-fonocaroh.jpeg'
WHERE slug = 'laser-fotobiomodulacion-fonoaudiologia-vale-pena-inversion-guia-valor-precios-criterios-clave';

-- Verificar que se actualizó correctamente
SELECT id, title, slug, image FROM posts
WHERE slug = 'laser-fotobiomodulacion-fonoaudiologia-vale-pena-inversion-guia-valor-precios-criterios-clave';
