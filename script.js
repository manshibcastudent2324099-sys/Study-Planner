alert("SCRIPT LOADED");
//let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


function addTask() {

    let text = document.getElementById("taskInput").value;
    let date = document.getElementById("taskDate").value;
    let time = document.getElementById("taskTime").value;
    let priority = document.getElementById("priority").value;

     let formData = new FormData();

    formData.append("task_name", text);
    formData.append("task_date", date);
    formData.append("task_time", time);
    formData.append("priority", priority);

    fetch("add_task.php", {
        method: "POST",
        body: formData
    })

    .then(response => response.text())

.then(data => {
    alert("PHP Response = " + data);
})

    .catch(error => {
        alert("Fetch Error");
        console.log(error);
    });


}

function displayTasks() {
  let list = document.getElementById("taskList");
  let search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  let priorityOrder = {
    high: 1,
    medium: 2,
    low: 3
  };

  let sortedTasks = [...tasks].sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  sortedTasks.forEach((task) => {

    // ✅ FILTER (completed/pending)
    if (
      currentFilter === "completed" && !task.completed ||
      currentFilter === "pending" && task.completed
    ) {
      return;
    }

    // ✅ SEARCH FILTER
    if (!task.text.toLowerCase().includes(search)) {
      return;
    }

    let index = tasks.findIndex(t => t.id === task.id);

    let li = document.createElement("li");
    li.classList.add("task-card");
    li.classList.add(task.priority);

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text} 
        ${task.date ? `📅 ${task.date}` : ""} 
        ${task.time ? `⏰ ${task.time}` : ""}
      </span>
      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
      <button onclick="editTask(${index})">✏️</button>
    `;

    list.appendChild(li);
  });

  updateProgress();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

//displayTasks();
loadTasks();


function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let total = tasks.length;

  let percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    `Progress: ${Math.round(percent)}%`;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function filterTasks(filter) {
  currentFilter = filter;
  displayTasks();
}

function editTask(index) {
  let newText = prompt("Edit task:", tasks[index].text);

  if (newText && newText.trim() !== "") {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
  }
}

function loadTasks() {

    fetch("get_tasks.php")

    .then(response => response.json())

    .then(data => {

        let search = document.getElementById("searchInput").value.toLowerCase();

        let list = document.getElementById("taskList");

        list.innerHTML = "";

        data.forEach(task => {

            if (
    currentFilter === "completed" &&
    task.status !== "Completed"
){
    return;
}

if (
    currentFilter === "pending" &&
    task.status === "Completed"
){
    return;
}

if(
    !task.task_name.toLowerCase().includes(search)
){
    return;
}

           let li = document.createElement("li");

li.classList.add("task-card");

li.innerHTML = `
    <div class="task-title">
        ${task.task_name}
    </div>

    📅 ${task.deadline}
    <br><br>

    <span class="priority ${task.priority.toLowerCase()}">
        ${task.priority}
    </span>

    <br><br>

    Status: ${task.status}
    <br><br>

    <button onclick="completeTask(${task.task_id})">
        ✔ Complete
    </button>

    <button onclick="editTask(${task.task_id}, '${task.task_name}')">
        ✏️ Edit
    </button>

    <button onclick="deleteTask(${task.task_id})">
        ❌ Delete
    </button>
`;
            list.appendChild(li);

        });

        updateProgressFromDB(data);
        updateStats(data);
        showUpcomingTasks(data);

    });

}

function deleteTask(taskId){

    let formData = new FormData();

    formData.append("task_id", taskId);

    fetch("delete_task.php", {
        method: "POST",
        body: formData
    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        loadTasks();

    });

}

function completeTask(taskId){

    let formData = new FormData();

    formData.append("task_id", taskId);

    fetch("complete_task.php", {
        method: "POST",
        body: formData
    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        loadTasks();

    });

}

function updateProgressFromDB(tasks){

    let total = tasks.length;

    let completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    let percent = total === 0
        ? 0
        : (completed / total) * 100;

    document.getElementById("progressBar")
        .style.width = percent + "%";

    document.getElementById("progressText")
        .innerText =
        "Progress: " + Math.round(percent) + "%";
}

function updateStats(tasks){

    let total = tasks.length;

    let completed =
        tasks.filter(task =>
            task.status === "Completed"
        ).length;

    let pending = total - completed;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("pendingTasks").innerText = pending;
}

function editTask(taskId, oldName){

    let newName = prompt(
        "Edit Task:",
        oldName
    );

    if(newName == null || newName.trim() == ""){
        return;
    }

    let formData = new FormData();

    formData.append("task_id", taskId);
    formData.append("task_name", newName);

    fetch("edit_task.php", {
        method: "POST",
        body: formData
    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        loadTasks();

    });

}

function filterTasks(filter){

    currentFilter = filter;

    loadTasks();

}

function showUpcomingTasks(tasks){

    let box = document.getElementById("upcomingTasks");

    box.innerHTML = "<h2>⚠ Upcoming Deadlines</h2>";

    tasks.forEach(task => {

        if(task.status === "Completed"){
            return;
        }

        let today = new Date();

        let deadline = new Date(task.deadline);

        let diff =
            Math.ceil(
                (deadline - today)
                / (1000 * 60 * 60 * 24)
            );

        let div = document.createElement("div");

        div.classList.add("upcoming-item");

        div.innerHTML = `
            <b>${task.task_name}</b><br>
            Due: ${task.deadline}<br>
            Days Left: ${diff}
        `;

        box.appendChild(div);

    });

}