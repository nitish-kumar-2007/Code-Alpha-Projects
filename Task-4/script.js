const display = document.getElementById("display");

/* Append value */
function appendValue(val){
    display.value += val;
}

/* Clear display */
function clearDisplay(){
    display.value = "";
}

/* Calculate result */
function calculate(){
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Error";
    }
}

/* Keyboard support */
document.addEventListener("keydown", e=>{
    if((e.key >= '0' && e.key <= '9') || "+-*/".includes(e.key)){
        appendValue(e.key);
    }
    if(e.key === "Enter") calculate();
    if(e.key === "Escape") clearDisplay();
});
