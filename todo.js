let tasks = [];

let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let todoMessage = document.getElementById("todoMessage");
let taskList = document.getElementById("taskList");

function showTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i] + " ";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      deleteTask(i);
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}

function addTask() {
  if (taskInput.value === "") {
    todoMessage.textContent = "Please enter a task.";
  } else {
    tasks.push(taskInput.value);
    taskInput.value = "";
    todoMessage.textContent = "";
    showTasks();
  }
}

addBtn.addEventListener("click", addTask);