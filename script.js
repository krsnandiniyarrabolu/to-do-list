const inputbox=document.getElementById("input-box");
const listcontainer=document.getElementById("list-container");
function addtask(){
    if(inputbox.value.trim()===""){
        alert("you have to add text");
    }
    else{
        let li=document.createElement("li");
        li.textContent=inputbox.value.trim();
        let span=document.createElement("span");
        span.classList.add("delete");
        span.textContent="x";
        li.appendChild(span);
        listcontainer.appendChild(li);
    }
    inputbox.value="";
    savedata();
}

listcontainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        savedata();
    }
    else if(e.target.classList.contains("delete")){
        e.target.parentElement.remove();
        savedata();
    }
});
function savedata(){
    localStorage.setItem("data",listcontainer.textContent);
}
function showtask(){
    listcontainer,textContent=localStorage.getItem("data");
}
showtask();