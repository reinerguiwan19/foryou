const noBtn = document.getElementById("noBtn");

let initialized = false;

noBtn.addEventListener("mouseenter", () => {
    // First hover: freeze its current position
    if (!initialized) {
        const rect = noBtn.getBoundingClientRect();

        noBtn.style.position = "fixed";
        noBtn.style.left = rect.left + "px";
        noBtn.style.top = rect.top + "px";

        initialized = true;
    }

    const rect = noBtn.getBoundingClientRect();

    const jump = 30; // small teleport

    const angle = Math.random() * Math.PI * 2;

    let x = rect.left + Math.cos(angle) * jump;
    let y = rect.top + Math.sin(angle) * jump;

    x = Math.max(10, Math.min(window.innerWidth - rect.width - 10, x));
    y = Math.max(10, Math.min(window.innerHeight - rect.height - 10, y));

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});
const music = document.getElementById("bgMusic");
const box = document.getElementById("lyrics");
const btn = document.getElementById("musicBtn");

let current = 0;

music.addEventListener("timeupdate", () => {
    while (
        current < lyricData.length &&
        music.currentTime >= lyricData[current].time
    ) {
        const p = document.createElement("p");
        p.textContent = lyricData[current].text;
        p.className = "lyric";

        document.querySelectorAll(".lyric").forEach(el => {
            el.classList.remove("active");
        });

        p.classList.add("active");
        box.appendChild(p);

        p.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        current++;
    }
});

function toggleMusic() {
    if (music.paused) {
        music.play();
        
    } else {
        music.pause(); // freezes music
        btn.innerHTML = "▶️ Play";
    }
}

function startExperience(){

    music.play();

}
window.addEventListener("load", () => {
    const name = localStorage.getItem("visitorName");

    if (name) {
        document.getElementById("welcomeTitle").textContent =
            `For ${name} ❤️`;
    }
});