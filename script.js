const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

function formatTime(time) {
    const minutes = Math.floor(time / (1000 * 60));
    const seconds = Math.floor((time / 1000) % 60);
    const milliseconds = Math.floor((time % 1000) / 10);

    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');
    const ms = String(milliseconds).padStart(2, '0');

    return `${m}:${s}:${ms}`;
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    
    timerInterval = requestAnimationFrame(function step() {
        if (!isRunning) return;
        elapsedTime = Date.now() - startTime;
        updateDisplay();
        timerInterval = requestAnimationFrame(step);
    });

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    resetBtn.disabled = true;
}

function pauseTimer() {
    if (!isRunning) return;
    
    isRunning = false;
    cancelAnimationFrame(timerInterval);

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    resetBtn.disabled = false;
}

function resetTimer() {
    isRunning = false;
    cancelAnimationFrame(timerInterval);
    
    elapsedTime = 0;
    lapCount = 0;
    updateDisplay();
    lapsList.innerHTML = '';

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    resetBtn.disabled = true;
}

function recordLap() {
    if (!isRunning) return;

    lapCount++;
    const lapTime = formatTime(elapsedTime);
    
    const li = document.createElement('li');
    li.className = 'lap-item';
    
    const indexSpan = document.createElement('span');
    indexSpan.className = 'lap-index';
    indexSpan.textContent = `Lap ${lapCount}`;
    
    const timeSpan = document.createElement('span');
    timeSpan.className = 'lap-time';
    timeSpan.textContent = lapTime;
    
    li.appendChild(indexSpan);
    li.appendChild(timeSpan);
    
    lapsList.prepend(li);
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', recordLap);

// Initialize display
updateDisplay();
