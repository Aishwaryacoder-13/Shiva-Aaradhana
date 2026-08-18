/* =================================
   MANTRA COUNTER
================================= */

let count = 0;


function chantMantra() {

    if (count < 108) {

        count++;

        document.getElementById("count").innerText = count;

        createPetal();

    }


    if (count === 108) {

        document.getElementById("count").innerText = "108";


        document.getElementById("blessingMessage").innerHTML =

            "🔱 Your 108 chants are complete. Har Har Mahadev 🙏";

    }

}



function resetMantra() {

    count = 0;

    document.getElementById("count").innerText = "0";

    document.getElementById("blessingMessage").innerHTML = "";

}



/* =================================
   MAHADEV BLESSING
================================= */

function receiveBlessing() {


    const messages = [

        "🔱 Mahadev is always with you. 🙏",

        "🕉️ May Shiva give you strength to overcome every challenge.",

        "🌙 May peace enter your heart and stay forever.",

        "🔱 Trust Mahadev. Everything will happen at the right time.",

        "🙏 May your family always be surrounded by happiness.",

        "✨ Keep faith. Mahadev knows what is best for you."

    ];


    const random =

        Math.floor(
            Math.random() * messages.length
        );


    document.getElementById("blessingMessage").innerHTML =

        messages[random];


    createManyPetals();

}



/* =================================
   FALLING PETALS
================================= */

function createPetal() {


    const petal =
        document.createElement("div");


    petal.classList.add("petal");


    petal.innerHTML = "🌸";


    petal.style.left =

        Math.random() * 100 + "vw";


    petal.style.animationDuration =

        (4 + Math.random() * 4) + "s";


    petal.style.fontSize =

        (12 + Math.random() * 18) + "px";


    document.body.appendChild(petal);


    setTimeout(() => {

        petal.remove();

    }, 8000);

}



function createManyPetals() {


    for (let i = 0; i < 20; i++) {


        setTimeout(() => {

            createPetal();

        }, i * 150);

    }

}



/* =================================
   AUTOMATIC PETALS
================================= */

setInterval(() => {

    createPetal();

}, 1800);



/* =================================
   MUSIC
================================= */

const musicBtn =
    document.getElementById("musicBtn");


const audio =
    document.getElementById("shivAudio");


let musicPlaying = false;


musicBtn.addEventListener("click", () => {


    if (!musicPlaying) {

        audio.play();

        musicBtn.innerHTML = "⏸️";

        musicPlaying = true;

    }


    else {

        audio.pause();

        musicBtn.innerHTML = "🎵";

        musicPlaying = false;

    }

});