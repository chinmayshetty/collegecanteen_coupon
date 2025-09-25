<?php
// filepath: c:\Users\chinm\Desktop\internship\website new\save_feedback.php

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the raw POST data
    $name = $_POST['name'] ?? 'Anonymous';
    $email = $_POST['email'] ?? 'No email provided';
    $rating = $_POST['rating'] ?? 'No rating provided';
    $message = $_POST['message'] ?? 'No feedback provided';

    // Format the feedback
    $feedback = "Name: $name\nEmail: $email\nRating: $rating\nMessage: $message\n---\n";

    // Save the feedback to a text file
    $filePath = 'user_inputs/feedback.txt';
    if (file_put_contents($filePath, $feedback, FILE_APPEND)) {
        echo json_encode(["success" => true, "message" => "Feedback saved successfully."]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Failed to save feedback."]);
    }
} else {
    http_response_code(405); // Method Not Allowed
    echo json_encode(["success" => false, "message" => "Invalid request method."]);
}
?>