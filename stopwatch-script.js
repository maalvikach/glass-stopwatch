
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;

function formatTime(milliseconds) {
    const totalCentiseconds = Math.floor(milliseconds / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const hours = Math.floor(totalSeconds / 3600);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

function updateDisplay() {
    const currentTime = elapsedTime +
        (running ? performance.now() - startTime : 0);

    display.textContent = formatTime(currentTime);
}

function startStopwatch() {
    if (running) return;

    running = true;
    startTime = performance.now();

    timer = setInterval(updateDisplay, 10);
}

function pauseStopwatch() {
    if (!running) return;

    elapsedTime += performance.now() - startTime;
    running = false;

    clearInterval(timer);
    updateDisplay();
}

function resetStopwatch() {
    clearInterval(timer);

    running = false;
    elapsedTime = 0;
    startTime = 0;

    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
}

function recordLap() {
    if (!running && elapsedTime === 0) return;

    const currentTime = elapsedTime +
        (running ? performance.now() - startTime : 0);

    const lap = document.createElement("li");
    lap.textContent = `Lap ${laps.children.length + 1}: ${
        formatTime(currentTime)
    }`;

    laps.prepend(lap);
}

startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);
