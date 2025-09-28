<?php
require_once 'config.php';

$token = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
if (empty($token)) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No token provided']);
    exit;
}

$token = str_replace('Bearer ', '', $token);
$sessions = readJson('sessions.json');
if (!$sessions || !isset($sessions[$token])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Invalid token']);
    exit;
}

unset($sessions[$token]);
if (writeJson('sessions.json', $sessions)) {
    echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to logout']);
}
?>
