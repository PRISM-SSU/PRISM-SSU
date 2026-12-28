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
   09. SUBPAGE BANNER
======================================== */

(() => {

    // Home 제외

    if (
        page === "home" ||
        document.getElementById("intro")
    ) return;


    const header =
        document.getElementById("shared-header");

    const heading =
        document.querySelector(".page-heading");

    const original =
        heading?.querySelector("h1");


    if (!header || !original) return;


    // 배너 생성

    const banner = document.createElement("div");

    banner.className = "subpage-graphic";


    // 제목 설정

    const title = document.createElement("h1");

    const isMembers =
        page === "members" ||
        document.querySelector(".members-tabs");


    title.textContent = isMembers
        ? "Members"
        : original.textContent.trim();


    if (!title.textContent) return;


    banner.appendChild(title);


    // 배너 표시

    function updateBanner() {

        heading.hidden = desktop.matches;

        if (desktop.matches) {

            header.insertAdjacentElement(
                "afterend",
                banner
            );

        } else {

            banner.remove();

        }

    }


    desktop.addEventListener(
        "change",
        updateBanner
    );

    updateBanner();

})();
