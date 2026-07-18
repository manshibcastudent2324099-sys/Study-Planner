<?php

include "db.php";

$task_id = $_POST['task_id'];

$sql = "DELETE FROM tasks WHERE task_id='$task_id'";

if(mysqli_query($conn, $sql)){
    echo "Task Deleted";
}else{
    echo mysqli_error($conn);
}

?>