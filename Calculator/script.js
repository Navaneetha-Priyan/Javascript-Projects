let inputBox = document.getElementById("input-box");


function appendToDisplay(num)
{
    inputBox.value += num;
}

function clearC()
{
    inputBox.value = " ";
}

function calculate()
{
    try{

        let exp = inputBox.value;
        let res = eval(exp);
        inputBox.value = res;
    }
    catch(error)
    {
        inputBox.value = "Error";
    }
    
}

// document.addEventListener("keydown", event =>{
//     if(event.key === "Enter")
//     {
//             let exp = inputBox.value;
//             let res = eval(exp);
//             inputBox.value = res;
//     }
// })