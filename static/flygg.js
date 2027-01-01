// Hämtar HTML-element

const airplane = document.getElementById("airplane");
const infoBox = document.getElementById("flight-info");
const flightTitle = document.getElementById("flight-title");
const flightText = document.getElementById("flight-text");
const flightImage = document.getElementById("flight-image");
const flightContainer = document.getElementById("flight-container");

const pauseButton = document.getElementById("pause-flight");


// Alla destinationer

const destinations = [

    {
        id: "stockholm",
        x: 55,
        y: 17,
        title: "☀️ Stockholm",
        text: "Exempel: 12°C, molnigt och svag vind."
    },

    {
        id: "paris",
        x: 50.7,
        y: 22.9,
        title: "💶 Paris",
        text: "Valuta: Euro (EUR)."
    },

    {
        id: "new-york",
        x: 29.4,
        y: 27.4,
        title: "📖 New York",
        text: "En storstad i USA, känd för Times Square."
    },

    {
        id: "tokyo",
        x: 88.8,
        y: 30.2,
        title: "📷 Tokyo",
        text: "Upptäck Japans huvudstad genom bilder.",
        image: "../static/img/tokyo.jpg"
    }

];


// Grundinställningar

let flightIndex = 0;
let flightTimer;

let paused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Placerar destinationerna på kartan

destinations.forEach(destination => {

    const point = document.getElementById(destination.id);

    point.style.left = destination.x + "%";
    point.style.top = destination.y + "%";

});


// Visar information om destinationen

function showFlightInfo(destination) {

    flightTitle.textContent = destination.title;
    flightText.textContent = destination.text;

    // Kontrollerar om destinationen har en bild

    if (destination.image) {

        flightImage.src = destination.image;
        flightImage.hidden = false;

    } else {

        flightImage.hidden = true;

    }

    // Hämtar destinationens position

    const x = flightContainer.clientWidth * destination.x / 100;
    const y = flightContainer.clientHeight * destination.y / 100;

    // Placerar informationsboxen

    infoBox.style.left = Math.max(
        10,
        Math.min(
            x + 25,
            flightContainer.clientWidth - infoBox.offsetWidth - 10
        )
    ) + "px";

    infoBox.style.top = Math.max(
        10,
        Math.min(
            y + 25,
            flightContainer.clientHeight - infoBox.offsetHeight - 10
        )
    ) + "px";

    // Visar boxen

    infoBox.style.opacity = "1";

}


// Flyttar flygplanet

function fly() {

    if (paused) {
        return;
    }

    const destination = destinations[flightIndex];

    // Gömmer tidigare information

    infoBox.style.opacity = "0";

    // Flyttar flygplanet till nästa destination

    airplane.style.left = destination.x + "%";
    airplane.style.top = destination.y + "%";

    // Väntar tills flygplanet är framme

    flightTimer = setTimeout(() => {

        showFlightInfo(destination);

        // Stannar vid destinationen i fyra sekunder

        flightTimer = setTimeout(nextDestination, 4000);

    }, 3000);

}


// Går vidare till nästa destination

function nextDestination() {

    flightIndex++;

    if (flightIndex === destinations.length) {

        flightIndex = 0;

    }

    fly();

}


// Flygplanets startposition

airplane.style.left = destinations[0].x + "%";
airplane.style.top = destinations[0].y + "%";


// Visar första destinationen

showFlightInfo(destinations[0]);


// Startar animationen

if (!paused) {

    flightTimer = setTimeout(nextDestination, 4000);

} else {

    pauseButton.textContent = "Starta animationer";

}


// Pausar eller startar animationerna

pauseButton.addEventListener("click", () => {

    paused = !paused;

    if (paused) {

        clearTimeout(flightTimer);

        // Stoppar flygplanet på sin nuvarande position

        const position = getComputedStyle(airplane);

        const left = position.left;
        const top = position.top;

        airplane.style.transition = "none";
        airplane.style.left = left;
        airplane.style.top = top;

        pauseButton.textContent = "Starta animationer";

    } else {

        airplane.style.transition = "";

        pauseButton.textContent = "Pausa animationer";

        fly();

    }

    flightContainer.classList.toggle("paused", paused);

    iconAnimations.forEach(animation => {

        if (paused) {

            animation.pause();

        } else {

            animation.play();

        }

    });

});


// Justerar informationsboxen när skärmen ändrar storlek

window.addEventListener("resize", () => {

    if (infoBox.style.opacity === "1") {

        showFlightInfo(destinations[flightIndex]);

    }

});


// Gömmer Tokyo-bilden om bildfilen saknas

flightImage.addEventListener("error", () => {

    flightImage.hidden = true;

});