<?php
// Filepath: fetch_cart.php

$file = 'cart_details.txt';
$cartItems = [];

if (file_exists($file)) {
    $lines = file($file, FILE_IGNORE_NEW_LINES);
    foreach ($lines as $line) {
        list($name, $price, $quantity) = explode(",", $line);
        $cartItems[] = [
            "name" => $name,
            "price" => (float)$price,
            "quantity" => (int)$quantity,
        ];
    }
}

header('Content-Type: application/json');
echo json_encode($cartItems);
?>