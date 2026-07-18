<?php

session_start();

if (!isset($_SESSION['user'])) {
    header("Location: auth.php");
    exit();
}

?>

<!DOCTYPE html>
<html>
<head>
  <title>Study Planner</title>
  <link rel="stylesheet" href="style.css">
</head>

<body>

<h1>📚 Study Planner</h1>

 <a href="logout.php">
  <button>Logout</button>
</a>

<div class="top-bar">
<button onclick="toggleDarkMode()">🌙 Dark Mode</button>
<input type="text" id="searchInput" placeholder="🔍 Search tasks..." onkeyup="loadTasks()">
</div>

<div class="task-bar">
<input type="text" id="taskInput" placeholder="Enter task">
<input type="date" id="taskDate">
<input type="time" id="taskTime">

<select id="priority">
  <option value="low">Low</option>
  <option value="medium">Medium</option>
  <option value="high">High</option>
</select>

<button onclick="addTask()">Add Task</button>
</div>

<div id="statsContainer">

    <div class="card total-card">
   <h2>Total Tasks</h2>
   <p id="totalTasks">0</p>
</div>

<div class="card completed-card">
   <h2>Completed</h2>
   <p id="completedTasks">0</p>
</div>

<div class="card pending-card">
   <h2>Pending</h2>
   <p id="pendingTasks">0</p>
</div>
</div>

<div id="progressContainer">
  <div id="progressBar"></div>
</div>
<p id="progressText"></p> 
<div id="upcomingTasks" class="upcoming-box">
    <h2>⚠ Upcoming Deadlines</h2>
</div>

<ul id="taskList"></ul>

<div>
  <button onclick="filterTasks('all')">All</button>
  <button onclick="filterTasks('completed')">Completed</button>
  <button onclick="filterTasks('pending')">Pending</button>
</div>


<script src="script.js?v=99"></script>

</body>
</html>