<?php
// Filepath: save_order.php

// Get the raw POST data
$data = file_get_contents("php://input");
$orderDetails = json_decode($data, true);

if ($orderDetails) {
    $file = 'user_inputs/orderdetails.txt';

    // Ensure the directory exists
    if (!is_dir('user_inputs')) {
        mkdir('user_inputs', 0777, true);
    }

    // Format the order details
    $formattedOrder = "Order Details:\n";
    $formattedOrder .= "Name: " . $orderDetails['name'] . "\n";
    $formattedOrder .= "Card Number: " . $orderDetails['cardNumber'] . "\n";
    $formattedOrder .= "Expiry Date: " . $orderDetails['expiryDate'] . "\n";
    $formattedOrder .= "CVV: " . $orderDetails['cvv'] . "\n";
    $formattedOrder .= "Cart Items:\n";

    foreach ($orderDetails['cart'] as $item) {
        $formattedOrder .= "- " . $item['name'] . " (Quantity: " . $item['quantity'] . ", Price: Rs" . $item['price'] . ")\n";
    }

    $formattedOrder .= "Total Amount: Rs" . $orderDetails['totalAmount'] . "\n";
    $formattedOrder .= "----------------------------------------\n";

    // Append the order details to the file
    file_put_contents($file, $formattedOrder, FILE_APPEND);

    http_response_code(200);
    echo json_encode(["message" => "Order details saved successfully!"]);
} else {
    http_response_code(400);
    echo json_encode(["message" => "Invalid order details."]);
}
?>