let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({ text: text, done: false });
  input.value = "";
  render();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  render();
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.done);
  render();
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let pending = 0;
  let done = 0;

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const leftDiv = document.createElement("div");
    leftDiv.className = "left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => toggleTask(index);

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.done) {
      span.classList.add("completed");
      done++;
    } else {
      pending++;
    }

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => deleteTask(index);

    li.appendChild(leftDiv);
    li.appendChild(delBtn);

    list.appendChild(li);
  });

  document.getElementById("pending").textContent = pending;
  document.getElementById("done").textContent = done;
}