const input=document.getElementById("todoInput");
const todoList=document.getElementById("todoList");
const button = document.getElementById("addButton")
const data = localStorage.getItem("todos");
let todos;
if (data) {
  todos = JSON.parse(data);
} else {
  todos = [];
}
function addTodo(text) {
  const li=document.createElement("li");
  li.textContent=text;
  todoList.appendChild(li);
  input.value="";
  const deleteButton=document.createElement("button");
  deleteButton.textContent="削除";
  li.appendChild(deleteButton);
  deleteButton.addEventListener("click",function(){
    const index = todos.indexOf(text);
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
  addTodo(text);
  todos.push(text);
  const data = JSON.stringify(todos);
  localStorage.setItem("todos", data);
});
for (const todo of todos) {
  addTodo(todo);
};