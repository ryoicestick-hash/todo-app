const input=document.getElementById("todoInput");
const todoList=document.getElementById("todoList");
const button = document.getElementById("addButton");
const data = localStorage.getItem("todos");
let todos;
if (data) {
  todos = JSON.parse(data);
} else {
  todos = [];
}
function addTodo(todo) {
  const li = document.createElement("li");
  const span=document.createElement("span");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", function() {
    todo.completed = checkbox.checked;
    if (checkbox.checked){
      span.classList.add("completed");
    } else {
      span.classList.remove("completed");
    }
    const data = JSON.stringify(todos);
    localStorage.setItem("todos", data);
  })
  span.textContent=todo.text;
  if (todo.completed){
    span.classList.add("completed");
  }
  li.appendChild(checkbox);
  li.appendChild(span)
  todoList.appendChild(li);

  const editButton = document.createElement("button");
  editButton.textContent = "編集";
  li.appendChild(editButton);
  let editInput;
  editButton.addEventListener("click", function () {
    if (editButton.textContent === "編集") {
      editInput = document.createElement("input");
      editInput.type = "text";editInput.value = todo.text;
      
      span.replaceWith(editInput);
      editButton.textContent = "保存";
    } else {
      const newText = editInput.value.trim();
      todo.text = newText;
      const data = JSON.stringify(todos);
      localStorage.setItem("todos", data);
      span.textContent = todo.text;
      editInput.replaceWith(span);
      editButton.textContent = "編集";
    }
  });
  
  const deleteButton=document.createElement("button");
  deleteButton.textContent="削除";
  deleteButton.classList.add("deleteButton");
  li.appendChild(deleteButton);
  deleteButton.addEventListener("click",function(){
    const index = todos.indexOf(todo);
    todos.splice(index, 1);
    const data = JSON.stringify(todos);
    localStorage.setItem("todos", data);
    li.remove();
  });
};
button.addEventListener("click",function(){
  const text=input.value.trim();
  console.log(text);
  if (text===""){
    return;
  };
  const newTodo = {
    text: text,
    completed: false
  };
  todos.push(newTodo);
  addTodo(newTodo);
  const data = JSON.stringify(todos);
  localStorage.setItem("todos", data);
  input.value="";
});
for (const todo of todos) {
  addTodo(todo);
};