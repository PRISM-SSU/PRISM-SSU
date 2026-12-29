(() => {

    /* ========================================
       01. BASIC SETTINGS
    ======================================== */

    const base = new URL(
        "../",
        document.currentScript.src
    ).href;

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
                   class="nav-link"
                   data-nav="research">

                    Research

                </a>


                <!-- Projects -->

                <a href="${base}projects.html"
                   class="nav-link"
                   data-nav="projects">

                    Projects

                </a>


                <!-- Publications -->

                <a href="${base}publications.html"
                   class="nav-link"
                   data-nav="publications">

                    Publications

                </a>


                <!-- News -->

                <a href="${base}news.html"
                   class="nav-link"
                   data-nav="news">

                    News

                </a>


                <!-- Gallery -->

                <a href="${base}gallery.html"
                   class="nav-link"
                   data-nav="gallery">

                    Gallery

                </a>


                <!-- Contact -->

                <a href="${base}contact.html"
                   class="nav-link"
                   data-nav="contact">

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

            <!-- Soongsil University Logo -->

            <div class="footer-logos">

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
       04. IMAGE FALLBACK
    ======================================== */

    document.querySelectorAll(
        ".logo img, " +
        ".footer-ssu-logo img, " +
        ".project-sponsor img, " +
        ".about-logo img"
    ).forEach((image) => {

        function fallback() {

            if (image.closest(".about-logo")) {
                image.closest(".about-logo").remove();
                return;
            }

            image.replaceWith(
                document.createTextNode(image.alt)
            );

        }

        image.addEventListener(
            "error",
            fallback,
            { once: true }
        );

        if (image.complete && !image.naturalWidth) {
            fallback();
        }

    });


    /* ========================================
       05. ACTIVE PAGE
    ======================================== */

    document.querySelectorAll("[data-nav]")
        .forEach((item) => {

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
       06. NAVIGATION SETTINGS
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
        window.matchMedia("(width > 1100px)");


    /* Members Dropdown */

    function setDropdown(open) {

        dropdown.classList.toggle("open", open);

        dropdownToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

    }


    /* Mobile Navigation */

    function setNavigation(open) {

        navigation.classList.toggle("open", open);

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuToggle.setAttribute(
            "aria-label",
            open
                ? "Close navigation"
                : "Open navigation"
        );

        if (!open) {
            setDropdown(false);
        }

    }


    /* Close Navigation */

    function closeNavigation() {
        setNavigation(false);
    }


    /* ========================================
       07. MOBILE MENU
    ======================================== */

    menuToggle.addEventListener("click", () => {

        setNavigation(
            !navigation.classList.contains("open")
        );

    });

    window.addEventListener(
        "pageshow",
        closeNavigation
    );


    /* ========================================
       08. MEMBERS DROPDOWN
    ======================================== */

    dropdownToggle.addEventListener(
        "click",
        function (event) {

            const hovered =
                desktop.matches &&
                event.pointerType === "mouse";

            setDropdown(
                hovered ||
                !dropdown.classList.contains("open")
            );

        }
    );


    dropdown.addEventListener(
        "pointerenter",
        function (event) {

            if (
                desktop.matches &&
                event.pointerType === "mouse"
            ) {
                setDropdown(true);
            }

        }
    );


    dropdown.addEventListener(
        "pointerleave",
        function (event) {

            if (
                desktop.matches &&
                event.pointerType === "mouse" &&
                !dropdown.contains(document.activeElement)
            ) {
                setDropdown(false);
            }

        }
    );


    dropdown.addEventListener(
        "focusout",
        function (event) {

            if (!dropdown.contains(event.relatedTarget)) {
                setDropdown(false);
            }

        }
    );


    /* ========================================
       09. CLOSE NAVIGATION
    ======================================== */

    document.addEventListener(
        "click",
        function (event) {

            if (!dropdown.contains(event.target)) {
                setDropdown(false);
            }

            if (!event.target.closest(".header")) {
                closeNavigation();
            }

        }
    );


    /* Escape Key */

    document.addEventListener(
        "keydown",
        function (event) {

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

        }
    );


    /* Close After Link Click */

    navigation.querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                closeNavigation
            );

        });


    /* Screen Resize */

    desktop.addEventListener(
        "change",
        closeNavigation
    );


    /* ========================================
       10. SUBPAGE BANNER
       PC / TABLET / MOBILE
    ======================================== */

    (() => {

        // Home 페이지 제외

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


        /* Banner */

        const banner =
            document.createElement("div");

        banner.className = "subpage-graphic";


        /* Banner Title */

        const title =
            document.createElement("h1");

        const isMembers =
            page === "members" ||
            document.querySelector(".members-tabs");


        title.textContent = isMembers
            ? "Members"
            : original.textContent.trim();


        if (!title.textContent) return;


        banner.appendChild(title);


        /* 모든 기기에 동일한 배너 표시 */

        heading.hidden = true;

        header.insertAdjacentElement(
            "afterend",
            banner
        );

    })();


    /* ========================================
       11. YEAR ACCORDION
       Publications / News / Gallery
    ======================================== */

    (() => {

        function initializeYearAccordion() {

            const sections = document.querySelectorAll(
                ".publication-group, " +
                ".news-year, " +
                ".gallery-year"
            );

            if (!sections.length) return;


            /* Find Latest Year */

            const years = Array.from(
                sections,
                (section) => {

                    const heading =
                        section.querySelector("h2");

                    const match =
                        heading?.textContent.match(/\d{4}/);

                    return match
                        ? Number(match[0])
                        : 0;

                }
            );


            /*
             * Publications 최근 3개 연도
             * News / Gallery 최근 2개 연도
             */

            const latestYears =
                [...new Set(years)]
                    .sort((a, b) => b - a)
                    .slice(
                        0,
                        page === "publications" ? 3 : 2
                    );


            /* Create Accordion */

            sections.forEach((section, index) => {

                const heading =
                    section.querySelector("h2");

                if (!heading) return;

                if (
                    heading.querySelector(".year-toggle")
                ) return;


                const yearText =
                    heading.textContent.trim();

                const isOpen =
                    latestYears.includes(years[index]);


                /* Section */

                section.classList.add("year-section");


                /* Year Button */

                const button =
                    document.createElement("button");

                button.type = "button";
                button.className = "year-toggle";


                /* Year Text */

                const label =
                    document.createElement("span");

                label.textContent = yearText;


                /* Arrow */

                const arrow =
                    document.createElement("span");

                arrow.className = "year-arrow";

                arrow.setAttribute(
                    "aria-hidden",
                    "true"
                );


                button.append(label, arrow);
                heading.replaceChildren(button);


                /* Content Panel */

                const panel =
                    document.createElement("div");

                panel.className = "year-panel";
                panel.id = "year-panel-" + index;

                button.setAttribute(
                    "aria-controls",
                    panel.id
                );


                /* Inner Content */

                const inner =
                    document.createElement("div");

                inner.className = "year-panel-inner";


                while (heading.nextSibling) {

                    inner.appendChild(
                        heading.nextSibling
                    );

                }


                panel.appendChild(inner);
                section.appendChild(panel);


                /* Open / Close State */

                function setExpanded(open) {

                    button.setAttribute(
                        "aria-expanded",
                        String(open)
                    );

                    section.classList.toggle(
                        "is-open",
                        open
                    );

                    panel.classList.toggle(
                        "is-open",
                        open
                    );

                    panel.inert = !open;

                }


                /* Initial State */

                setExpanded(isOpen);


                /* Click Event */

                button.addEventListener(
                    "click",
                    () => setExpanded(panel.inert)
                );

            });

        }


        /* Wait until News and Gallery are created */

        if (
            document.readyState === "loading" ||
            document.readyState === "interactive"
        ) {

            document.addEventListener(
                "DOMContentLoaded",
                initializeYearAccordion,
                { once: true }
            );

        } else {

            initializeYearAccordion();

        }

    })();

})();
