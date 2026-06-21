const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const constellation = document.getElementById("constellation");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const memoryModal = document.getElementById("memoryModal");
const closeModal = document.getElementById("closeModal");

const futureModal = document.getElementById("futureModal");
const closeFuture = document.getElementById("closeFuture");

const futureStar = document.getElementById("futureStar");

const memoryImage = document.getElementById("memoryImage");
const memoryText = document.getElementById("memoryText");

let musicPlaying = false;
let visitedStars = new Set();

const memories = {
    1: {
        image: "recuerdo1.png",
        text: "La razón por la que empezamos a hablar (te aprovechaste de mí)."
    },

    2: {
        image: "recuerdo2.jpg",
        text: "Nuestras conversaciones nocturnas hasta las 5 de la mañana riéndonos de nuestras tonterías."
    },

    3: {
        image: "recuerdo3.png",
        text: "La primera vez que nos pasamos el 99 noches juntos (claramente no moriste ni una vez)."
    },

    4: {
        image: "recuerdo4.jpg",
        text: "Todas las películas que hemos ido a ver juntos."
    },

    5: {
        image: "recuerdo5.jpg",
        text: "Las primeras fotos tuyas que me mandaste y dos que te saqué sin que te dieras cuenta :)."
    },

    6: {
        image: "recuerdo6.jpg",
        text: "Todas las series que no vimos, que tenemos pendientes y las que nos quedan por ver :D."
    },

    7: {
        image: "recuerdo7.jpg",
        text: "Todas nuestras fotos juntos (son pocas pero aún tenemos tiempo de sacarnos más)."
    },

    8: {
        image: "recuerdo8.jpg",
        text: "Todos nuestros hijos juntitos, primero Pookie y Polala, luego Poio (que no sale 🥺) y Ajo, luego Jack, que ha sido bautizado hace poco y me han dicho que estás embarazada :D."
    }
};

// Entrar a la constelación

enterBtn.addEventListener("click", () => {

    intro.style.display = "none";
    constellation.style.display = "block";

    createBackgroundStars();
    createHearts();
    drawLines();

    music.play();
    musicPlaying = true;
    musicBtn.textContent = "🔇";

});

// Música

musicBtn.addEventListener("click", () => {

    if (musicPlaying) {

        music.pause();
        musicBtn.textContent = "🔇";

    } else {

        music.play();
        musicBtn.textContent = "🎵";

    }

    musicPlaying = !musicPlaying;

});

// Estrellas

document.querySelectorAll(".star").forEach(star => {

    star.addEventListener("click", () => {

        const id = star.dataset.memory;

        star.classList.add("flash");
        star.classList.add("visited");

        visitedStars.add(id);

        setTimeout(() => {
            star.classList.remove("flash");
        }, 1000);

        memoryImage.src = memories[id].image;
        memoryText.textContent = memories[id].text;

        memoryModal.style.display = "flex";

        checkFutureUnlock();

    });

});

// Cerrar recuerdo

closeModal.addEventListener("click", () => {

    memoryModal.style.display = "none";

});

// Cerrar futuro

closeFuture.addEventListener("click", () => {

    futureModal.style.display = "none";

});

// Estrella final

futureStar.addEventListener("click", () => {

    if (!futureStar.classList.contains("unlocked")) return;

    futureModal.style.display = "flex";

});

// Desbloqueo

function checkFutureUnlock(){

    if(visitedStars.size === 8){

        futureStar.classList.add("unlocked");

    }

}

// Estrellas de fondo

function createBackgroundStars(){

    const bg = document.getElementById("spaceBackground");

    for(let i = 0; i < 180; i++){

        const star = document.createElement("div");

        star.classList.add("bg-star");

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDuration =
        (Math.random() * 4 + 2) + "s";

        bg.appendChild(star);

    }

}

// Corazones

function createHearts(){

    const bg = document.getElementById("spaceBackground");

    for(let i = 0; i < 12; i++){

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "💙";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDelay =
        (Math.random() * 20) + "s";

        heart.style.fontSize =
        (Math.random() * 50 + 40) + "px";

        bg.appendChild(heart);

    }

}

// Líneas constelación

function drawLines(){

    const svg = document.getElementById("constellationLines");

    const stars = document.querySelectorAll(".star");

    for(let i = 0; i < stars.length - 1; i++){

        const a = stars[i].getBoundingClientRect();
        const b = stars[i + 1].getBoundingClientRect();

        const line =
        document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line"
        );

        line.setAttribute("x1", a.left + 11);
        line.setAttribute("y1", a.top + 11);

        line.setAttribute("x2", b.left + 11);
        line.setAttribute("y2", b.top + 11);

        svg.appendChild(line);

    }

}