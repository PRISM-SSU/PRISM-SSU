/* ========================================
   00. COMMON HEADER & FOOTER
======================================== */

const headerPlaceholder =
    document.getElementById("shared-header");

const footerPlaceholder =
    document.getElementById("shared-footer");


if (headerPlaceholder) {

    headerPlaceholder.innerHTML = `

        <div class="nav-container">

            <a href="../index.html" class="logo">

                <img src="../logo.webp" alt="PRISM Lab">

            </a>

            <button class="menu-toggle"
                    aria-label="Open navigation"
                    aria-controls="main-nav"
                    aria-expanded="false">

                <span></span>
                <span></span>
                <span></span>

            </button>

            <nav class="navigation" id="main-nav">

                <a href="../index.html"
                   class="nav-link">
                    Home
                </a>

                <div class="dropdown">

                    <button class="nav-link dropdown-toggle active"
                            aria-expanded="false"
                            aria-controls="members-menu">

                        Members
                        <span class="dropdown-arrow"></span>

                    </button>

                    <div class="dropdown-menu" id="members-menu">

                        <a href="professor.html">
                            Professor
                        </a>

                        <a href="current.html">
                            Current Members
                        </a>

                        <a href="alumni.html">
                            Alumni
                        </a>

                    </div>

                </div>

                <a href="../index.html#research"
                   class="nav-link">
                    Research
                </a>

                <a href="https://sites.google.com/view/ssu-prism/projects"
                   class="nav-link">
                    Projects
                </a>

                <a href="https://sites.google.com/view/ssu-prism/publications"
                   class="nav-link">
                    Publications
                </a>

                <a href="../index.html#news"
                   class="nav-link">
                    News
                </a>

                <a href="https://sites.google.com/view/ssu-prism/gallery"
                   class="nav-link">
                    Gallery
                </a>

                <a href="#contact"
                   class="nav-link">
                    Contact
                </a>

            </nav>

        </div>

    `;

}


if (footerPlaceholder) {

    footerPlaceholder.innerHTML = `

        <div class="footer-container" id="contact">

            <div class="footer-left">

                <h2>PRISM Lab<span>.</span></h2>

                <p>
                    Department of Chemical Engineering<br>
                    Soongsil University
                </p>

            </div>

            <div class="footer-right">

                <h3>Contact</h3>

                <p>Prof. Howoun Jung</p>

                <p>
                    Room 309, Research Building<br>
                    369 Sangdo-ro, Dongjak-gu,<br>
                    Seoul 06978, Republic of Korea
                </p>

                <a href="mailto:howoun@ssu.ac.kr">
                    howoun@ssu.ac.kr
                </a>

            </div>

        </div>

        <div class="copyright">

            © ${new Date().getFullYear()} PRISM Lab.
            Soongsil University. All rights reserved.

        </div>

    `;

}


/* ========================================
   PROFILE IMAGE FALLBACK
======================================== */

document.querySelectorAll(".profile-photo img")
    .forEach(function (image) {

        function hideMissingImage() {

            image.hidden = true;

        }

        image.addEventListener("error", hideMissingImage);

        if (image.complete && image.naturalWidth === 0) {

            hideMissingImage();

        }

    });

/* ========================================
   01. NAVIGATION
======================================== */

const menuToggle = document.querySelector(".menu-toggle");

const navigation = document.querySelector(".navigation");

const dropdown = document.querySelector(".dropdown");

const dropdownToggle = document.querySelector(".dropdown-toggle");

const desktop = window.matchMedia("(min-width: 1101px)");


function setDropdown(open) {

    dropdown.classList.toggle("open", open);

    dropdownToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

}


function closeNavigation() {

    navigation.classList.remove("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    setDropdown(false);

}


/* Mobile Menu */

menuToggle.addEventListener("click", function () {

    const open = navigation.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    if (!open) {
        setDropdown(false);
    }

});


/* Members Dropdown */

dropdownToggle.addEventListener("click", function () {

    setDropdown(
        !dropdown.classList.contains("open")
    );

});


dropdown.addEventListener("mouseenter", function () {

    if (desktop.matches) {
        setDropdown(true);
    }

});


dropdown.addEventListener("mouseleave", function () {

    if (
        desktop.matches &&
        !dropdown.contains(document.activeElement)
    ) {
        setDropdown(false);
    }

});


dropdown.addEventListener("focusout", function (event) {

    if (!dropdown.contains(event.relatedTarget)) {
        setDropdown(false);
    }

});


/* Close Menu */

document.addEventListener("click", function (event) {

    if (!dropdown.contains(event.target)) {
        setDropdown(false);
    }

    if (!event.target.closest(".header")) {
        closeNavigation();
    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (dropdown.classList.contains("open")) {

            setDropdown(false);
            dropdownToggle.focus();

        } else if (navigation.classList.contains("open")) {

            closeNavigation();
            menuToggle.focus();

        }

    }

});


navigation.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeNavigation);

});


desktop.addEventListener("change", closeNavigation);


/* ========================================
   02. CANVAS SETTINGS
======================================== */

const intro = document.getElementById("intro");

const canvas = document.getElementById("network");

if (intro && canvas) {

    const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let width;
let height;

let time = 0;
let lastTime = 0;
let animationFrame;

let isVisible = true;


/* ========================================
   03. GRAPHIC SETTINGS
======================================== */

const settings = {

    // 입자 사이의 가로 간격
    particleSpacing: 40,

    // 입자 세로 개수
    rows: 12,

    // 움직임 속도
    speed: 0.45,

    // 마우스 반응 범위
    mouseRadius: 110,

    // 마우스 반응 강도
    mouseStrength: 0.18,

    // 연결선 두께
    lineWidth: 0.7,

    // 연결선 투명도
    lineOpacity: 0.22,

    // 위쪽 그래픽 색상
    topColor: "130, 185, 255",

    // 아래쪽 그래픽 색상
    bottomColor: "95, 225, 220",

    // 최대 프레임
    maxFPS: 30

};


/* ========================================
   04. MOUSE INTERACTION
======================================== */

const mouse = {

    x: -500,
    y: -500

};


intro.addEventListener("pointermove", function (event) {

    const rect = intro.getBoundingClientRect();

    mouse.x = event.clientX - rect.left;

    mouse.y = event.clientY - rect.top;

});


intro.addEventListener("pointerleave", function () {

    mouse.x = -500;
    mouse.y = -500;

});


/* ========================================
   05. CANVAS RESIZE
======================================== */

function resizeCanvas() {

    width = intro.clientWidth;

    height = intro.clientHeight;

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = width * pixelRatio;

    canvas.height = height * pixelRatio;

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    drawNetwork();

}


/* ========================================
   06. NETWORK GRAPHIC
======================================== */

function drawNetwork() {

    ctx.clearRect(0, 0, width, height);

    const columns = Math.max(
        1,
        Math.ceil(width / settings.particleSpacing)
    );


    for (const side of [-1, 1]) {

        const color = side === 1
            ? settings.bottomColor
            : settings.topColor;

        let previousRow = [];


        for (let j = 0; j < settings.rows; j++) {

            const row = [];

            const v = j / (settings.rows - 1);


            for (let k = -2; k <= columns + 2; k++) {

                const seed = k * 73 + j * 57;

                const u = (

                    k

                    + 0.34 * Math.sin(seed)

                    + 0.15 * Math.sin(time + seed)

                ) / columns;


                /* Wave Movement */

                const phase =

                    5.5 * u

                    + side * 0.52 * time

                    + v * 2.3;


                let x = width * u;

                let y = height * (

                    0.5 + side * (

                        0.38

                        + 0.28 * (v - 0.5)

                        + 0.095 * Math.sin(phase)

                        + 0.035 * Math.cos(

                            phase * 2
                            - v * 4
                            + time * 0.3

                        )

                    )

                ) + 5 * Math.cos(seed);


                /* Mouse Interaction */

                const dx = x - mouse.x;

                const dy = y - mouse.y;

                const distanceSquared = dx * dx + dy * dy;

                const influence = Math.exp(

                    -distanceSquared /

                    (settings.mouseRadius ** 2)

                );

                x += dx * influence * settings.mouseStrength;

                y += dy * influence * settings.mouseStrength;


                /* Particle Opacity */

                const alpha =

                    0.18

                    + 0.8 * Math.pow(

                        Math.sin(v * Math.PI),

                        2

                    );


                /* Connecting Lines */

                ctx.beginPath();

                const neighbors = [

                    row[row.length - 1],

                    previousRow[k + 2],

                    previousRow[k + 1]

                ];


                for (const point of neighbors) {

                    if (point) {

                        ctx.moveTo(x, y);

                        ctx.lineTo(point.x, point.y);

                    }

                }


                const lineOpacity =

                    settings.lineOpacity * alpha

                    + 0.2 * influence;


                ctx.strokeStyle =
                    `rgba(${color}, ${lineOpacity})`;

                ctx.lineWidth = settings.lineWidth;

                ctx.stroke();


                /* Particle Size */

                const radius =

                    0.65

                    + 1.2 * Math.pow(

                        Math.cos(seed * 1.32),

                        12

                    )

                    + influence;


                /* Particle Drawing */

                const particleOpacity =

                    alpha * (

                        0.7

                        + 0.25 * Math.sin(time + seed)

                    );


                ctx.fillStyle =
                    `rgba(${color}, ${particleOpacity})`;


                ctx.beginPath();

                ctx.arc(
                    x,
                    y,
                    radius,
                    0,
                    Math.PI * 2
                );

                ctx.fill();


                row.push({

                    x: x,
                    y: y

                });

            }

            previousRow = row;

        }

    }

}


/* ========================================
   07. ANIMATION LOOP
======================================== */

function animate(currentTime) {

    const frameInterval = 1000 / settings.maxFPS;

    const elapsed = currentTime - lastTime;

    if (elapsed >= frameInterval) {

        time += Math.min(elapsed, 60)
            / 1000
            * settings.speed;

        lastTime = currentTime;

        drawNetwork();

    }

    animationFrame = requestAnimationFrame(animate);

}


/* ========================================
   08. PERFORMANCE MANAGEMENT
======================================== */

function updateAnimation() {

    cancelAnimationFrame(animationFrame);

    if (

        isVisible

        && !document.hidden

        && !reducedMotion.matches

    ) {

        animationFrame = requestAnimationFrame(animate);

    }

}


/* Stop animation outside viewport */

const observer = new IntersectionObserver(

    function (entries) {

        isVisible = entries[0].isIntersecting;

        updateAnimation();

    },

    {
        threshold: 0
    }

);

observer.observe(intro);


/* ========================================
   09. EVENT LISTENERS
======================================== */

window.addEventListener("resize", resizeCanvas);

document.addEventListener(
    "visibilitychange",
    updateAnimation
);

reducedMotion.addEventListener(
    "change",
    updateAnimation
);


/* ========================================
   10. INITIALIZATION
======================================== */

resizeCanvas();

updateAnimation();

}
