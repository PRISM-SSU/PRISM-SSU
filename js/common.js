/* ========================================
   01. BASIC SETTINGS
======================================== */

const base = new URL("../", document.currentScript.src).href;

const page = document.body.dataset.page;

const researchURL = base + "research.html";


/* ========================================
   02. HEADER
======================================== */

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
               class="nav-link"
               data-nav="home">

                Home

            </a>


            <!-- Members Dropdown -->

            <div class="dropdown">

                <button class="nav-link dropdown-toggle"
                        data-nav="members"
                        aria-expanded="false"
                        aria-controls="members-menu">

                    Members

                    <span class="dropdown-arrow"></span>

                </button>

                <div class="dropdown-menu"
                     id="members-menu">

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


            <!-- Research -->

            <a href="${researchURL}"
               data-nav="research"
               class="nav-link">

                Research

            </a>


            <!-- Projects -->

            <a href="${base}projects.html"
               data-nav="projects"
               class="nav-link">

                Projects

            </a>


            <!-- Publications -->

            <a href="${base}publications.html"
               data-nav="publications"
               class="nav-link">

                Publications

            </a>


            <!-- News -->

            <a href="${base}news.html"
               data-nav="news"
               class="nav-link">

                News

            </a>


            <!-- Gallery -->

            <a href="${base}gallery.html"
               data-nav="gallery"
               class="nav-link">

                Gallery

            </a>


            <!-- Contact -->

            <a href="${base}contact.html"
               data-nav="contact"
               class="nav-link">

                Contact

            </a>

        </nav>

    </div>

`;


/* ========================================
   03. FOOTER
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


/* ========================================
   04. ACTIVE PAGE & LINKS
======================================== */

document.querySelectorAll("[data-research-link]")
    .forEach(link => {

        link.href = researchURL;

    });


document.querySelectorAll("[data-nav]")
    .forEach(item => {

        if (item.dataset.nav === page) {

            item.classList.add("active");

            if (item.matches("a")) {

                item.setAttribute(
                    "aria-current",
                    "page"
                );

            }

        }

    });


/* ========================================
   05. NAVIGATION SETTINGS
======================================== */

const menuToggle =
    document.querySelector(".menu-toggle");

const navigation =
    document.querySelector(".navigation");

const dropdown =
    document.querySelector(".dropdown");

const dropdownToggle =
    document.querySelector(".dropdown-toggle");

const desktop =
    window.matchMedia("(min-width: 1101px)");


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


/* ========================================
   06. MOBILE MENU
======================================== */

menuToggle.addEventListener("click", function () {

    const open =
        navigation.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    if (!open) {

        setDropdown(false);

    }

});


/* ========================================
   07. MEMBERS DROPDOWN
======================================== */

dropdownToggle.addEventListener("click", function (event) {

    const hovered =
        desktop.matches &&
        event.pointerType === "mouse";

    setDropdown(
        hovered ||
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


/* ========================================
   08. CLOSE NAVIGATION
======================================== */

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

        } else if (
            navigation.classList.contains("open")
        ) {

            closeNavigation();

            menuToggle.focus();

        }

    }

});


navigation.querySelectorAll("a")
    .forEach(function (link) {

        link.addEventListener(
            "click",
            closeNavigation
        );

    });


desktop.addEventListener(
    "change",
    closeNavigation
);


/* ========================================
   09. SUBPAGE GRAPHIC BANNER
======================================== */

(() => {

    // Home 페이지 제외

    if (
        page === "home" ||
        document.getElementById("intro")
    ) return;


    const header =
        document.getElementById("shared-header");

    const originalHeading =
        document.querySelector(".page-heading");

    const originalTitle =
        originalHeading?.querySelector("h1");

    if (!header || !originalTitle) return;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ========================================
       10. BANNER TITLE
    ======================================== */

    const isMembers =
        page === "members" ||
        document.querySelector(".members-tabs");


    const title = document.createElement("h1");


    // Members 세 페이지 제목 통일

    title.textContent = isMembers
        ? "Members"
        : originalTitle.textContent.trim();


    if (!title.textContent) return;


    /* ========================================
       11. GRAPHIC SETTINGS
    ======================================== */

    const settings = {

        // 점 사이 간격
        particleSpacing: 40,

        // 그래픽 세로 밀도
        rows: 8,

        // 애니메이션 속도
        speed: 0.45,

        // 연결선 두께
        lineWidth: 0.7,

        // 연결선 투명도
        lineOpacity: 0.22,

        // 점 크기
        pointSize: 1.3,

        // 위쪽 그래픽 색상
        topColor: "130, 185, 255",

        // 아래쪽 그래픽 색상
        bottomColor: "95, 225, 220",

        // 최대 프레임
        maxFPS: 30

    };


    /* ========================================
       12. CREATE BANNER
    ======================================== */

    const banner = document.createElement("div");

    banner.className = "subpage-graphic";


    const canvas = document.createElement("canvas");

    canvas.setAttribute("aria-hidden", "true");


    banner.appendChild(canvas);

    banner.appendChild(title);


    const ctx = canvas.getContext("2d");

    if (!ctx) return;


    let width;
    let height;
    let time = 0;
    let lastTime = 0;
    let animationFrame;
    let isVisible = false;


    /* ========================================
       13. CANVAS RESIZE
    ======================================== */

    function resizeCanvas() {

        if (!banner.isConnected) return;

        width = banner.clientWidth;

        height = banner.clientHeight;


        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );


        canvas.width = width * ratio;

        canvas.height = height * ratio;


        ctx.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );


        drawNetwork();

    }


    /* ========================================
       14. NETWORK GRAPHIC
    ======================================== */

    function drawNetwork() {

        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        const columns = Math.ceil(
            width / settings.particleSpacing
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


                    const x =
                        k * settings.particleSpacing
                        + 12 * Math.sin(seed)
                        + 5 * Math.sin(time + seed);


                    /* Wave Movement */

                    const wave =
                        10 * Math.sin(k * 0.25 + time)
                        + 5 * Math.sin(k * 0.5 - time + j)
                        + 4 * Math.sin(seed + time);


                    const y =
                        side === -1
                        ? height * 0.42 * v + wave
                        : height - height * 0.42 * v + wave;


                    const point = { x, y };

                    const index = row.length;


                    // 중앙으로 갈수록 그래픽이 연해짐

                    const opacity =
                        settings.lineOpacity *
                        (1 - v * 0.75);


                    ctx.strokeStyle =
                        `rgba(${color}, ${opacity})`;


                    ctx.lineWidth =
                        settings.lineWidth;


                    /* Connecting Lines */

                    function connect(target) {

                        if (!target) return;

                        ctx.beginPath();

                        ctx.moveTo(x, y);

                        ctx.lineTo(
                            target.x,
                            target.y
                        );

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


                    ctx.fillStyle =
                        `rgba(${color}, ${0.7 - v * 0.45})`;


                    ctx.fill();


                    row.push(point);

                }


                previousRow = row;

            }

        }

    }


    /* ========================================
       15. ANIMATION
    ======================================== */

    function animate(timestamp) {

        const elapsed = timestamp - lastTime;


        if (elapsed >= 1000 / settings.maxFPS) {

            time +=
                Math.min(elapsed, 100)
                / 1000
                * settings.speed;


            drawNetwork();


            lastTime = timestamp;

        }


        animationFrame =
            requestAnimationFrame(animate);

    }


    function updateAnimation() {

        cancelAnimationFrame(animationFrame);


        if (
            isVisible &&
            banner.isConnected &&
            !reducedMotion.matches &&
            !document.hidden
        ) {

            lastTime = performance.now();

            animationFrame =
                requestAnimationFrame(animate);

        }

    }


    /* ========================================
       16. VISIBILITY
    ======================================== */

    const observer = new IntersectionObserver(entries => {

        isVisible = entries[0].isIntersecting;

        updateAnimation();

    });


    /* ========================================
       17. DISPLAY BANNER
    ======================================== */

    function updateBanner() {

        if (desktop.matches) {

            // 기존 페이지 제목 숨기기

            originalHeading.hidden = true;


            // 상단바 바로 아래 배너 삽입

            header.insertAdjacentElement(
                "afterend",
                banner
            );


            resizeCanvas();

            observer.observe(banner);


        } else {

            // 모바일 기존 디자인 유지

            originalHeading.hidden = false;

            observer.disconnect();

            isVisible = false;

            banner.remove();

            updateAnimation();

        }

    }


    /* ========================================
       18. EVENT LISTENERS
    ======================================== */

    window.addEventListener(
        "resize",
        resizeCanvas
    );


    desktop.addEventListener(
        "change",
        updateBanner
    );


    reducedMotion.addEventListener(
        "change",
        updateAnimation
    );


    document.addEventListener(
        "visibilitychange",
        updateAnimation
    );


    updateBanner();

})();
