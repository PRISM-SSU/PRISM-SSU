(function () {

    /* ========================================
       01. RESEARCH IMAGE SETTINGS
    ======================================== */

    const researchImages = {

        // Separation Process Modeling
        separation: "images/research/Process_evaluation.webp",

        // Prior-informed Bayesian Optimization
        pibo: "images/research/PrBO.webp",

        // Machine Learning
        operation: null, // 사진 받으면 여기서 변경

        // Direct Air Capture
        dac: "images/research/DAC.webp",

        // Rotating Packed Bed
        rpb: "images/research/RPB_Research.webp"

    };


    /* ========================================
       02. HOME SLIDESHOW SETTINGS
    ======================================== */

    const slideInterval = 3500;

    const homeGroups = [

        // Process Modeling
        ["separation"],

        // Optimization & ML
        ["pibo", "operation"],

        // CCUS
        ["dac", "rpb"]

    ];


    /* ========================================
       03. HOME RESEARCH IMAGES
    ======================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    document.querySelectorAll(
        ".research-grid .research-graphic"
    ).forEach(function (frame, index) {

        const topics = homeGroups[index];

        if (!topics) return;

        const paths = topics
            .map(topic => researchImages[topic])
            .filter(Boolean);

        if (!paths.length) return;


        // 이미지 미리 불러오기

        const loading = paths.map(function (path) {

            return new Promise(function (resolve) {

                const image = new Image();

                image.alt = "";

                image.className = "research-slide";

                image.onload = () => resolve(image);

                image.onerror = () => resolve(null);

                image.src = path;

            });

        });


        Promise.all(loading).then(function (results) {

            const images = results.filter(Boolean);

            if (!images.length) return;

            frame.replaceChildren();

            images.forEach(function (image, i) {

                if (i === 0) {
                    image.classList.add("active");
                }

                frame.appendChild(image);

            });


            // 이미지가 한 장이면 고정

            if (images.length === 1) return;


            // 슬라이드 위치 표시

            const dots = document.createElement("div");

            dots.className = "research-dots";

            dots.setAttribute("aria-hidden", "true");

            images.forEach(function (_, i) {

                const dot = document.createElement("span");

                if (i === 0) {
                    dot.classList.add("active");
                }

                dots.appendChild(dot);

            });

            frame.appendChild(dots);


            /* Fade Slideshow */

            let current = 0;

            let timer = null;

            let paused = false;


            function nextSlide() {

                images[current].classList.remove("active");

                dots.children[current]
                    .classList.remove("active");

                current = (current + 1) % images.length;

                images[current].classList.add("active");

                dots.children[current]
                    .classList.add("active");

            }


            function updateSlideshow() {

                clearInterval(timer);

                if (
                    paused ||
                    document.hidden ||
                    reducedMotion.matches
                ) return;

                timer = setInterval(
                    nextSlide,
                    slideInterval
                );

            }


            // 마우스를 올리면 일시정지

            frame.addEventListener("mouseenter", () => {

                paused = true;

                updateSlideshow();

            });


            frame.addEventListener("mouseleave", () => {

                paused = false;

                updateSlideshow();

            });


            document.addEventListener(
                "visibilitychange",
                updateSlideshow
            );

            reducedMotion.addEventListener(
                "change",
                updateSlideshow
            );

            updateSlideshow();

        });

    });


    /* ========================================
       04. RESEARCH PAGE SETTINGS
    ======================================== */

    const details =
        document.querySelector(".research-detail");

    if (!details) return;

    const closeButton =
        details.querySelector(".detail-close");

    let lastTopic = null;


    /* ========================================
       05. RESEARCH CARD IMAGES
    ======================================== */

    document.querySelectorAll(".topic")
        .forEach(function (button) {

            const topic = button.dataset.topic;

            const imagePath = researchImages[topic];

            const svg = button.querySelector("svg");


            // 카드 이미지 프레임

            const frame = document.createElement("span");

            frame.className = "topic-image";

            button.appendChild(frame);


            // 기존 SVG를 대체 이미지로 보관

            if (svg) {

                frame.appendChild(svg);

            }


            // 실제 이미지 불러오기

            if (imagePath) {

                const image = new Image();

                image.alt = "";

                image.onload = function () {

                    if (svg) {
                        svg.style.display = "none";
                    }

                    frame.appendChild(image);

                };

                image.src = imagePath;

            }


            /* ========================================
               06. OPEN RESEARCH DETAIL
            ======================================== */

            button.addEventListener("click", function () {

                lastTopic = button;

                const group =
                    button.closest(".topic-group");

                const colors =
                    getComputedStyle(group);


                details.style.setProperty(
                    "--ink",
                    colors.getPropertyValue("--ink")
                );

                details.style.setProperty(
                    "--wash",
                    colors.getPropertyValue("--wash")
                );


                // Category

                details.querySelector(
                    "#detail-group"
                ).textContent =
                    group.querySelector("h2").textContent;


                // Title

                const title =
                    button.querySelector(
                        ".topic-label"
                    ).textContent.trim();

                details.querySelector(
                    "#detail-title"
                ).textContent = title;


                /* ========================================
                   07. DETAIL IMAGE
                ======================================== */

                const art =
                    details.querySelector(".detail-art");

                art.replaceChildren();


                function showDefaultGraphic() {

                    if (!svg) return;

                    const copySVG = svg.cloneNode(true);

                    copySVG.style.display = "block";

                    art.replaceChildren(copySVG);

                }


                if (imagePath) {

                    const image =
                        document.createElement("img");

                    const imageLink =
                        document.createElement("a");

                    image.alt = title;

                    image.decoding = "async";


                    // 클릭 시 원본 이미지 열기

                    imageLink.href = imagePath;

                    imageLink.target = "_blank";

                    imageLink.rel = "noopener noreferrer";

                    imageLink.className =
                        "research-image-link";

                    imageLink.title =
                        "Click to view full-size image";

                    imageLink.setAttribute(
                        "aria-label",
                        title + " — Open full-size image in a new tab"
                    );


                    image.addEventListener(
                        "error",
                        function () {

                            if (art.contains(image)) {

                                showDefaultGraphic();

                            }

                        }
                    );


                    imageLink.appendChild(image);

                    art.appendChild(imageLink);

                    image.src = imagePath;

                } else {

                    showDefaultGraphic();

                }


                /* ========================================
                   08. RESEARCH DESCRIPTION
                ======================================== */

                const copy =
                    document.getElementById(topic);

                const text =
                    details.querySelector(".detail-text");

                text.replaceChildren();


                if (copy && copy.content) {

                    text.appendChild(
                        copy.content.cloneNode(true)
                    );

                }


                /* Show Modal */

                details.showModal();

                details.scrollTop = 0;

            });

        });


    /* ========================================
       09. CLOSE BUTTON
    ======================================== */

    closeButton.addEventListener("click", function () {

        details.close();

    });


    /* ========================================
       10. BACKDROP CLICK
    ======================================== */

    details.addEventListener("click", function (event) {

        if (event.target !== details) return;

        const box = details.getBoundingClientRect();

        if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
        ) {

            details.close();

        }

    });


    /* ========================================
       11. RESTORE FOCUS
    ======================================== */

    details.addEventListener("close", function () {

        if (lastTopic) {

            lastTopic.focus();

        }

    });

})();
