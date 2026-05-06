const today = new Date().toISOString().split("T")[0];

document.getElementById("addBtn").addEventListener("click", addTask);

window.onload = loadTasks;

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") return;

  let data = JSON.parse(localStorage.getItem("tasksByDate")) || {};

  if (!data[today]) data[today] = [];

  data[today].push({ task: task, completed: false });

  localStorage.setItem("tasksByDate", JSON.stringify(data));

  createTaskElement(task, false);
  input.value = "";
}

function loadTasks() {
  let data = JSON.parse(localStorage.getItem("tasksByDate")) || {};

  if (!data[today]) return;

  data[today].forEach(t => {
    createTaskElement(t.task, t.completed);
  });
}

function createTaskElement(task, completed) {
  let li = document.createElement("li");

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  let span = document.createElement("span");
  span.innerText = task;

  if (completed) span.style.textDecoration = "line-through";

  checkbox.onchange = function () {
    span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    updateStorage();
  };

  let del = document.createElement("button");
  del.innerText = "X";

  del.onclick = function () {
    li.remove();
    updateStorage();
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(del);

  document.getElementById("taskList").appendChild(li);
}

function updateStorage() {
  let items = document.querySelectorAll("li");
  let data = JSON.parse(localStorage.getItem("tasksByDate")) || {};

  data[today] = [];

  items.forEach(li => {
    let text = li.querySelector("span").innerText;
    let done = li.querySelector("input").checked;

    data[today].push({ task: text, completed: done });
  });

  localStorage.setItem("tasksByDate", JSON.stringify(data));
}
function showGraph() {
  let data = JSON.parse(localStorage.getItem("tasksByDate")) || {};

  let labels = [];
  let values = [];

  for (let date in data) {
    let total = data[date].length;
    let done = data[date].filter(t => t.completed).length;

    labels.push(date);
    values.push(done);
  }

  new Chart(document.getElementById("myChart"), {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Tasks Completed",
        data: values
      }]
    }
  });
}