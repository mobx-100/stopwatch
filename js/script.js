let timer = null;
let elapsed = 0;         
let laps = [];
const display = document.getElementById("timer");
const lapList = document.getElementById("laps");
function start() {
    if (timer !== null) return;

    timer = setInterval(() => {
        elapsed++;
        updateDisplay();
    }, 10); 
}

function stop() {
    if (timer === null) return;

    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();

    elapsed = 0;
    laps = [];

    lapList.innerHTML = "";
    lapNo = 1;
    lapList.innerHTML = "";
    updateDisplay();
}

let lapNo = 1;

function lap() {
    if (timer === null) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapNo++}</span>
        <span>${formatTime(elapsed)}</span>
    `;

    lapList.prepend(li);
}
function updateDisplay() {
    display.textContent = formatTime(elapsed);
}

function formatTime(time) {

    const hours = Math.floor(time / 360000);
    time %= 360000;

    const minutes = Math.floor(time / 6000);
    time %= 6000;

    const seconds = Math.floor(time / 100);
    const centiseconds = time % 100;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(centiseconds).padStart(2, "0")
    );
}
// dark theme code 

const btn = document.getElementById("theme-toggle");
let theme = localStorage.getItem("theme");
if (theme == null) {
    theme = "light";
}
document.documentElement.setAttribute("data-theme", theme);
updateButton(theme);
btn.addEventListener("click", function () {
    if (theme == "light") {
        theme = "dark";
    } else {
        theme = "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateButton(theme);
});

function updateButton(theme) {
    if (theme == "light") {
        btn.innerText = "🌙";
    } else {
        btn.innerText = "☀️";
    }
}


updateDisplay();