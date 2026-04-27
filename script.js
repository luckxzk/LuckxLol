// ===== FUNDO =====
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "LUCKXWW2024";
const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);
const drops = Array(columns).fill(1);

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#8a2be2";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(draw, 33);

// ===== SPA =====
const content = document.getElementById("content");

function loadPage(page) {
    if (page === "home") {
        content.innerHTML = `<img src="img/site%20luckx.png" class="logo">`;
    }

    if (page === "shop") {
        content.innerHTML = `<h1 class="glitch" data-text="SOON">SOON</h1>`;
    }

    if (page === "contact") {
        content.innerHTML = `
            <a href="https://discord.gg/cE3MH7jTcz" target="_blank" class="discord-btn">
                ENTRAR NO DISCORD
            </a>
        `;
    }
}

loadPage("home");

// ===== MUSICA =====
const music = document.getElementById("music");
const playBtn = document.getElementById("playBtn");

// tenta autoplay ao carregar
window.addEventListener("load", () => {
    music.volume = 0.5;

    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // fallback: ativa em qualquer interação
            const startMusic = () => {
                music.muted = false;
                music.play();

                window.removeEventListener("click", startMusic);
                window.removeEventListener("scroll", startMusic);
                window.removeEventListener("mousemove", startMusic);
                window.removeEventListener("keydown", startMusic);
            };

            window.addEventListener("click", startMusic);
            window.addEventListener("scroll", startMusic);
            window.addEventListener("mousemove", startMusic);
            window.addEventListener("keydown", startMusic);
        });
    }
});

// play/pause
function toggleMusic() {
    if (music.paused) {
        music.play();
        playBtn.innerText = "⏸";
    } else {
        music.pause();
        playBtn.innerText = "▶";
    }
}

// volume
function volumeUp() {
    if (music.volume < 1) music.volume += 0.1;
}

function volumeDown() {
    if (music.volume > 0) music.volume -= 0.1;
}
