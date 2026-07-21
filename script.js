const todoList = [];

renderTodoList();

function renderTodoList () {
  let todoListHtml = '';

  todoList.forEach(function (todoObject, index) {

    // const name = todoObject.name;
    // const dueDate = todoObject.dueDate;

    // alternative :
    const { name, dueDate } = todoObject;

    const html = `
      <div>${name}</div>
      <div>${dueDate}</div> 
      <button onclick="
        todoList.splice(${index}, 1);
        renderTodoList();
      " class="css-delete-button">
        Delete
      </button>
    `;
    todoListHtml += html;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHtml;
}

function addTodo () {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;

  if (name === '' && dueDate === '') {
    return;
  }

  todoList.push({
    // name: name,
    // dueDate: dueDate

    // alternative :
    name,
    dueDate
  });
  inputElement.value = '';
  dateInputElement.value = '';

  renderTodoList();
}