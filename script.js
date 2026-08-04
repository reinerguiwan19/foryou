
const lyricData = [
    { time: 0, text: "Ang mundo" },
    { time: 3, text: "Kaya't sana ay tayo nalang" },
    { time: 7, text: "Baka pwedeng ako nalang" },
    { time: 10, text: "Ako sana ay mapagbigyan" },
    { time: 13, text: "Baka pwedeng tayo nalang" },
    { time: 16, text: "Isisigaw, ihihiyaw" },
    { time: 19, text: "Tibok ng puso ay ikaw" },
    { time: 23, text: "pwede ba?" },
    { time: 24, text: "O pwede ka" },
    { time: 26, text: "Halika tayong dalawa ❤️" }
];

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
    if (music.readyState === 0) {
        music.load();
    }

    if (music.paused) {
        current = 0;
        box.innerHTML = "";

        music.currentTime = 0;

        music.play().then(() => {
            btn.textContent = "⏸ Pause";
        }).catch(err => {
            console.error(err.name, err.message);
            alert(err.name + ": " + err.message);
        });
    } else {
        music.pause();
        btn.textContent = "▶️ Play";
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


