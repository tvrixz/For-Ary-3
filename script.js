document.addEventListener("DOMContentLoaded", () => {
    const revealButton = document.getElementById("revealButton");
    const secret = document.getElementById("secret");

    if (!revealButton || !secret) return;

    revealButton.addEventListener("click", () => {
        const isHidden = getComputedStyle(secret).display === "none";
        secret.style.display = isHidden ? "block" : "none";
        revealButton.setAttribute("aria-expanded", String(isHidden));
    });
});

// Add subtle floating hearts behind the page content.
document.addEventListener("DOMContentLoaded", () => {
    const heartColors = ["#f2b9d1", "#c8b7f2", "#fce6f4"];

    const createHeart = () => {
        const heart = document.createElement("span");
        heart.className = "heart";
        heart.textContent = Math.random() < 0.5 ? "\u2661" : "\u2665";
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.fontSize = `${12 + Math.random() * 14}px`;
        heart.style.animationDuration = `${7 + Math.random() * 5}s`;
        document.body.appendChild(heart);
        heart.addEventListener("animationend", () => heart.remove(), { once: true });
    };

    createHeart();
    window.setInterval(createHeart, 900);
});

