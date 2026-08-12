// ========================================
// PAGE NAVIGATION
// ========================================

const pages = document.querySelectorAll(".page");

function showPage(pageId) {

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ========================================
// OPEN SURPRISE
// ========================================

document.getElementById("startBtn").addEventListener("click", function() {

    showPage("photos");

    confettiBurst(40);

});


// ========================================
// OPEN LETTER
// ========================================

document.getElementById("letterBtn").addEventListener("click", function() {

    showPage("letter");

    confettiBurst(25);

});


// ========================================
// OPEN WISH PAGE
// ========================================

document.getElementById("wishBtn").addEventListener("click", function() {

    showPage("wish");

});


// ========================================
// BLOW CANDLES
// ========================================

document.getElementById("blowBtn").addEventListener("click", function() {

    const flames = document.querySelectorAll(".mini-flames span");

    flames.forEach(function(flame) {

        flame.style.animation = "none";
        flame.style.opacity = "0";
        flame.style.transform = "scale(0)";
        flame.style.transition = "all 0.5s ease";

    });

    this.textContent = "🎉 YAY! 🎉";

    document.getElementById("finalNote").classList.add("show");

    confettiBurst(100);

    createHearts(20);

});


// ========================================
// CONFETTI
// ========================================

function confettiBurst(amount) {

    const container = document.querySelector(".confetti");

    const colors = [
        "#e98ba9",
        "#d95782",
        "#f3c4d3",
        "#b8aa87",
        "#ffffff"
    ];

    for (let i = 0; i < amount; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        piece.style.animationDuration =
            2.5 + Math.random() * 2 + "s";

        piece.style.transform =
            "rotate(" + Math.random() * 360 + "deg)";

        container.appendChild(piece);

        setTimeout(function() {

            piece.remove();

        }, 5000);

    }
}


// ========================================
// FLOATING HEARTS
// ========================================

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        if (Math.random() > 0.5) {
            heart.textContent = "💗";
        } else {
            heart.textContent = "💕";
        }

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            18 + Math.random() * 25 + "px";

        heart.style.zIndex = "30";

        heart.style.pointerEvents = "none";

        heart.style.transition =
            "transform 3s ease, opacity 3s ease";

        document.body.appendChild(heart);

        setTimeout(function() {

            heart.style.transform =
                "translateY(-" +
                (window.innerHeight + 100) +
                "px)";

            heart.style.opacity = "0";

        }, 50);

        setTimeout(function() {

            heart.remove();

        }, 3500);

    }
}