/* =========================================================
   ELEMENTS
========================================================= */

const pages =
    document.querySelectorAll(".page");


const nextButtons =
    document.querySelectorAll(
        "[data-next]"
    );


const backButtons =
    document.querySelectorAll(
        "[data-prev]"
    );


const emojiContainer =
    document.getElementById(
        "emojiContainer"
    );


/* =========================================================
   EMOJI
========================================================= */

const emojis = [

    "😂",
    "🤣",
    "😭",
    "🤡",
    "💀",
    "🗿",
    "🫵",
    "🎂",
    "🥳",
    "🔥",
    "💩",
    "🐸",
    "🦆",
    "🍜",
    "🚨",
    "💙",
    "💥",
    "⭐",
    "😎",
    "🫠"

];


/* =========================================================
   SHOW PAGE
========================================================= */

function showPage(pageId) {


    pages.forEach(
        (page) => {

            page.classList.remove(
                "active"
            );

        }
    );


    const targetPage =
        document.getElementById(
            pageId
        );


    if (!targetPage) {

        return;

    }


    targetPage.classList.add(
        "active"
    );


    /*
     * Selalu mulai dari bagian
     * paling atas ketika pindah slide.
     */

    targetPage.scrollTop = 0;


    /*
     * Emoji random setiap
     * pindah slide.
     */

    createEmojiBurst();

}


/* =========================================================
   NEXT BUTTON
========================================================= */

nextButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            function () {


                const nextPage =
                    this.getAttribute(
                        "data-next"
                    );


                showPage(
                    nextPage
                );


            }
        );

    }
);


/* =========================================================
   BACK BUTTON
========================================================= */

backButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            function () {


                const previousPage =
                    this.getAttribute(
                        "data-prev"
                    );


                showPage(
                    previousPage
                );


            }
        );

    }
);


/* =========================================================
   FLOATING EMOJI
========================================================= */

function createFloatingEmoji() {


    if (!emojiContainer) {

        return;

    }


    const emoji =
        document.createElement(
            "div"
        );


    emoji.classList.add(
        "floating-emoji"
    );


    emoji.innerText =
        emojis[
            Math.floor(
                Math.random() *
                emojis.length
            )
        ];


    emoji.style.left =
        Math.random() * 100 +
        "%";


    emoji.style.fontSize =
        (
            18 +
            Math.random() * 30
        ) +
        "px";


    const duration =
        5 +
        Math.random() * 5;


    emoji.style.animationDuration =
        duration +
        "s";


    emojiContainer.appendChild(
        emoji
    );


    setTimeout(
        () => {

            emoji.remove();

        },
        duration * 1000
    );

}


/* =========================================================
   CONTINUOUS EMOJI
========================================================= */

setInterval(
    createFloatingEmoji,
    900
);


/* =========================================================
   EMOJI BURST
========================================================= */

function createEmojiBurst() {


    for (
        let i = 0;
        i < 18;
        i++
    ) {


        setTimeout(
            () => {

                createFloatingEmoji();

            },
            i * 70
        );


    }

}


/* =========================================================
   INITIAL BURST
========================================================= */

setTimeout(
    () => {

        createEmojiBurst();

    },
    500
);


/* =========================================================
   KEYBOARD NAVIGATION
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {


        /*
         * ESC = kembali ke slide sebelumnya
         * menggunakan tombol Back yang tersedia.
         */

        if (
            event.key === "Escape"
        ) {

            const activePage =
                document.querySelector(
                    ".page.active"
                );


            if (
                !activePage
            ) {

                return;

            }


            const backButton =
                activePage.querySelector(
                    "[data-prev]"
                );


            if (backButton) {

                backButton.click();

            }

        }

    }
);


/* =========================================================
   INITIALIZATION
========================================================= */

showPage(
    "opening"
);