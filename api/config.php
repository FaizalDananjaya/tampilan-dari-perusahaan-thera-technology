<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

define('DATA_DIR', '../data/');

// Helper function to read JSON file
function readJson($file) {
    $path = DATA_DIR . $file;
    if (!file_exists($path)) {
        return null;
    }
    $content = file_get_contents($path);
    return json_decode($content, true);
}

// Helper function to write JSON file
function writeJson($file, $data) {
    $path = DATA_DIR . $file;
    $json = json_encode($data, JSON_PRETTY_PRINT);
    return file_put_contents($path, $json) !== false;
}

// Helper to generate token
function generateToken() {
    return bin2hex(random_bytes(32));
}

// Helper to get Bearer token from header
function getBearerToken() {
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        return str_replace('Bearer ', '', $headers['Authorization']);
    }
    return null;
}

// Helper to verify token
function verifyToken($token) {
    return validateToken($token);
}

// Helper to validate token
function validateToken($token) {
    $sessions = readJson('sessions.json');
    if (!$sessions || !isset($sessions[$token])) {
        return false;
    }
    return $sessions[$token];
}
?>
