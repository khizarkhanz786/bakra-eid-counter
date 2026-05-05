// Bakra Eid date
let eidDate = new Date("June 7, 2026 00:00:00").getTime();

setInterval(() => {

    let now = new Date().getTime();
    let diff = eidDate - now;

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((diff % (1000 * 60)) / 1000);

    console.log(days, "Days", hours, "Hours", minutes, "Minutes", seconds, "Seconds");

    if (diff < 0) {
        console.log("Eid Mubarak 🎉");
    }

}, 1000);