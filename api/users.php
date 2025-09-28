<?php
require_once 'config.php';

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

$method = $_SERVER['REQUEST_METHOD'];
$data = readJson('users.json');
if (!$data || !isset($data['users'])) {
    $data['users'] = [];
}

switch ($method) {
    case 'GET':
        echo json_encode(['success' => true, 'users' => $data['users']]);
        break;

    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || !isset($input['username']) || !isset($input['password']) || !isset($input['email'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing required fields']);
            exit;
        }
        $newUser = [
            'id' => count($data['users']) + 1,
            'username' => $input['username'],
            'password' => $input['password'],
            'role' => 'user',
            'email' => $input['email'],
            'profile' => $input['profile'] ?? []
        ];
        $data['users'][] = $newUser;
        if (writeJson('users.json', $data)) {
            echo json_encode(['success' => true, 'user' => $newUser]);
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
        foreach ($data['users'] as &$user) {
            if ($user['id'] == $id) {
                $user = array_merge($user, $input);
                $found = true;
                break;
            }
        }
        if ($found && writeJson('users.json', $data)) {
            echo json_encode(['success' => true, 'user' => $input]);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'User not found or failed to update']);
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
        $data['users'] = array_filter($data['users'], function($user) use ($id) {
            return $user['id'] != $id;
        });
        $data['users'] = array_values($data['users']);
        if (writeJson('users.json', $data)) {
            echo json_encode(['success' => true, 'message' => 'User deleted']);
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
