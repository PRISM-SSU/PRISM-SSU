/* ========================================
   01. CANVAS SETTINGS
======================================== */

const intro = document.getElementById("intro");

const canvas = document.getElementById("network");

const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let width;
let height;

let time = 0;
let lastTime = 0;
let animationFrame;


/* ========================================
   02. GRAPHIC SETTINGS
======================================== */

const settings = {

    // 입자 사이의 가로 간격
    particleSpacing: 42,

    // 입자 세로 개수
    rows: 17,

    // 움직임 속도
    speed: 1,

    // 마우스 반응 범위
    mouseRadius: 135,

    // 마우스 반응 강도
    mouseStrength: 0.34,

    // 연결선 두께
    lineWidth: 0.75,

    // 위쪽 그래픽 색상
    topColor: "107, 162, 255",

    // 아래쪽 그래픽 색상
    bottomColor: "83, 225, 226",

    // 최대 프레임
    maxFPS: 30

};


/* ========================================
   03. MOUSE POSITION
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
   04. CANVAS RESIZE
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
    updateAnimation();

}


/* ========================================
   05. PARTICLE NETWORK
======================================== */

function drawNetwork() {

    ctx.clearRect(0, 0, width, height);

    const columns = Math.ceil(
        width / settings.particleSpacing
    );

    // 위쪽과 아래쪽 그래픽 생성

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
                    + 0.17 * Math.sin(time + seed)
                ) / columns;


                /* Wave Movement */

                const phase =
                    6 * u
                    + side * 0.52 * time
                    + v * 2.3;

                let x = width * u;

                let y = height * (

                    0.5 + side * (

                        0.35

                        + 0.26 * (v - 0.5)

                        + 0.105 * Math.sin(phase)

                        + 0.04 * Math.cos(
                            phase * 2 - v * 4 + time * 0.3
                        )

                    )

                ) + 7 * Math.cos(seed);


                /* Mouse Interaction */

                const dx = x - mouse.x;
                const dy = y - mouse.y;

                const distanceSquared = dx * dx + dy * dy;

                const influence = Math.exp(
                    -distanceSquared /
                    (settings.mouseRadius * settings.mouseRadius)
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
                    0.19 * alpha + 0.32 * influence;

                ctx.strokeStyle =
                    `rgba(${color}, ${lineOpacity})`;

                ctx.lineWidth = settings.lineWidth;

                ctx.stroke();


                /* Particle Size */

                const radius =
                    0.55

                    + 1.45 * Math.pow(
                        Math.cos(seed * 1.32),
                        12
                    )

                    + influence;


                /* Particle Drawing */

                const particleOpacity =
                    alpha * (
                        0.68
                        + 0.3 * Math.sin(time + seed)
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


                /* Save Current Position */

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
   06. ANIMATION LOOP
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
   07. SCROLL TRANSITION
======================================== */

function updateScroll() {

    const scrollPosition = window.scrollY;

    const introHeight = intro.offsetHeight;

    const progress = Math.min(
        scrollPosition / introHeight,
        1
    );

    const opacity = reducedMotion.matches
        ? 1
        : Math.max(0, 1 - progress * 1.45);

    intro.style.setProperty(
        "--intro-opacity",
        opacity
    );

}


/* ========================================
   08. PERFORMANCE MANAGEMENT
======================================== */

function updateAnimation() {

    cancelAnimationFrame(animationFrame);

    const introRect = intro.getBoundingClientRect();

    const isVisible =
        introRect.bottom > 0
        && introRect.top < window.innerHeight;

    if (
        isVisible
        && !document.hidden
        && !reducedMotion.matches
    ) {

        animationFrame = requestAnimationFrame(animate);

    }

}


/* ========================================
   09. EVENT LISTENERS
======================================== */

window.addEventListener("resize", resizeCanvas);

window.addEventListener("scroll", function () {

    updateScroll();
    updateAnimation();

}, { passive: true });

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

updateScroll();
