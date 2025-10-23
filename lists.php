<?php
header('Content-Type: application/json');
include 'config.php';

$action = $_GET['action'] ?? '';

if ($action === 'get') {
    $res = $conn->query("SELECT * FROM lists");
    $lists = [];
    while ($row = $res->fetch_assoc()) {
        $lists[] = $row;
    }
    echo json_encode($lists);
} elseif ($action === 'add') {
    $name = $_POST['name'];
    $stmt = $conn->prepare("INSERT INTO lists (name) VALUES (?)");
    $stmt->bind_param("s", $name);
    $stmt->execute();
    echo json_encode(['id' => $stmt->insert_id, 'name' => $name]);
} elseif ($action === 'delete') {
    $id = $_POST['id'];
    $stmt = $conn->prepare("DELETE FROM lists WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    echo json_encode(['success' => true]);
}
?>