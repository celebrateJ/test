const STORAGE_KEY = "pomodoro-focus-minutes";
const DEFAULT_MINUTES = 25;

function loadFocusMinutes() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  const isValid = Number.isInteger(saved) && saved >= 1 && saved <= 60;
  return isValid ? saved : DEFAULT_MINUTES;
}

const FOCUS_SECONDS = loadFocusMinutes() * 60;

let remainingSeconds = FOCUS_SECONDS;
let timerId = null;

const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function render() {
  const text = formatTime(remainingSeconds);
  timerDisplay.textContent = text;
  timerDisplay.setAttribute("datetime", `PT${Math.floor(remainingSeconds / 60)}M${remainingSeconds % 60}S`);
  document.title = `${text} - Pomodoro`;
}

function tick() {
  remainingSeconds -= 1;
  render();

  if (remainingSeconds <= 0) {
    stopTimer();
    alert("집중 시간이 끝났어요!");
  }
}

function startTimer() {
  // 이미 실행 중이거나 시간이 다 된 경우에는 다시 시작하지 않음
  if (timerId !== null || remainingSeconds <= 0) return;
  timerId = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  stopTimer();
  remainingSeconds = FOCUS_SECONDS;
  render();
}

startBtn.onclick = startTimer;
stopBtn.onclick = stopTimer;
resetBtn.onclick = resetTimer;

render();
