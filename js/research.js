(function () {

    const details = document.querySelector(".research-detail");

    if (!details) return;

    const closeButton = details.querySelector(".detail-close");

    let lastTopic = null;


    // Open Research Detail

    document.querySelectorAll(".topic").forEach(function (button) {

        button.addEventListener("click", function () {

            lastTopic = button;

            const group = button.closest(".topic-group");
            const colors = getComputedStyle(group);

            details.style.setProperty(
                "--ink",
                colors.getPropertyValue("--ink")
            );

            details.style.setProperty(
                "--wash",
                colors.getPropertyValue("--wash")
            );


            // Category

            details.querySelector("#detail-group").textContent =
                group.querySelector("h2").textContent;


            // Title

            details.querySelector("#detail-title").textContent =
                button.querySelector(".topic-label").textContent;


            // Figure

            const art = details.querySelector(".detail-art");

            art.innerHTML = "";

            art.appendChild(
                button.querySelector("svg").cloneNode(true)
            );


            // Description

            const copy = document.getElementById(button.dataset.topic);

            const text = details.querySelector(".detail-text");

            text.innerHTML = "";

            text.appendChild(copy.content.cloneNode(true));


            // Show Modal

            details.showModal();

            details.scrollTop = 0;

        });

    });


    // Close Button

    closeButton.addEventListener("click", function () {

        details.close();

    });


    // Close on Backdrop Click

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


    // Restore Focus

    details.addEventListener("close", function () {

        if (lastTopic) {

            lastTopic.focus();

        }

    });

})();
