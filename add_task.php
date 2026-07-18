<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

session_start();

include "db.php";

$user_email = $_SESSION['user'];

$getUser = mysqli_query($conn, "SELECT * FROM users WHERE email='$user_email'");

$userData = mysqli_fetch_assoc($getUser);

$user_id = $userData['user_id'];

$task_name = $_POST['task_name'];

$task_date = $_POST['task_date'];

$task_time = $_POST['task_time'];

$priority = $_POST['priority'];

$deadline = $task_date . " " . $task_time;

$sql = "INSERT INTO tasks 
(user_id, task_name, deadline, priority)

VALUES

('$user_id', '$task_name', '$deadline', '$priority')";

if(mysqli_query($conn, $sql)){

    echo "Task Added";

}else{

    echo mysqli_error($conn);

}

?>