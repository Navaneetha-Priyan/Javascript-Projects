let inputBox = document.getElementById("input-box");
let cont = document.getElementById("container");


let ans = " ";
function generatePassword()
{
  fetch('https://api.genratr.com/?length=16&uppercase&lowercase&special&numbers')
   .then((res) => res.json())
    .then((msg) => {
        ans = msg.password})
            inputBox.value  = ans;
}

cont.addEventListener("click", function(e){
    if(e.target.tagName === "IMG")
    {
        inputBox.select();
        document.execCommand("Copy");
        alert("Password Copied!");
    }
})


