
/* ==============================
   FONDO DE ESTRELLAS
============================== */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = Array.from({ length: 150 }, () => ({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        radius: Math.random() * 1.8,

        alpha: Math.random(),

        speed: Math.random() * 0.015 + 0.003

    }));

}


function animateStars() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha > 1 || star.alpha < 0.1) {

            star.speed *= -1;

        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.shadowBlur = 10;
        ctx.shadowColor = "white";

        ctx.fill();

    });

    requestAnimationFrame(animateStars);

}


resizeCanvas();
animateStars();

window.addEventListener("resize", resizeCanvas);


/* ==============================
   ELEMENTOS HTML
============================== */

const intro = document.getElementById("intro");

const surprise = document.getElementById("surprise");

const openButton = document.getElementById("openButton");

const againButton = document.getElementById("againButton");

const floatingMessage = document.getElementById("floatingMessage");


/* ==============================
   DESCUBRIR LA SORPRESA
============================== */

openButton.addEventListener("click", () => {

    intro.classList.add("hidden");

    surprise.classList.remove("hidden");

    floatingMessage.style.display = "none";

    createMagic();

});


/* ==============================
   VOLVER A LA PANTALLA INICIAL
============================== */

againButton.addEventListener("click", () => {

    surprise.classList.add("hidden");

    intro.classList.remove("hidden");

    floatingMessage.style.display = "block";

});


/* ==============================
   PARTÍCULAS MÁGICAS
============================== */

function createMagic() {

    const symbols = ["✦", "✧", "♡", "✨", "★"];

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("div");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.position = "fixed";

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.top = "100vh";

        particle.style.color = "#f5caff";

        particle.style.fontSize =
            (12 + Math.random() * 20) + "px";

        particle.style.pointerEvents = "none";

        particle.style.zIndex = "1";

        particle.style.textShadow = "0 0 15px #e6aaff";

        document.body.appendChild(particle);

        const duration = 2500 + Math.random() * 2500;

        const animation = particle.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 0
                },

                {
                    opacity: 1,
                    offset: 0.2
                },

                {
                    transform:
                        `translateY(-${window.innerHeight + 150}px) rotate(360deg)`,

                    opacity: 0
                }
            ],

            {
                duration: duration,
                easing: "ease-out"
            }

        );

        animation.onfinish = () => {

            particle.remove();

        };

    }

}
