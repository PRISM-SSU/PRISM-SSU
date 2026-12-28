(() => {

    /* ========================================
       01. GALLERY DATA
       새로운 행사는 아래 목록에 추가
    ======================================== */

    const events = [

        {
            date: "2026.10",
            title: "2026 KIChE Fall Meeting",
            description: "2026 한국화학공학회 추계 학술대회",
            folder: "KICHE_Fall",
            count: 3
        },

        {
            date: "2026.08",
            title: "2026 PSE Workshop",
            description: "2026 공정한 만남 워크샵",
            folder: "PSE",
            count: 1
        },

        {
            date: "2026.08",
            title: "2026 PRISM Summer Workshop",
            description: "2026 PRISM 하계 워크샵",
            folder: "PRISM_Summer",
            count: 3
        },

        {
            date: "2026.07–08",
            title: "2026 Summer Co-curricular Program",
            description: "2026 하계 비교과 프로그램 (AI기반 화학공정 데이터 분석 및 최적화)",
            folder: "Summer_Program",
            count: 4
        },

        {
            date: "2026.03",
            description: "PRISM 연구실 개설",
            folder: "Lab_Opening",
            count: 1,
            logo: true
        }

    ];


    /* ========================================
       02. BASIC SETTINGS
    ======================================== */

    const root = document.getElementById("gallery-archive");
    const viewer = document.getElementById("gallery-viewer");

    if (!root || !viewer) return;

    const full = viewer.querySelector("img");
    const caption = viewer.querySelector("p");

    let active = null;


    /* ========================================
       03. CREATE ELEMENTS
    ======================================== */

    function make(tag, cls, text) {
        const element = document.createElement(tag);

        element.className = cls;

        if (text) {
            element.textContent = text;
        }

        return element;
    }

    function button(cls, label, action) {
        const element = make("button", cls);

        element.type = "button";
        element.setAttribute("aria-label", label);
        element.onclick = action;

        return element;
    }


    /* ========================================
       04. POPUP CONTROLS
    ======================================== */

    const left = button(
        "gallery-prev",
        "이전 사진",
        () => active?.move(-1)
    );

    const right = button(
        "gallery-next",
        "다음 사진",
        () => active?.move(1)
    );

    viewer.append(left, right);

    viewer.querySelector(".gallery-close").onclick = () => {
        viewer.close();
    };

    viewer.onclick = event => {
        if (
            event.target === viewer ||
            event.target === full
        ) {
            viewer.close();
        }
    };

    viewer.onclose = () => {
        active = null;
    };

    viewer.onkeydown = event => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            active?.move(-1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            active?.move(1);
        }
    };


    /* ========================================
       05. LOAD PHOTO FILES
    ======================================== */

    async function loadPhotos(event, frame) {

        const year = event.date.slice(0, 4);

        const paths = Array.from(
            { length: event.count },
            (_, index) => {

                const number = String(index + 1)
                    .padStart(2, "0");

                return `images/gallery/${year}/${event.folder}/${number}.webp`;

            }
        );

        const results = await Promise.all(
            paths.map(src => new Promise(resolve => {

                const photo = new Image();

                photo.onload = () => resolve(photo);
                photo.onerror = () => resolve(null);

                photo.src = src;

            }))
        );

        const photos = results.filter(Boolean);

        if (!photos.length) return;


        /* ========================================
           06. PHOTO DISPLAY
        ======================================== */

        let index = 0;

        const album = {
            move: step => show(index + step)
        };

        const open = button(
            "gallery-open",
            event.description + " 확대",
            () => {
                active = album;
                show(index);
                viewer.showModal();
            }
        );

        open.setAttribute("aria-haspopup", "dialog");

        frame.replaceChildren(open);

        const counter = make(
            "span",
            "gallery-counter"
        );


        function show(number) {

            index = (
                number + photos.length
            ) % photos.length;

            const current = photos[index];

            const position =
                (index + 1) + " / " + photos.length;

            current.alt =
                event.description + " " + position;

            open.replaceChildren(current);

            counter.textContent = position;

            if (active === album) {

                full.src = current.src;
                full.alt = current.alt;

                caption.textContent =
                    event.description + "  ·  " + position;

                left.hidden = photos.length === 1;
                right.hidden = photos.length === 1;

            }

        }


        /* ========================================
           07. MULTIPLE PHOTO CONTROLS
        ======================================== */

        if (photos.length > 1) {

            const prev = button(
                "gallery-prev",
                "이전 사진",
                () => album.move(-1)
            );

            const next = button(
                "gallery-next",
                "다음 사진",
                () => album.move(1)
            );

            frame.append(prev, next, counter);

            frame.onkeydown = event => {

                if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    album.move(-1);
                }

                if (event.key === "ArrowRight") {
                    event.preventDefault();
                    album.move(1);
                }

            };

        }

        show(0);

    }


    /* ========================================
       08. SORT EVENTS
    ======================================== */

    events.sort((a, b) =>
        b.date.slice(0, 7).localeCompare(
            a.date.slice(0, 7)
        )
    );


    /* ========================================
       09. CREATE GALLERY
    ======================================== */

    let year;
    let grid;

    for (const event of events) {

        const eventYear = event.date.slice(0, 4);


        // Create Year Section

        if (year !== eventYear) {

            year = eventYear;

            const section = make(
                "section",
                "gallery-year"
            );

            grid = make(
                "div",
                "gallery-grid"
            );

            section.append(
                make("h2", "", year),
                grid
            );

            root.append(section);

        }


        // Create Event Card

        const card = make(
            "article",
            "gallery-card"
        );

        const frame = make(
            "div",
            "gallery-frame" + (
                event.logo ? " is-logo" : ""
            )
        );

        frame.append(
            make("span", "gallery-empty", "사진 준비 중")
        );


        // Event Information

        const info = make(
            "div",
            "gallery-info"
        );

        if (event.title) {

            info.append(
                make("h3", "", event.title)
            );

        }

        const line = make(
            event.title ? "p" : "h3",
            "gallery-caption"
        );

        line.lang = "ko";

        line.append(
            make(
                "span",
                "gallery-date",
                "[" + event.date + "]"
            ),
            " " + event.description
        );

        info.append(line);

        card.append(frame, info);

        grid.append(card);

        loadPhotos(event, frame);

    }

})();
