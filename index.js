// Select Dom elements
const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo-btn");
const todoList = document.getElementById("todo-list");

// Try to load saved todos from local storage (if any)
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

// Function to add todo item
function saveTodos() {
  //save current todos to local storage
  localStorage.setItem("todos", JSON.stringify(todos));
}

// create a dom node for a todo object and append to the list
function createTodoNode(todo, index) {
  const li = document.createElement("li");

  //checkbox to toggle completion
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;

    // Visual feedback: strike-through completed todos
    if (todo.completed) {
      textSpan.style.textDecoration = "line-through";
    } else {
      textSpan.style.textDecoration = "none";
    }

    saveTodos();
  });

  //Text of the TODO item
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8px";
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }

  // Add double click event to edit todo text
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo:", todo.text);
    if (newText !== null && newText.trim() !== "") {
      todo.text = newText.trim();
      saveTodos();
      renderTodos();
    }
  });

  //Delete todo Button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
  });

  // assemble node
  li.appendChild(deleteBtn);
  li.appendChild(checkbox);
  li.appendChild(textSpan);
  return li;

}
// Render the whole todo list from todo array
function renderTodos() {
  todoList.innerHTML = "";

  // Recreate each todo item node
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    todoList.appendChild(node);
  });
}

// Add todo button click event
function addTodo() {
  const text = todoInput.value.trim();
  if (!text){
    return;
  }
// push a new todo 
    todos.push({ text: text, completed: false });
    todoInput.value = "";
    saveTodos();
    renderTodos();
}

addTodoBtn.addEventListener("click", addTodo);
// Initial render
renderTodos();
