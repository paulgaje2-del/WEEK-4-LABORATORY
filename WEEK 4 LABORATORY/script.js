const tasks = [];
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const summary = document.getElementById('summary');

function updateSummary() {
  summary.textContent = `${tasks.length} task${tasks.length === 1 ? '' : 's'}`;
}

function renderTasks() {
  taskList.innerHTML = '';
  if (!tasks.length) {
    emptyState.style.display = 'block';
    updateSummary();
    return;
  }

  emptyState.style.display = 'none';

  for (let i = 0; i < tasks.length; i += 1) {
    const item = tasks[i];
    const li = document.createElement('li');
    li.className = 'task-item' + (item.completed ? ' completed' : '');
    li.dataset.index = String(i);

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = item.text;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    del.dataset.delete = 'true';

    li.appendChild(span);
    li.appendChild(del);
    taskList.appendChild(li);
  }

  updateSummary();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') addTask();
});

taskList.addEventListener('click', (event) => {
  const path = event.target;
  const li = path.closest('li');
  if (!li) return;
  const index = Number(li.dataset.index);
  if (Number.isNaN(index) || index < 0 || index >= tasks.length) return;

  if (path.dataset.delete === 'true') {
    tasks.splice(index, 1);
    renderTasks();
    return;
  }

  tasks[index].completed = !tasks[index].completed;
  renderTasks();
});

renderTasks();