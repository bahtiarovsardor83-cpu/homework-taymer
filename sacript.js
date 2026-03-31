import { showNotification } from "./notification.js";

const timers = {};

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

document.addEventListener("DOMContentLoaded", () => {

    function startTimer(id, duration) {
        clearInterval(timers[id]);
        let time = duration;
        const el = document.getElementById(id);

        timers[id] = setInterval(() => {
            time--;
            el.textContent = formatTime(time);

            if (time <= 0) {
                clearInterval(timers[id]);
                showNotification(`⏰ Таймер ${id} закончился!`);
            }
        }, 1000);
    }

    function stopTimer(id) {
        clearInterval(timers[id]);
        showNotification(`⏹ Таймер ${id} остановлен`);
    }

    // Подключение кнопок
    document.getElementById("start1").addEventListener("click", () => startTimer("time1", 30));
    document.getElementById("stop1").addEventListener("click", () => stopTimer("time1"));

    document.getElementById("start2").addEventListener("click", () => startTimer("time2", 60));
    document.getElementById("stop2").addEventListener("click", () => stopTimer("time2"));

    document.getElementById("start3").addEventListener("click", () => startTimer("time3", 120));
    document.getElementById("stop3").addEventListener("click", () => stopTimer("time3"));
});