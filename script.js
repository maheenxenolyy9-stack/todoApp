const todoInput = document.querySelector("#todo");
const ol = document.querySelector("ol")

const arr = [todoApp];

function renderTodo (){
    ol.innerHTML ="";

    for(let i = 0; i < arr.length; i++){
        ol.innerHTML += "<li>" + arr[i] +  
        "<button onclick= 'deleteTodo(" + i + ")'>Delete</button>" +
     "<button onclick= 'editTodo(" + i + ")'>Edit</button> </li>";
    }
}
function addTodo (){
    arr.push(todoInput.value)
    renderTodo();
    todoInput.value = "";
}

function deleteTodo(index){
    arr.splice(index,1);
    renderTodo();
}

 function editTodo(index){
    const updatedValue = prompt("Eidt your task")
    if(updatedValue === null) return;
    arr[index] = updatedValue;
    renderTodo();
 }
