(() => {

    /* ========================================
       01. EMAIL COPY
    ======================================== */

    const email = document.getElementById("contact-email");
    const copy = document.getElementById("copy-email");
    const status = copy.querySelector("span");

    let timer;

    copy.onclick = async () => {

        clearTimeout(timer);

        try {

            await navigator.clipboard.writeText(
                email.textContent.trim()
            );

            status.textContent = "Copied!";

        } catch {

            const selection = window.getSelection();
            const range = document.createRange();

            range.selectNodeContents(email);

            selection.removeAllRanges();
            selection.addRange(range);

            status.textContent = "Email selected · Copy manually";

        }

        timer = setTimeout(() => {
            status.textContent = "Copy Email";
        }, 3500);

    };


    /* ========================================
       02. GOOGLE MAPS SETTINGS
    ======================================== */

        const mapData = {

        /* Office - 연구관 309호 */

        "숭실대학교 연구관": {

            embed: "https://www.google.com/maps?q=37.4964125,126.959203125&z=18&output=embed",

            link: "https://maps.app.goo.gl/xfwSMFSYz9Hm5SWy7"

        },


        /* Laboratory - 형남공학관 821호 */

        "숭실대학교 형남공학관": {

            embed: "https://www.google.com/maps?q=37.4957625,126.956421875&z=18&output=embed",

            link: "https://maps.app.goo.gl/L1hmmrH7nQS8Bfkb6"

        }

    };


    /* ========================================
       03. MAP SWITCHING
    ======================================== */

    const map = document.querySelector(".map-panel iframe");

    const link = document.getElementById("map-link");

    const locations = document.querySelectorAll(
        ".location [data-place]"
    );


    locations.forEach(button => {

        button.onclick = () => {

            if (button.getAttribute("aria-pressed") === "true") {
                return;
            }

            const place = button.dataset.place;

            const selectedMap = mapData[place];

            if (!selectedMap) return;


            /* 버튼 활성화 상태 변경 */

            locations.forEach(item => {

                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );

            });


            /* 지도 및 외부 링크 변경 */

            map.title = place + " 지도";

            map.src = selectedMap.embed;

            link.href = selectedMap.link;

        };

    });

})();
