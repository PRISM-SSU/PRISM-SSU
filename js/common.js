// 공통 메뉴와 하단 연락처. 프로젝트 하위 경로와 로컬 파일 모두 지원.
const base = new URL("../", document.currentScript.src).href;
const page = document.body.dataset.page;
const researchURL = base + "research.html";
document.getElementById("shared-header").innerHTML = `
        <div class="nav-container">

            <!-- Logo -->
            <a href="${base}index.html" class="logo">
                <img src="${base}images/logo/Logo.webp"
                     alt="PRISM Lab">
            </a>

            <!-- Mobile Menu Button -->
            <button class="menu-toggle"
                    aria-label="Open navigation"
                    aria-controls="main-nav"
                    aria-expanded="false">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <!-- Navigation -->
            <nav class="navigation" id="main-nav">
                <a href="${base}index.html"
                   class="nav-link" data-nav="home">
                    Home
                </a>

                <!-- Members Dropdown -->
                <div class="dropdown">
                    <button class="nav-link dropdown-toggle" data-nav="members"
                            aria-expanded="false"
                            aria-controls="members-menu">
                        Members
                        <span class="dropdown-arrow"></span>
                    </button>
                    <div class="dropdown-menu" id="members-menu">
                        <a href="${base}members/professor.html">
                            Professor
                        </a>
                        <a href="${base}members/current.html">
                            Current Members
                        </a>
                        <a href="${base}members/alumni.html">
                            Alumni
                        </a>
                    </div>
                </div>
                <a data-nav="research" href="${researchURL}" class="nav-link">
                    Research
                </a>
                <a href="${base}projects.html" data-nav="projects" class="nav-link">Projects</a>
                <a href="${base}publications.html" data-nav="publications" class="nav-link">Publications</a>
                <a href="${base}news.html" data-nav="news" class="nav-link">
                    News
                </a>
                <a href="${base}gallery.html" data-nav="gallery" class="nav-link">Gallery</a>
                <a href="${base}contact.html" data-nav="contact" class="nav-link">
                    Contact
                </a>
            </nav>
        </div>
    `;
/* ========================================
   FOOTER
======================================== */

document.getElementById("contact").innerHTML = `

    <div class="footer-container">

        <!-- Footer Logos -->

        <div class="footer-logos">

            <a href="${base}index.html"
               class="footer-prism-logo">

                <img src="${base}images/logo/Prism_lab.webp"
                     alt="PRISM Lab">

            </a>

            <div class="footer-divider"></div>

            <a href="https://ssu.ac.kr/"
               class="footer-ssu-logo"
               target="_blank"
               rel="noopener noreferrer">

                <img src="${base}images/logo/Soongsil_university.webp"
                     alt="Soongsil University">

            </a>

        </div>


        <!-- University Information -->

        <div class="footer-info">

            <p class="footer-department">
                Department of Chemical Engineering,
                Soongsil University
            </p>

            <p class="footer-address">
                369 Sangdo-ro, Dongjak-gu,
                Seoul 06978, Republic of Korea
            </p>

        </div>

    </div>


    <!-- Copyright -->

    <div class="copyright">

        © ${new Date().getFullYear()} PRISM Lab.
        Soongsil University. All rights reserved.

    </div>

`;
document.querySelectorAll("[data-research-link]").forEach(link => {
    link.href = researchURL;
});
document.querySelectorAll("[data-nav]").forEach(item => {
    if (item.dataset.nav === page) {
        item.classList.add("active");
        if (item.matches("a")) item.setAttribute("aria-current", "page");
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
dropdownToggle.addEventListener("click", function (event) {
    const hovered = desktop.matches && event.pointerType === "mouse";
    setDropdown(hovered || !dropdown.classList.contains("open"));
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
   SUBPAGE GRAPHIC BAR
======================================== */

(() => {

    // Home 페이지 제외
    if (
        document.body.dataset.page === "home" ||
        document.getElementById("intro")
    ) return;

    const header = document.getElementById("shared-header");

    if (!header) return;

    const desktop = window.matchMedia("(min-width: 1101px)");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* Graphic Settings */

    const settings = {
        particleSpacing: 38,
        rows: 4,
        speed: 0.45,
        lineWidth: 0.7,
        lineOpacity: 0.25,
        pointSize: 1.2,
        maxFPS: 30
    };

    /* Create Graphic Bar */

    const bar = document.createElement("div");

    bar.className = "subpage-graphic";
    bar.setAttribute("aria-hidden", "true");

    const canvas = document.createElement("canvas");

    bar.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width;
    let height;
    let time = 0;
    let lastTime = 0;
    let animationFrame;
    let isVisible = false;

    /* Canvas Resize */

    function resizeCanvas() {

        if (!bar.isConnected) return;

        width = bar.clientWidth;
        height = bar.clientHeight;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        drawNetwork();
    }

    /* Draw Network */

    function drawNetwork() {

        ctx.clearRect(0, 0, width, height);

        const columns = Math.ceil(
            width / settings.particleSpacing
        );

        let previousRow = [];

        for (let j = 0; j < settings.rows; j++) {

            const row = [];

            const v = j / (settings.rows - 1);

            const color = j < 2
                ? "130, 185, 255"
                : "95, 225, 220";

            for (let k = -1; k <= columns + 1; k++) {

                const seed = k * 73 + j * 57;

                const x =
                    k * settings.particleSpacing
                    + 12 * Math.sin(seed)
                    + 4 * Math.sin(time + seed);

                const y =
                    height * v
                    + 5 * Math.sin(k * 0.35 + time + j)
                    + 3 * Math.sin(seed + time);

                const point = { x, y };

                const index = row.length;

                ctx.strokeStyle =
                    `rgba(${color}, ${settings.lineOpacity})`;

                ctx.lineWidth = settings.lineWidth;

                /* Connecting Lines */

                function connect(target) {

                    if (!target) return;

                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                }

                connect(row[index - 1]);
                connect(previousRow[index]);
                connect(previousRow[index - 1]);

                /* Particle */

                ctx.beginPath();

                ctx.arc(
                    x,
                    y,
                    settings.pointSize,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = `rgba(${color}, 0.75)`;

                ctx.fill();

                row.push(point);
            }

            previousRow = row;
        }
    }

    /* Animation */

    function animate(timestamp) {

        const elapsed = timestamp - lastTime;

        if (elapsed >= 1000 / settings.maxFPS) {

            time +=
                Math.min(elapsed, 100) / 1000
                * settings.speed;

            drawNetwork();

            lastTime = timestamp;
        }

        animationFrame = requestAnimationFrame(animate);
    }

    function updateAnimation() {

        cancelAnimationFrame(animationFrame);

        if (
            isVisible &&
            bar.isConnected &&
            !reducedMotion.matches &&
            !document.hidden
        ) {
            lastTime = performance.now();

            animationFrame =
                requestAnimationFrame(animate);
        }
    }

    /* Visibility */

    const observer = new IntersectionObserver(entries => {

        isVisible = entries[0].isIntersecting;

        updateAnimation();
    });

    function updateBar() {

        if (desktop.matches) {

            header.insertAdjacentElement("afterend", bar);

            resizeCanvas();

            observer.observe(bar);

        } else {

            observer.disconnect();

            isVisible = false;

            bar.remove();

            updateAnimation();
        }
    }

    window.addEventListener("resize", resizeCanvas);

    desktop.addEventListener("change", updateBar);

    reducedMotion.addEventListener("change", updateAnimation);

    document.addEventListener(
        "visibilitychange",
        updateAnimation
    );

    updateBar();

})();
