const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const giftSection = document.getElementById("giftSection");
const showGift = document.getElementById("showGift");
const gifts = document.getElementById("gifts");

// Move NO button away from cursor
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// When YES is clicked
yesBtn.addEventListener("click", () => {
    alert("Yay! I love you ❤️");
    giftSection.classList.remove("hidden");
});

// Show gifts
showGift.addEventListener("click", () => {
    gifts.classList.remove("hidden");
});
