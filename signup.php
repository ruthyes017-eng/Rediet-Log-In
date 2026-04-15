<?php
// php/signup.php
header('Content-Type: application/json');
require_once 'db.php';

// Get JSON input
$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['username']) || !isset($data['email']) || !isset($data['password'])) {
    echo json_encode(["success" => false, "message" => "Please fill in all fields."]);
    exit;
}

$user = $conn->real_escape_string($data['username']);
$email = $conn->real_escape_string($data['email']);
$pass = password_hash($data['password'], PASSWORD_DEFAULT);

// Check if username or email already exists
$check_sql = "SELECT id FROM users WHERE username='$user' OR email='$email'";
$result = $conn->query($check_sql);

if ($result->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Username or email already exists."]);
    exit;
}

$insert_sql = "INSERT INTO users (username, email, password) VALUES ('$user', '$email', '$pass')";

if ($conn->query($insert_sql) === TRUE) {
    echo json_encode(["success" => true, "message" => "Registration successful! You can now log in."]);
} else {
    echo json_encode(["success" => false, "message" => "Registration failed. Please try again later."]);
}

$conn->close();
?>
