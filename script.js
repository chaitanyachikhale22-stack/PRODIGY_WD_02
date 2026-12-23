let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;
let isRunning = false;

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const laps = document.getElementById("laps");

// Format time
function formatTime(milliseconds) {
    let totalCentiseconds = Math.floor(milliseconds / 10);

    let hours = Math.floor(totalCentiseconds / 360000);
    let minutes = Math.floor((totalCentiseconds % 360000) / 6000);
    let seconds = Math.floor((totalCentiseconds % 6000) / 100);
    let centiseconds = totalCentiseconds % 100;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

// Update stopwatch display
function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

// Start stopwatch
startBtn.addEventListener("click", function () {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(updateDisplay, 10);

        isRunning = true;
    }
});

// Pause stopwatch
pauseBtn.addEventListener("click", function () {
    if (isRunning) {
        clearInterval(timerInterval);

        elapsedTime = Date.now() - startTime;

        display.textContent = formatTime(elapsedTime);

        isRunning = false;
    }
});

// Record lap time
lapBtn.addEventListener("click", function () {
    if (isRunning) {
        lapCount++;

        const emptyMessage = laps.querySelector(".empty");

        if (emptyMessage) {
            emptyMessage.remove();
        }

        const lapItem = document.createElement("li");

        lapItem.innerHTML = `
            <span>Lap ${lapCount}</span>
            <span>${formatTime(elapsedTime)}</span>
        `;

        laps.prepend(lapItem);
    }
});

// Reset stopwatch
resetBtn.addEventListener("click", function () {
    clearInterval(timerInterval);

    timerInterval = null;
    startTime = 0;
    elapsedTime = 0;
    lapCount = 0;
    isRunning = false;

    display.textContent = "00:00:00.00";

    laps.innerHTML = `
        <li class="empty">No laps recorded yet</li>
    `;
});