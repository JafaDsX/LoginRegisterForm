<?php
header('Content-Type: application/json');

$response = [
    "status" => "success",
    "message" => "Login function executed"
];

echo json_encode($response);
