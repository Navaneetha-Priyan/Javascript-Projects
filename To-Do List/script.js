const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function updateStorage(){
    localStorage.setItem("list", listContainer.innerHTML);
}

function showList(){
    listContainer.innerHTML = localStorage.getItem("list");
}

showList();



function addTask(){
     if(inputBox.value === '')
     {
        alert("You must write something!");
     }
     else
     {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
     }
     inputBox.value = "";
     updateStorage();
     

}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI")
    {
        e.target.classList.toggle("checked");
        updateStorage();
    }
    else if(e.target.tagName === "SPAN")
    {
        e.target.parentElement.remove();
        updateStorage();
        
    }
}, false)