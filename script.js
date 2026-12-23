
/* =================================
   ALIZA MAGICAL BIRTHDAY WEBSITE
================================= */

const skyScreen = document.getElementById("skyScreen");
const fireworksBtn = document.getElementById("fireworksBtn");
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let animationStarted = false;
let birthdayOpened = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* STARS */
const starsContainer = document.querySelector(".stars");

if (starsContainer) {
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        starsContainer.appendChild(star);
    }
}

/* FIREWORK ROCKET */
class Rocket {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.targetY = canvas.height * (0.15 + Math.random() * 0.4);
        this.speed = 5 + Math.random() * 3;
        this.color = randomColor();
        this.trail = [];
    }

    update() {
        this.trail.push({ x: this.x, y: this.y });

        if (this.trail.length > 8) {
            this.trail.shift();
        }

        this.y -= this.speed;

        if (this.y <= this.targetY) {
            explode(this.x, this.y, this.color);
            return false;
        }

        return true;
    }

    draw() {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);

        this.trail.forEach(point => {
            ctx.lineTo(point.x, point.y);
        });

        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

/* FIREWORK PARTICLES */
class Spark {
    constructor(x, y, color, angle, speed) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.life = 100;
        this.size = 2 + Math.random() * 3;
        this.gravity = 0.035;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.vx *= 0.99;
        this.vy *= 0.99;
        this.life -= 1.2;
    }

    draw() {
        ctx.globalAlpha = Math.max(0, this.life / 100);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

function randomColor() {
    const colors = [
        "#ff4db8",
        "#ffd700",
        "#00e5ff",
        "#a855f7",
        "#ff5e5e",
        "#7cff6b",
        "#ffffff"
    ];

    return colors[Math.floor(Math.random() * colors.length)];
}

function explode(x, y, color) {
    const amount = 85;

    for (let i = 0; i < amount; i++) {
        const angle = (Math.PI * 2 * i) / amount;
        const speed = 2 + Math.random() * 5;

        particles.push(
            new Spark(x, y, color, angle, speed)
        );
    }
}

function launchRocket() {
    fireworks.push(new Rocket());
}

/* ANIMATION LOOP */
function animateFireworks() {
    ctx.fillStyle = "rgba(7, 8, 23, 0.18)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    fireworks = fireworks.filter(rocket => {
        rocket.draw();
        return rocket.update();
    });

    particles = particles.filter(spark => {
        spark.update();
        spark.draw();
        return spark.life > 0;
    });

    if (animationStarted) {
        requestAnimationFrame(animateFireworks);
    }
}

/* START FIREWORK SHOW */
if (fireworksBtn) {
    fireworksBtn.addEventListener("click", () => {
        if (birthdayOpened) return;

        if (!animationStarted) {
            animationStarted = true;
            animateFireworks();
            fireworksBtn.textContent = "Enjoy the Magic! ✨";

            let launches = 0;

            const rocketInterval = setInterval(() => {
                launchRocket();
                launches++;

                if (launches >= 20) {
                    clearInterval(rocketInterval);
                }
            }, 350);

            setTimeout(() => {
                fireworksBtn.textContent = "Enter Birthday Surprise 💖";
            }, 7500);

        } else {
            birthdayOpened = true;
            skyScreen.style.transition = "opacity 1.5s";
            skyScreen.style.opacity = "0";

            setTimeout(() => {
                skyScreen.style.display = "none";

                const welcome = document.getElementById("welcome-screen");
                if (welcome) {
                    welcome.style.display = "flex";
                }
            }, 1500);
        }
    });
}

/* FLOATING HEARTS */
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = ["💖", "💕", "💗", "❤️"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = 15 + Math.random() * 20 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 700);

/* MAGIC PARTICLES */
const particlesContainer = document.getElementById("particles");

function createMagicParticle() {
    if (!particlesContainer) return;

    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = 3 + Math.random() * 4 + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => particle.remove(), 7000);
}

setInterval(createMagicParticle, 300);

/* SCREEN NAVIGATION */
function showScreen(screenId) {
    const screens = [
        "welcome-screen",
        "surprise-screen",
        "cake-screen",
        "gift-screen",
        "final-screen"
    ];

    screens.forEach(id => {
        const screen = document.getElementById(id);
        if (screen) screen.style.display = "none";
    });

    const selected = document.getElementById(screenId);

    if (selected) {
        selected.style.display = "flex";
    }
}

/* NAVIGATION BUTTONS */
document.querySelectorAll("[data-screen]").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.screen);
    });
});

/* GIFT OPENING */
const gift = document.querySelector(".gift");

if (gift) {
    gift.addEventListener("click", () => {
        gift.textContent = "🎁✨💖";
        gift.style.animation = "none";

        const message = document.getElementById("giftMessage");

        if (message) {
            message.style.display = "block";
        }
    });
}

/* MUSIC */
let audioContext;
let musicPlaying = false;
let musicTimer;

const musicBtn = document.getElementById("musicBtn");

function playNote(frequency, duration) {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

if (musicBtn) {
    musicBtn.addEventListener("click", async () => {
        if (!audioContext) {
            audioContext = new (
                window.AudioContext || window.webkitAudioContext
            )();
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        musicPlaying = !musicPlaying;

        if (musicPlaying) {
            musicBtn.textContent = "🔊";

            const notes = [
                523, 659, 784, 659,
                587, 698, 880, 698,
                523, 659, 784, 1046
            ];

            let index = 0;

            musicTimer = setInterval(() => {
                playNote(notes[index], 0.4);
                index = (index + 1) % notes.length;
            }, 450);

        } else {
            musicBtn.textContent = "🎵";
            clearInterval(musicTimer);
        }
    });
}

console.log("🎆 Happy Birthday Aliza! Website loaded successfully.");
