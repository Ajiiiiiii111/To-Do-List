const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => addTaskToDOM(task));

addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();
  if (taskText !== "") {
    const task = { text: taskText, completed: false };
    tasks.push(task);
    addTaskToDOM(task);
    updateLocalStorage();
    input.value = "";
  }
});

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task.text;
  if (task.completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    task.completed = !task.completed;
    updateLocalStorage();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    tasks = tasks.filter(t => t !== task);
    updateLocalStorage();
  });

  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

function updateLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
