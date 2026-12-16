<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Configuración de base de datos
// IMPORTANTE: Actualiza estos valores con tus credenciales reales
$host = 'srv1435.hstgr.io';
$user = 'u634446541_adminfonocaroh'; // Cambia esto
$pass = 'FonoAdmin2024!'; // Cambia esto
$db   = 'u634446541_fonocaroh';

// Obtener slug de la URL
$slug = isset($_GET['slug']) ? $_GET['slug'] : null;

if (!$slug) {
    http_response_code(400);
    echo json_encode(['error' => 'Slug requerido']);
    exit;
}

try {
    // Conectar a MySQL
    $conn = new mysqli($host, $user, $pass, $db);

    if ($conn->connect_error) {
        throw new Exception("Error de conexión: " . $conn->connect_error);
    }

    $conn->set_charset("utf8mb4");

    // Obtener post por slug
    $query = "
        SELECT
            id, title, slug, excerpt, content, category, tags, author,
            image, featured, published, active, views, likes, read_time,
            seo_title, seo_description, seo_keywords,
            created_at, updated_at, published_at
        FROM posts
        WHERE slug = ? AND published = 1 AND active = 1
        LIMIT 1
    ";

    $stmt = $conn->prepare($query);
    $stmt->bind_param('s', $slug);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        http_response_code(404);
        echo json_encode(['error' => 'Post no encontrado']);
        exit;
    }

    $row = $result->fetch_assoc();

    // Incrementar vistas
    $updateViews = "UPDATE posts SET views = views + 1 WHERE id = ?";
    $stmtUpdate = $conn->prepare($updateViews);
    $stmtUpdate->bind_param('i', $row['id']);
    $stmtUpdate->execute();
    $stmtUpdate->close();

    // Procesar datos para compatibilidad con frontend
    $post = [
        'id' => $row['id'],
        'title' => $row['title'],
        'slug' => $row['slug'],
        'excerpt' => $row['excerpt'],
        'content' => $row['content'],
        'category' => $row['category'],
        'tags' => json_decode($row['tags'] ?? '[]'),
        'author' => $row['author'],
        'image' => $row['image'],
        'featured' => (bool)$row['featured'],
        'published' => (bool)$row['published'],
        'active' => (bool)$row['active'],
        'views' => (int)$row['views'] + 1,
        'likes' => (int)$row['likes'],
        'readTime' => (int)$row['read_time'],
        'seoTitle' => $row['seo_title'],
        'seoDescription' => $row['seo_description'],
        'seoKeywords' => $row['seo_keywords'],
        'createdAt' => $row['created_at'],
        'updatedAt' => $row['updated_at'],
        'publishedAt' => $row['published_at']
    ];

    $stmt->close();
    $conn->close();

    // Respuesta JSON
    echo json_encode($post, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Error del servidor',
        'message' => $e->getMessage()
    ]);
}
