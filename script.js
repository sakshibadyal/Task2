const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");
const progressCircle = document.getElementById("progressCircle");
const lapCountText = document.getElementById("lapCount");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapNumber = 0;
let lastLapTime = 0;

const radius = 120;
const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = circumference;
progressCircle.style.strokeDashoffset = circumference;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

function formatDiff(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10);

  return `+${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);

  const progressValue = (elapsedTime % 60000) / 60000;
  const offset = circumference - progressValue * circumference;
  progressCircle.style.strokeDashoffset = offset;
}

function updateLapCount() {
  lapCountText.textContent = `${lapNumber} ${lapNumber === 1 ? "Lap" : "Laps"}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    startBtn.textContent = "Stop";
    startBtn.classList.add("running");
    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);
  } else {
    pauseTimer();
  }
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  startBtn.textContent = "Start";
  startBtn.classList.remove("running");
}

function resetTimer() {
  pauseTimer();
  elapsedTime = 0;
  lapNumber = 0;
  lastLapTime = 0;
  updateDisplay();
  updateLapCount();
  lapsList.innerHTML = `<li class="empty-lap">No laps recorded yet</li>`;
}

function addLap() {
  if (!isRunning) return;

  const emptyLap = document.querySelector(".empty-lap");
  if (emptyLap) emptyLap.remove();

  lapNumber++;
  const currentLapDiff = elapsedTime - lastLapTime;
  lastLapTime = elapsedTime;

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="lap-left">Lap ${lapNumber}</span>
    <span class="lap-mid">${formatTime(elapsedTime)}</span>
    <span class="lap-right">${formatDiff(currentLapDiff)}</span>
  `;

  lapsList.prepend(li);
  updateLapCount();
}

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

updateDisplay();
updateLapCount();