let taskId = 0;

function addTask(columnId) {
  const taskText = prompt("Enter task:");
  if (!taskText) return;

  const task = document.createElement("div");
  task.className = "task";
  task.id = "task-" + taskId++;
  task.draggable = true;
  task.innerText = taskText;

  task.addEventListener("dragstart", drag);

  document.querySelector(`#${columnId} .task-list`).appendChild(task);
}

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");
  const task = document.getElementById(data);

  if (ev.target.classList.contains("task-list")) {
    ev.target.appendChild(task);
  } else if (ev.target.classList.contains("column")) {
    ev.target.querySelector(".task-list").appendChild(task);
  }
}
