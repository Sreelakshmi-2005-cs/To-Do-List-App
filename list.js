const taskinput=document.getElementById("taskInput");
const addtask=document.getElementById("addtask");
const tasklist=document.getElementById("tasklist");
addtask.addEventListener("click",function(){
    const tasktext=taskInput.value;
    if(tasktext==""){
        return;
    }
    const li= document.createElement("li");
    li.textContent=tasktext;
    tasklist.appendChild(li);
    taskInput.value="";
});
