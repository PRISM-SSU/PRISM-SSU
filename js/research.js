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
       04-1. RESEARCH CATEGORY FILTER
    ======================================== */

    const topicGrid =
        document.querySelector(".topic-grid");

    const topicGroups =
        document.querySelectorAll(".topic-group");

    const filterContainer =
        document.createElement("div");

    filterContainer.className =
        "research-filters";

    filterContainer.setAttribute(
        "role",
        "group"
    );

    filterContainer.setAttribute(
        "aria-label",
        "Research categories"
    );


    // 현재 선택된 연구 분야
    // null이면 전체 연구 분야 표시

    let selectedCategory = 0;


    // 카테고리 버튼 목록

    const filterButtons = [];


    /* ========================================
       Create Category Buttons
    ======================================== */

    topicGroups.forEach(function (group, index) {

        const heading =
            group.querySelector("h2");

        if (!heading) return;


        // 연구 분야 이름

        const categoryName =
            heading.textContent.trim();


        // 연구 분야별 고유 색상

        const colors =
            getComputedStyle(group);

        const categoryColor =
            colors.getPropertyValue("--ink").trim();


        // 버튼 생성

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "research-filter";

        button.style.setProperty(
            "--ink",
            categoryColor
        );

        button.setAttribute(
            "aria-pressed",
            "false"
        );


        // 연구 분야 번호 생성

        const number =
            document.createElement("span");

        number.className =
            "research-filter-number";

        number.textContent =
            String(index + 1).padStart(2, "0");

        number.setAttribute(
            "aria-hidden",
            "true"
        );


        // 연구 분야 제목 생성

        const label =
            document.createElement("span");

        label.className =
            "research-filter-label";

        label.textContent =
            categoryName;


        // 버튼 내부 구성

        button.append(number, label);


        // 버튼 클릭 이벤트

        button.addEventListener("click", function () {

            if (selectedCategory === index) {

                selectedCategory = null;

            } else {

                selectedCategory = index;

            }

            updateResearchFilter();

        });


        // 버튼 등록

        filterButtons.push(button);

        filterContainer.appendChild(button);

    });


    /* ========================================
       Insert Category Buttons
    ======================================== */

    if (topicGrid) {

    topicGrid.before(filterContainer);

    updateResearchFilter();

}


    /* ========================================
       Update Research Filter
    ======================================== */

    function updateResearchFilter() {

        // 상단 연구 분야 버튼 상태 변경

        filterButtons.forEach(function (button, index) {

            const isActive =
                selectedCategory === index;

            const isInactive =
                selectedCategory !== null &&
                selectedCategory !== index;


            button.classList.toggle(
                "is-active",
                isActive
            );

            button.classList.toggle(
                "is-inactive",
                isInactive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        // 연구 카드 색상 변경

        topicGroups.forEach(function (group, index) {

            const cards =
                group.querySelectorAll(".topic");

            const isDimmed =
                selectedCategory !== null &&
                selectedCategory !== index;


            cards.forEach(function (card) {

                card.classList.toggle(
                    "is-dimmed",
                    isDimmed
                );

            });

        });

    }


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
