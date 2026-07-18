<?php

session_start();
include "db.php";

$user_email = $_SESSION['user'];

$getUser = mysqli_query($conn,
"SELECT * FROM users WHERE email='$user_email'");

$userData = mysqli_fetch_assoc($getUser);

$user_id = $userData['user_id'];

$sql = "SELECT * FROM tasks WHERE user_id='$user_id'";

$result = mysqli_query($conn, $sql);

$tasks = [];

while($row = mysqli_fetch_assoc($result)){
    $tasks[] = $row;
}

echo json_encode($tasks);

?>