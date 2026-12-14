const STORAGE_KEY = "pomodoro-focus-minutes";
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const minutesInput = document.getElementById("focus-minutes");
const saveBtn = document.getElementById("save-btn");

function loadMinutes() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  return isValidMinutes(saved) ? saved : DEFAULT_MINUTES;
}

function isValidMinutes(value) {
  return Number.isInteger(value) && value >= MIN_MINUTES && value <= MAX_MINUTES;
}

function readInput() {
  // 비어 있으면 null, 아니면 숫자로 변환
  const raw = minutesInput.value.trim();
  return raw === "" ? null : Number(raw);
}

function updateSaveButton() {
  const value = readInput();
  saveBtn.disabled = value === null || !isValidMinutes(value);
}

function saveSettings() {
  const value = readInput();
  if (value === null || !isValidMinutes(value)) return;

  localStorage.setItem(STORAGE_KEY, String(value));
  location.href = "index.html";
}

minutesInput.oninput = updateSaveButton;
saveBtn.onclick = saveSettings;

minutesInput.value = loadMinutes();
updateSaveButton();
