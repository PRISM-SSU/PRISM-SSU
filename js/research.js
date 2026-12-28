(function () {

    /* ========================================
       01. RESEARCH IMAGE SETTINGS
    ======================================== */

    const researchImages = {

        // Separation Process Modeling and Evaluation
        separation: "images/research/Process_evaluation.webp",

        // Prior-informed Bayesian Optimization
        pibo: "images/research/PrBO.webp",

        // Machine Learning-based Operation
        operation: null,     // 사진 받으면 여기서 변경

        // Direct Air Capture
        dac: "images/research/DAC.webp",

        // Rotating Packed Bed
        rpb: "images/research/RPB_Research.webp"

    };


    /* ========================================
       02. BASIC SETTINGS
    ======================================== */

    const details =
        document.querySelector(".research-detail");

    if (!details) return;

    const closeButton =
        details.querySelector(".detail-close");

    let lastTopic = null;


    /* ========================================
       03. OPEN RESEARCH DETAIL
    ======================================== */

    document.querySelectorAll(".topic")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                lastTopic = button;

                const group =
                    button.closest(".topic-group");

                const colors =
                    getComputedStyle(group);

                const topic =
                    button.dataset.topic;


                /* Category Colors */

                details.style.setProperty(
                    "--ink",
                    colors.getPropertyValue("--ink")
                );

                details.style.setProperty(
                    "--wash",
                    colors.getPropertyValue("--wash")
                );


                /* Category */

                details.querySelector(
                    "#detail-group"
                ).textContent =
                    group.querySelector("h2").textContent;


                /* Research Title */

                const title =
                    button.querySelector(
                        ".topic-label"
                    ).textContent.trim();

                details.querySelector(
                    "#detail-title"
                ).textContent = title;


                /* ========================================
                   04. RESEARCH IMAGE
                ======================================== */

                const art =
                    details.querySelector(".detail-art");

                art.replaceChildren();

                const imagePath = researchImages[topic];


                // 기존 SVG 그래픽 표시

                function showDefaultGraphic() {

                    const svg =
                        button.querySelector("svg");

                    if (svg) {

                        art.replaceChildren(
                            svg.cloneNode(true)
                        );

                    }

                }


                // 실제 연구 이미지 표시

                if (imagePath) {

                    const image =
                        document.createElement("img");

                    const imageLink =
                        document.createElement("a");


                    image.alt = title;

                    image.decoding = "async";


                    // 사진 클릭 시 원본 확인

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


                    // 이미지 업로드 전 또는 경로 오류 시
                    // 기존 SVG 그래픽으로 대체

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
                   05. RESEARCH DESCRIPTION
                ======================================== */

                const copy =
                    document.getElementById(topic);

                const text =
                    details.querySelector(".detail-text");

                text.replaceChildren();

                if (copy) {

                    text.appendChild(
                        copy.content.cloneNode(true)
                    );

                }


                /* ========================================
                   06. SHOW MODAL
                ======================================== */

                details.showModal();

                details.scrollTop = 0;

            });

        });


    /* ========================================
       07. CLOSE BUTTON
    ======================================== */

    closeButton.addEventListener("click", function () {

        details.close();

    });


    /* ========================================
       08. CLOSE ON BACKDROP CLICK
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
       09. RESTORE FOCUS
    ======================================== */

    details.addEventListener("close", function () {

        if (lastTopic) {

            lastTopic.focus();

        }

    });

})();
