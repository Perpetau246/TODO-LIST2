
let todos = [];

function addTask() {
  let taskInput = document.getElementById("todo");
  let task = taskInput.value.trim();

  if (!task) {
    return alert('Input field cannot be empty');
  }

  todos.push({ task, completed: false });
  taskInput.value = '';
  displayTodo(todos);
}

function displayTodo(tasks) {
  let ul = document.getElementById('list');
  ul.innerHTML = '';

  tasks.forEach((task, index) => {
    let btn = document.createElement('button');
    btn.innerHTML = 'Delete';
    btn.addEventListener('click', () => {
      todos.splice(index, 1);
      displayTodo(todos);
    });

    let check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.completed;
    check.addEventListener('change', () => {
      task.completed = check.checked;
      displayTodo(todos);
    });

    let li = document.createElement('li');
    li.innerHTML = task.task;


    li.style.color = task.completed ? 'blue' : 'green';

    li.appendChild(check);
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

