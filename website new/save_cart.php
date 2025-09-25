<?php
// Filepath: save_cart.php

// Get the raw POST data
$data = file_get_contents("php://input");
$cartItem = json_decode($data, true);

// Append the cart item to the file
$file = 'cart_details.txt';
if ($cartItem) {
    $entry = $cartItem['name'] . "," . $cartItem['price'] . "," . $cartItem['quantity'] . "\n";
    file_put_contents($file, $entry, FILE_APPEND);
    http_response_code(200);
    echo json_encode(["message" => "Cart item saved successfully!"]);
} else {
    http_response_code(400);
    echo json_encode(["message" => "Invalid cart item data."]);
}
?>