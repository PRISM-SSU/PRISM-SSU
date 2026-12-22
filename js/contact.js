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

            embed: "https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357ca2012d5c39cf%3A0xd6fbaeb0dbbca931!2z7ISc7Jq47Yq567OE7IucIEZYVzUrSE04!5e0!3m2!1sko!2skr!4v1797937500651!5m2!1sko!2skr",

            link: "https://maps.app.goo.gl/xfwSMFSYz9Hm5SWy7"

        },


        /* Laboratory - 형남공학관 821호 */

        "숭실대학교 형남공학관": {

            embed: "https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357ca2012d5c39cf%3A0xd0af6b9bad388be4!2z7ISc7Jq47Yq567OE7IucIEZYVzQrOEgz!5e0!3m2!1sko!2skr!4v1797937548429!5m2!1sko!2skr",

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
