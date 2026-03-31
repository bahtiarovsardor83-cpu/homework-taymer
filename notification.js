export function showNotification(message) {
    const div = document.createElement("div");
    div.className = "notification";
    div.textContent = message;

    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 3000);
}