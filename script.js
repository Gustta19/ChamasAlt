window.addEventListener("scroll",function(){

    const header=document.querySelector(".header");

    header.classList.toggle("active",window.scrollY>50);

});

const videos=[

"videos/hero1.mp4",

"videos/hero2.mp4",

"videos/hero3.mp4"

];

let atual=0;

const video=document.getElementById("heroVideo");

setInterval(()=>{

atual++;

if(atual>=videos.length){

atual=0;

}

video.src=videos[atual];

video.play();

},7000);

const eventDate = new Date("July 12, 2026 16:30:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days = Math.floor(distance / (1000*60*60*24));

    const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((distance % (1000*60*60))/(1000*60));

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;

},1000);

// Data do próximo encontro
const eventDate = new Date("2026-07-04T16:30:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    if(distance <= 0){

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent =
        String(days).padStart(2,"0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2,"0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2,"0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);

document.getElementById("addToCalendar").addEventListener("click", function () {

    const title = "Chamas do Altíssimo - Próximo Encontro";

    const details = "Encontro do Grupo de Jovens Chamas do Altíssimo. Momento de oração, louvor, pregação e adoração.";

    const location = "Santuário São Judas Tadeu - Sorocaba/SP";

    // Data do evento (AJUSTE AQUI)
    const startDate = new Date("2026-07-04T16:30:00");
    const endDate = new Date("2026-07-04T19:00:00");

    function formatDate(date) {
        return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    }

    const start = formatDate(startDate);
    const end = formatDate(endDate);

    const url = `https://www.google.com/calendar/render?action=TEMPLATE
    &text=${encodeURIComponent(title)}
    &details=${encodeURIComponent(details)}
    &location=${encodeURIComponent(location)}
    &dates=${start}/${end}`;

    window.open(url, "_blank");

});

const carousel = document.querySelector(".store-carousel");

let isDown = false;
let startX;
let scrollLeft;

carousel.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
});

carousel.addEventListener("mouseleave", () => {
    isDown = false;
});

carousel.addEventListener("mouseup", () => {
    isDown = false;
});

carousel.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2;
    carousel.scrollLeft = scrollLeft - walk;
});