let addbtn = document.querySelector(".add-btn")
let inputData = document.querySelector(".input_task")
let taskShow = document.querySelector(".ul_li")
let taskbox = document.querySelector(".task_area")
let totalTask = document.querySelector(".total")
let completeTask = document.querySelector(".complete")
let pendingTask = document.querySelector(".padding")




let todoList = localStorage.getItem("todo") ? JSON.parse(localStorage.getItem("todo")) : []

let listFun = () => {
    if(inputData.value){
            let obj = {
        title:inputData.value,
        todoStatus:false
    }

    todoList.push(obj)

    localStorage.setItem("todo",JSON.stringify(todoList))
    inputData.style.boxShadow = "0 0 0 2px #4fc3f7"
    inputData.value = ""
       
    toDoLi()
    }else{
        inputData.style.boxShadow = "0 0 0 2px red"
    }
}
//onclick btn rendring task
addbtn.addEventListener("click", (e) => {
    listFun()
})
//with enter btn rendring task with
inputData.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        listFun()
    }
})


function toDoLi(){
    //total task counting
    totalTask.innerText = todoList.length
    pendingTask.innerText = todoList.length
    //total complete task and uncomplete task count
    let pending = todoList.filter((item) => !item.todoStatus).length;
    let completed = todoList.filter((item) => item.todoStatus).length;
// task pending or complete count
pendingTask.innerText = pending;
completeTask.innerText = completed;
// do to list icon show or hidden logic
if (todoList.length < 1) {
    taskbox.style.display = "block";
} else {
    taskbox.style.display = "none";
}

taskShow.innerHTML = "";

todoList.forEach((item,indexs)=>{
//list design
    taskShow.innerHTML += `
        <li class="task-list">
            <div class="task-item">
                <div class="left">
                    <input type="checkbox" id="check-task${indexs}" class="check-mark" ${item.todoStatus ? "checked" : ""}>
                    <label for="check-task${indexs}" style="text-decoration:${item.todoStatus ? "line-through" : "none"}">
                        ${item.title}
                    </label>
                </div>

                <div class="right">
                    <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        </li>
    `
})
//delete btn function
let delbtn = document.querySelectorAll(".delete-btn")
    delbtn.forEach((btn, index) => {
    btn.addEventListener("click", () => {

       todoList.splice(index, 1) 

        localStorage.setItem("todo", JSON.stringify(todoList))
        taskShow.innerHTML = ""

        toDoLi()        
    })
}) 
//check mark update function
let check_box = document.querySelectorAll(".check-mark")
check_box.forEach((check,index)=>{
    check.addEventListener("change", () => {

        
        todoList[index].todoStatus = check.checked

        localStorage.setItem("todo", JSON.stringify(todoList))



        toDoLi()

    })
})
}
// show data on loading page
toDoLi()
 
