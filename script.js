// ================= CALCULATOR =================

let display = document.getElementById("display");

// Add numbers or symbols
function appendValue(value){
    display.value += value;
}

// Clear all
function clearDisplay(){
    display.value = "";
}

// Delete last character
function deleteLast(){
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}


// ================= TIMER =================

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer;
let running = false;

// Start timer
function startTimer(){

    if(running) return;

    running = true;

    timer = setInterval(() => {

        seconds++;

        if(seconds == 60){
            seconds = 0;
            minutes++;
        }

        if(minutes == 60){
            minutes = 0;
            hours++;
        }

        displayTime();

    }, 1000);
}

// Pause timer
function pauseTimer(){
    clearInterval(timer);
    running = false;
}

// Reset timer
function resetTimer(){

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    running = false;

    displayTime();
}

// Show time on screen
function displayTime(){

    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');

    document.getElementById("time").innerHTML = `${h}:${m}:${s}`;
}