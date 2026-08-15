// ===============================
// GOOGLE SHEETS
// ===============================

const RSVP_URL =
    "https://script.google.com/macros/s/AKfycbwsrNSHsIY1qlU7iU83T0MzbzWcR5umOr-pcV_IjWd4JONE1e_3kRV5giMltjMDpW0w/exec";


// ===============================
// OPEN INVITATION
// ===============================

function openInvitation() {

    const welcome =
        document.getElementById("welcome");

    const mainInvitation =
        document.getElementById("mainInvitation");

    const song =
        document.getElementById("weddingSong");


    // Start the song

    if (song) {

        song.volume = 0;

        song.play()
            .then(function () {

                fadeInMusic();

            })
            .catch(function (error) {

                console.log(
                    "Music could not start:",
                    error
                );

            });

    }


    // Hide welcome screen

    welcome.classList.add("hide");


    setTimeout(function () {

        welcome.style.display = "none";

        mainInvitation.style.display = "block";

        window.scrollTo(0, 0);

        showCurrentPage();

    }, 1000);

}


// ===============================
// MUSIC FADE IN
// ===============================

function fadeInMusic() {

    const song =
        document.getElementById("weddingSong");


    if (!song) {
        return;
    }


    let volume = 0;


    const fade =
        setInterval(function () {

            volume += 0.02;


            if (volume >= 1) {

                volume = 1;

                clearInterval(fade);

            }


            song.volume = volume;

        }, 100);

}


// ===============================
// PAGE ANIMATION
// ===============================

function showCurrentPage() {

    const pages =
        document.querySelectorAll(".page");


    pages.forEach(function (page) {

        const top =
            page.getBoundingClientRect().top;

        const bottom =
            page.getBoundingClientRect().bottom;

        const windowHeight =
            window.innerHeight;


        if (
            top < windowHeight * 0.8 &&
            bottom > windowHeight * 0.2
        ) {

            page.classList.add("show-page");

        }

    });

}


window.addEventListener(
    "scroll",
    showCurrentPage
);


window.addEventListener(
    "load",
    showCurrentPage
);


// ===============================
// COUNTDOWN
// ===============================

function updateCountdown() {

    const engagementDate =
        new Date(
            "September 10, 2026 20:00:00"
        ).getTime();


    const now =
        new Date().getTime();


    const difference =
        engagementDate - now;


    const days =
        document.getElementById("days");

    const hours =
        document.getElementById("hours");

    const minutes =
        document.getElementById("minutes");

    const seconds =
        document.getElementById("seconds");


    if (
        !days ||
        !hours ||
        !minutes ||
        !seconds
    ) {

        return;

    }


    if (difference <= 0) {

        days.textContent = "00";

        hours.textContent = "00";

        minutes.textContent = "00";

        seconds.textContent = "00";

        return;

    }


    const totalSeconds =
        Math.floor(
            difference / 1000
        );


    const daysValue =
        Math.floor(
            totalSeconds / 86400
        );


    const hoursValue =
        Math.floor(
            (totalSeconds % 86400) / 3600
        );


    const minutesValue =
        Math.floor(
            (totalSeconds % 3600) / 60
        );


    const secondsValue =
        totalSeconds % 60;


    days.textContent =
        String(daysValue).padStart(2, "0");


    hours.textContent =
        String(hoursValue).padStart(2, "0");


    minutes.textContent =
        String(minutesValue).padStart(2, "0");


    seconds.textContent =
        String(secondsValue).padStart(2, "0");

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);


// ===============================
// GUEST MESSAGE
// ===============================

function sendGuestMessage() {

    const nameInput =
        document.getElementById("guestName");

    const messageInput =
        document.getElementById("guestMessage");

    const form =
        document.getElementById("messageForm");

    const thankYou =
        document.getElementById("messageThankYou");


    if (
        !nameInput ||
        !messageInput ||
        !form ||
        !thankYou
    ) {

        return;

    }


    const name =
        nameInput.value.trim();


    const message =
        messageInput.value.trim();


    // Check name

    if (name === "") {

        alert(
            "Please enter your name 🤍"
        );

        nameInput.focus();

        return;

    }


    // Check message

    if (message === "") {

        alert(
            "Please write a little message for us 🤍"
        );

        messageInput.focus();

        return;

    }


    // Data sent to Google Sheets

    const data = {

        name: name,

        phone: "",

        guests: "",

        message: message,

        attendance: "MESSAGE"

    };


    // Disable button while sending

    const button =
        form.querySelector(
            ".submit-rsvp"
        );


    if (button) {

        button.disabled = true;

        button.textContent =
            "SENDING...";

    }


    fetch(
        RSVP_URL,
        {
            method: "POST",

            body: JSON.stringify(data)
        }
    )
    .then(function (response) {

        return response.json();

    })
    .then(function () {

        // Hide form

        form.style.display = "none";


        // Show thank you

        thankYou.classList.add("show");

    })
    .catch(function (error) {

        console.error(error);


        if (button) {

            button.disabled = false;

            button.textContent =
                "SEND YOUR MESSAGE ♡";

        }


        alert(
            "Something went wrong. Please try again. 🤍"
        );

    });

}
// ===============================
// MUSIC TOGGLE
// ===============================
// ===============================
// CLASSIC MUSIC TOGGLE
// ===============================

function toggleMusic() {

    const song =
        document.getElementById("weddingSong");

    const button =
        document.getElementById("musicToggle");


    if (!song || !button) {
        return;
    }


    if (song.paused) {

        song.play();

        button.textContent = "♫";

        button.classList.remove("music-off");

    } else {

        song.pause();

        button.textContent = "♩";

        button.classList.add("music-off");

    }

}