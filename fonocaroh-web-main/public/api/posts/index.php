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

try {
    // Conectar a MySQL
    $conn = new mysqli($host, $user, $pass, $db);

    if ($conn->connect_error) {
        throw new Exception("Error de conexión: " . $conn->connect_error);
    }

    $conn->set_charset("utf8mb4");

    // Obtener parámetros de consulta
    $category = isset($_GET['category']) && $_GET['category'] !== 'all' ? $_GET['category'] : null;
    $search = isset($_GET['search']) ? $_GET['search'] : null;
    $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
    $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
    $offset = ($page - 1) * $limit;

    // Construir WHERE clause
    $whereConditions = ['published = 1', 'active = 1'];
    $params = [];
    $types = '';

    if ($category) {
        $whereConditions[] = 'category = ?';
        $params[] = $category;
        $types .= 's';
    }

    if ($search) {
        $whereConditions[] = '(title LIKE ? OR excerpt LIKE ? OR content LIKE ?)';
        $searchTerm = "%$search%";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $types .= 'sss';
    }

    $whereClause = implode(' AND ', $whereConditions);

    // Contar total de posts
    $countQuery = "SELECT COUNT(*) as total FROM posts WHERE $whereClause";

    if (!empty($params)) {
        $stmt = $conn->prepare($countQuery);
        $stmt->bind_param($types, ...$params);
        $stmt->execute();
        $result = $stmt->get_result();
        $total = $result->fetch_assoc()['total'];
        $stmt->close();
    } else {
        $result = $conn->query($countQuery);
        $total = $result->fetch_assoc()['total'];
    }

    // Obtener posts con paginación
    $postsQuery = "
        SELECT
            id, title, slug, excerpt, content, category, tags, author,
            image, featured, published, active, views, likes, read_time,
            seo_title, seo_description, seo_keywords,
            created_at, updated_at, published_at
        FROM posts
        WHERE $whereClause
        ORDER BY featured DESC, published_at DESC, created_at DESC
        LIMIT ? OFFSET ?
    ";

    $stmt = $conn->prepare($postsQuery);

    // Agregar limit y offset a los parámetros
    $params[] = $limit;
    $params[] = $offset;
    $types .= 'ii';

    $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $result = $stmt->get_result();

    $posts = [];
    while ($row = $result->fetch_assoc()) {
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
            'views' => (int)$row['views'],
            'likes' => (int)$row['likes'],
            'readTime' => (int)$row['read_time'],
            'seoTitle' => $row['seo_title'],
            'seoDescription' => $row['seo_description'],
            'seoKeywords' => $row['seo_keywords'],
            'createdAt' => $row['created_at'],
            'updatedAt' => $row['updated_at'],
            'publishedAt' => $row['published_at']
        ];
        $posts[] = $post;
    }

    $stmt->close();
    $conn->close();

    // Respuesta JSON
    echo json_encode([
        'posts' => $posts,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Error del servidor',
        'message' => $e->getMessage(),
        'posts' => [],
        'pagination' => ['page' => 1, 'limit' => 10, 'total' => 0, 'pages' => 0]
    ]);
}
