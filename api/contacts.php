<?php
header('Content-Type: application/json');
require 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);
$contactsFile = '../data/contacts.json';

if ($method === 'GET') {
    $token = getBearerToken();
    if (!verifyToken($token)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    if (!file_exists($contactsFile)) {
        echo json_encode(['success' => true, 'contacts' => []]);
        exit;
    }

    $data = json_decode(file_get_contents($contactsFile), true);
    $contacts = $data['dummy_contacts'] ?: [];
    echo json_encode(['success' => true, 'contacts' => $contacts]);
} elseif ($method === 'POST') {
    $token = getBearerToken();
    if (!verifyToken($token)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    if (!file_exists($contactsFile)) {
        $data = ['dummy_contacts' => []];
    } else {
        $data = json_decode(file_get_contents($contactsFile), true);
    }

    $newContact = [
        'id' => count($data['dummy_contacts']) + 1,
        'alamat' => $input['alamat'] ?? '',
        'hp' => $input['hp'] ?? '',
        'email' => $input['email'] ?? ''
    ];

    $data['dummy_contacts'][] = $newContact;

    if (file_put_contents($contactsFile, json_encode($data, JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true, 'contact' => $newContact]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to save contact']);
    }
} elseif ($method === 'PUT') {
    $token = getBearerToken();
    if (!verifyToken($token)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    $id = $input['id'] ?? 0;
    if (!$id || !file_exists($contactsFile)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid ID or file not found']);
        exit;
    }

    $data = json_decode(file_get_contents($contactsFile), true);
    $contacts = &$data['dummy_contacts'];
    $found = false;

    foreach ($contacts as &$contact) {
        if ($contact['id'] == $id) {
            $contact['alamat'] = $input['alamat'] ?? $contact['alamat'];
            $contact['hp'] = $input['hp'] ?? $contact['hp'];
            $contact['email'] = $input['email'] ?? $contact['email'];
            $found = true;
            break;
        }
    }

    if ($found && file_put_contents($contactsFile, json_encode($data, JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true, 'contact' => $contacts[array_search($id, array_column($contacts, 'id'))]]);
    } else {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Contact not found or failed to update']);
    }
} elseif ($method === 'DELETE') {
    $token = getBearerToken();
    if (!verifyToken($token)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    $id = $input['id'] ?? 0;
    if (!$id || !file_exists($contactsFile)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid ID or file not found']);
        exit;
    }

    $data = json_decode(file_get_contents($contactsFile), true);
    $contacts = &$data['dummy_contacts'];
    $key = array_search($id, array_column($contacts, 'id'));

    if ($key !== false) {
        array_splice($contacts, $key, 1);
        if (file_put_contents($contactsFile, json_encode($data, JSON_PRETTY_PRINT))) {
            echo json_encode(['success' => true, 'message' => 'Contact deleted']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Failed to delete contact']);
        }
    } else {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Contact not found']);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
