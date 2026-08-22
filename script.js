const body = document.body;
const pullLever = document.getElementById("pullLever");

let isActive = false;

// مکینیکل کلک ساؤنڈ
const clickSound = new Audio("https://assets.codepen.io/605876/click.mp3");

pullLever.addEventListener("click", () => {
    isActive = !isActive;
    
    // اسٹیٹ کو آن یا آف کریں
    body.setAttribute("data-active", isActive);

    // ساؤنڈ چلائیں
    clickSound.currentTime = 0;
    clickSound.play().catch(e => console.log("Audio play prevented by browser policy"));
});