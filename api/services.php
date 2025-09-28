<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Allow GET for public access (no token required)
    // This allows the homepage to load services without authentication
} else {
    // For POST/PUT/DELETE, require admin
    $token = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (empty($token)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'No token provided']);
        exit;
    }
    $token = str_replace('Bearer ', '', $token);
    $user = validateToken($token);
    if (!$user || $user['role'] !== 'admin') {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }
}

$method = $_SERVER['REQUEST_METHOD'];
$data = readJson('services.json');
if (!$data) {
    $data = [];
}

switch ($method) {
    case 'GET':
        echo json_encode(['success' => true, 'services' => $data]);
        break;

    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || !isset($input['title']) || !isset($input['description'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing required fields']);
            exit;
        }
        $newService = [
            'id' => count($data) + 1,
            'title' => $input['title'],
            'description' => $input['description'],
            'icon' => $input['icon'] ?? 'fas fa-cogs',
            'color' => $input['color'] ?? 'text-primary'
        ];
        $data[] = $newService;
        if (writeJson('services.json', $data)) {
            echo json_encode(['success' => true, 'service' => $newService]);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Failed to save']);
        }
        break;

    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || !isset($input['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing id']);
            exit;
        }
        $id = $input['id'];
        $found = false;
        foreach ($data as &$service) {
            if ($service['id'] == $id) {
                $service = array_merge($service, $input);
                $found = true;
                break;
            }
        }
        if ($found && writeJson('services.json', $data)) {
            echo json_encode(['success' => true, 'service' => $input]);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Service not found or failed to update']);
        }
        break;

    case 'DELETE':
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || !isset($input['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing id']);
            exit;
        }
        $id = $input['id'];
        $data = array_filter($data, function($service) use ($id) {
            return $service['id'] != $id;
        });
        $data = array_values($data);
        if (writeJson('services.json', $data)) {
            echo json_encode(['success' => true, 'message' => 'Service deleted']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Failed to delete']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        break;
}
?>
