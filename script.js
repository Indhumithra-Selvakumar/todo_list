const input = document.getElementById('input');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const count = document.getElementById('count');
const clearBtn = document.getElementById('clearBtn');

const STORAGE_KEY = 'tasks';

// State: an array of { id, text, done }
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.warn('Could not save tasks.');
  }
}

// Draw the list from the current state
function render() {
  list.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.toggle('done', task.done);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', 'Mark complete: ' + task.text);
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.textContent = task.text; // textContent prevents HTML injection

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';
    del.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, span, del);
    list.appendChild(li);
  });

  empty.hidden = tasks.length > 0;
  const left = tasks.filter(t => !t.done).length;
  count.textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
}

function update() {
  saveTasks();
  render();
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  input.focus();
  update();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  update();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  update();
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) addTask();
});

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  update();
});

render();
