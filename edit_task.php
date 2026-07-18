<?php

include "db.php";

$task_id = $_POST['task_id'];
$task_name = $_POST['task_name'];

$sql = "UPDATE tasks
SET task_name='$task_name'
WHERE task_id='$task_id'";

if(mysqli_query($conn, $sql)){
    echo "Task Updated";
}else{
    echo mysqli_error($conn);
}

?>