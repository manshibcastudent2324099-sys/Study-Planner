<?php

include "db.php";

$task_id = $_POST['task_id'];

$sql = "UPDATE tasks 
SET status='Completed' 
WHERE task_id='$task_id'";

if(mysqli_query($conn, $sql)){
    echo "Task Completed";
}else{
    echo mysqli_error($conn);
}

?>