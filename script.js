function toggleTheme() {
    document.body.classList.toggle("light-mode");

    let btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("light-mode")){
        btn.innerHTML = "☀️";
    }
    else{
        btn.innerHTML = "🌙";
    }
}

function clearInput(){
     document.getElementById('cal').value = "";
}

function removeElement(){
   let input =  document.getElementById('cal')
   input.value = input.value .slice(0, -1);
}

function addNumber(value){
    document.getElementById("cal").value += value;
}
function addOperator(operator){
    document.getElementById("cal").value += operator;
}

function addDot(){
    document.getElementById("cal").value += ".";
}

function calculateResult(){

    let input = document.getElementById("cal");

    try{
        input.value = eval(input.value);
    }
    catch{
        input.value = "Error";
    }
}
