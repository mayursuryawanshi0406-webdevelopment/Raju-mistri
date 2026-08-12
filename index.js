const song = document.getElementById("song");
const playButton = document.getElementById("play");

const progress = document.querySelector(".progress");

const currentTime = document.getElementById("currentTime");
const totalTime = document.getElementById("totalTime");

const record = document.querySelector(".record");


/* Play / Pause */

playButton.addEventListener("click", () => {

    if (song.paused) {

        song.play();

        playButton.innerHTML = "❚❚";

        record.classList.add("playing");

    } else {

        song.pause();

        playButton.innerHTML = "▶";

        record.classList.remove("playing");
    }

});


/* Total duration */

song.addEventListener("loadedmetadata", () => {

    totalTime.textContent =
        formatTime(song.duration);

});


/* Progress */

song.addEventListener("timeupdate", () => {

    const percent =
        (song.currentTime / song.duration) * 100;

    progress.style.width = percent + "%";

    currentTime.textContent =
        formatTime(song.currentTime);

});


/* Time format */

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        Math.floor(seconds % 60)
            .toString()
            .padStart(2, "0");

    return `${minutes}:${secs}`;
}


/* Click progress bar */

document
    .querySelector(".progress-container")
    .addEventListener("click", (e) => {

        const width =
            e.currentTarget.clientWidth;

        const clickX =
            e.offsetX;

        song.currentTime =
            (clickX / width) * song.duration;

    });


/* Current time */

function updateTime() {

    const now = new Date();

    let hours = now.getHours();

    let minutes =
        now.getMinutes()
            .toString()
            .padStart(2, "0");

    let ampm =
        hours >= 12 ? "pm" : "am";

    hours =
        hours % 12 || 12;

    document.getElementById("time").textContent =
        `${hours}:${minutes} ${ampm}`;
}

updateTime();

setInterval(updateTime, 1000);