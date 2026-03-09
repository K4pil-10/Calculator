let display = document.getElementById("display");


function appendtoDisplay(input){
    display.value += input;
}

function calculate(){
    try{
        display.value= eval(display.value);
    }
    catch(err){
        display.value= "Error";
    }
}

function clearDisplay(){
    display.value = "";
}
function clearLast(){
    display.value= display.value.slice(0,-1);
}