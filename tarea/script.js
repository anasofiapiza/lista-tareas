// Elementos del DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Cargar tareas desde localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Renderizar tareas en pantalla
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    const taskText = document.createElement('span');
    taskText.textContent = task;
    taskText.contentEditable = true;
    taskText.addEventListener('blur', () => editTask(index, taskText.textContent));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(taskText);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Agregar nueva tarea
function addTask() {
  const newTask = taskInput.value.trim();
  if (newTask !== '') {
    tasks.push(newTask);
    taskInput.value = '';
    updateStorage();
    renderTasks();
  }
}

// Editar tarea existente
function editTask(index, newText) {
  tasks[index] = newText.trim();
  updateStorage();
}

// Eliminar tarea
function deleteTask(index) {
  tasks.splice(index, 1);
  updateStorage();
  renderTasks();
}

// Actualizar localStorage
function updateStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Eventos
addTaskBtn.addEventListener('click', addTask);
renderTasks();