<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$username = $input['username'] ?? '';
$password = $input['password'] ?? '';
$role = $input['role'] ?? '';

if (empty($username) || empty($password) || empty($role)) {
    echo json_encode(['success' => false, 'message' => 'Missing credentials']);
    exit;
}

$data = readJson('users.json');
if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Data not found']);
    exit;
}

$valid = false;
$userInfo = null;

if ($role === 'admin') {
    if (isset($data['admin']) && $data['admin']['username'] === $username && $data['admin']['password'] === $password) {
        $valid = true;
        $userInfo = ['id' => 'admin', 'role' => 'admin', 'username' => $username];
    }
} else if ($role === 'user') {
    if (isset($data['users'])) {
        foreach ($data['users'] as $user) {
            if ($user['username'] === $username && $user['password'] === $password) {
                $valid = true;
                $userInfo = $user;
                break;
            }
        }
    }
}

if ($valid) {
    $token = generateToken();
    $sessions = readJson('sessions.json') ?: [];
    $sessions[$token] = $userInfo;
    writeJson('sessions.json', $sessions);
    
    echo json_encode([
        'success' => true,
        'token' => $token,
        'role' => $userInfo['role'],
        'user' => $userInfo
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
}
?>
