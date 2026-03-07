const displayMessage = msg => document.getElementById('content').textContent = msg;

const displayTasks = async () => {
  const list = document.getElementById('list');
  list.textContent = '';
  const tasks = await fetchAllTasks();
  tasks.forEach(task => {
    const taskDiv = createTaskDiv(task);
    list.appendChild(taskDiv);
  });
}

const createTaskDiv = task => {
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';
  taskDiv.textContent = `${task.description} (${task.urgency})`;
  const deleteBtn = createDeleteButton(task);
  taskDiv.appendChild(deleteBtn);
  return taskDiv;
}

const createDeleteButton = task => {
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete';
  deleteBtn.textContent = 'X';
  deleteBtn.addEventListener('click', () => deleteTask(task._id));
  return deleteBtn;
}

const fetchAllTasks = async () => {
  const response = await fetch('/task/');
  const tasks = await response.json();
  return tasks;
}

const deleteTask = async deletedTaskId => {
  const requestOptions = {
    method: 'DELETE'        
  };
  const response = await fetch(`/task/${deletedTaskId}`, requestOptions);
  if (response.ok) {
    displayMessage(`suppression effectuée`);
    await displayTasks();
  }
}

const createTask = async () => {
  const desc = document.getElementById('desc').value;
  const urgency = document.getElementById('urgency').value;

  const newTask = {
    description: desc,
    urgency: urgency
  };

  const bodyContent = JSON.stringify(newTask);

  const requestOptions = {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: bodyContent
  };

  const response = await fetch('/task/', requestOptions);
  if (response.ok) {
      const task = await response.json();
      displayMessage(`Tâche créée avec l'id : ${task._id}`);
      await displayTasks();

  } else {
      const error = await response.json();
      displayMessage(`problème création ${error.message}`);
  }
}

const setup = async () => {
  displayMessage('prêt');
  await displayTasks();
  document.getElementById('create').addEventListener('click', createTask);
}

// go !
setup();
