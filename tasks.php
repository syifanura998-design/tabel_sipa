<?php
header('Content-Type: application/json');
include 'config.php';

$action = $_GET['action'] ?? '';

if ($action === 'get') {
    $list_id = $_GET['list_id'];
    $res = $conn->query("SELECT * FROM tasks WHERE list_id=$list_id");
    $tasks = [];
    while ($row = $res->fetch_assoc()) {
        $tasks[] = $row;
    }
    echo json_encode($tasks);
} elseif ($action === 'add') {
    $list_id = $_POST['list_id'];
    $text = $_POST['task_text'];
    $stmt = $conn->prepare("INSERT INTO tasks (list_id, task_text) VALUES (?, ?)");
    $stmt->bind_param("is", $list_id, $text);
    $stmt->execute();
    echo json_encode(['id' => $stmt->insert_id, 'task_text' => $text]);
} elseif ($action === 'update') {
    $id = $_POST['id'];
    $done = $_POST['done'];
    $stmt = $conn->prepare("UPDATE tasks SET done=? WHERE id=?");
    $stmt->bind_param("ii", $done, $id);
    $stmt->execute();
    echo json_encode(['success' => true]);
} elseif ($action === 'delete') {
    $id = $_POST['id'];
    $stmt = $conn->prepare("DELETE FROM tasks WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    echo json_encode(['success' => true]);
} elseif ($action === 'edit') {
    $id = $_POST['id'];
    $text = $_POST['task_text'];
    $stmt = $conn->prepare("UPDATE tasks SET task_text=? WHERE id=?");
    $stmt->bind_param("si", $text, $id);
    $stmt->execute();
    echo json_encode(['success' => true]);
}
?>