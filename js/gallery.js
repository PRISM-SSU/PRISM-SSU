(() => {
    // 새 행사는 위에 추가하세요. 폴더 안의 사진은 01.webp, 02.webp 순서로 저장합니다.
    // count는 사진 수입니다. 아직 사진이 없는 칸은 자동으로 비워 둡니다.
    const events = [
        {
            date: "2026.10", title: "2026 KIChE Fall Meeting",
            description: "2026 한국화학공학회 추계 학술대회",
            folder: "2026-10-kiche", count: 3
        },
        {
            date: "2026.08", title: "2026 PSE Workshop",
            description: "2026 공정한 만남 워크샵",
            folder: "2026-08-pse", count: 1
        },
        {
            date: "2026.08", title: "2026 PRISM Summer Workshop",
            description: "2026 PRISM 하계 워크샵",
            folder: "2026-08-prism", count: 3
        },
        {
            date: "2026.07–08", title: "2026 Summer Co-curricular Program",
            description: "2026 하계 비교과 프로그램 (AI기반 화학공정 데이터 분석 및 최적화)",
            folder: "2026-07-summer-program", count: 4
        },
        {
            date: "2026.03", description: "PRISM 연구실 개설",
            logo: "images/logo/Logo_full.webp"
        }
    ];

    const root = document.getElementById("gallery-archive");
    const viewer = document.getElementById("gallery-viewer");
    const full = viewer.querySelector("img");
    const caption = viewer.querySelector("p");
    let active;

    function make(tag, cls, text) {
        const element = document.createElement(tag);
        element.className = cls;
        if (text) element.textContent = text;
        return element;
    }

    function button(cls, label, action) {
        const el = make("button", cls);
        el.type = "button";
        el.setAttribute("aria-label", label);
        el.onclick = action;
        return el;
    }

    const left = button("gallery-prev", "이전 사진", () => active.move(-1));
    const right = button("gallery-next", "다음 사진", () => active.move(1));
    viewer.append(left, right);
    viewer.querySelector(".gallery-close").onclick = () => viewer.close();
    viewer.onclick = e => {
        if (e.target === viewer || e.target === full) viewer.close();
    };
    viewer.onclose = () => { active = null; };
    viewer.onkeydown = e => {
        if (e.key === "ArrowLeft") active.move(-1);
        if (e.key === "ArrowRight") active.move(1);
    };

    async function loadPhotos(event, frame) {
        const paths = event.logo ? [event.logo] : Array.from({ length: event.count }, (_, i) =>
            "images/gallery/" + event.folder + "/" + String(i + 1).padStart(2, "0") + ".webp"
        );
        const results = await Promise.all(paths.map(src => new Promise(resolve => {
            const photo = new Image();
            photo.onload = () => resolve(photo);
            photo.onerror = () => resolve(null);
            photo.src = src;
        })));
        const photos = results.filter(Boolean);
        if (!photos.length) return;

        const open = button("gallery-open", event.description + " 확대", () => {
            active = album;
            show(index);
            viewer.showModal();
        });
        open.setAttribute("aria-haspopup", "dialog");
        frame.replaceChildren(open);
        const dots = make("div", "gallery-dots");
        let index = 0;
        const album = { move: step => show(index + step) };
        function show(n) {
            index = (n + photos.length) % photos.length;
            const current = photos[index];
            const position = (index + 1) + " / " + photos.length;
            current.alt = event.description + " " + position;
            open.replaceChildren(current);
            Array.from(dots.children).forEach((dot, i) =>
                dot.setAttribute("aria-pressed", String(i === index)));
            if (active === album) {
                full.src = current.src;
                full.alt = current.alt;
                caption.textContent = event.description + "   " + position;
                left.hidden = right.hidden = photos.length === 1;
            }
        }
        if (photos.length > 1) {
            photos.forEach((_, i) => dots.append(button("gallery-dot", (i + 1) + "번 사진", () => show(i))));
            frame.append(button("gallery-prev", "이전 사진", () => album.move(-1)),
                button("gallery-next", "다음 사진", () => album.move(1)), dots);
            frame.onkeydown = e => {
                if (e.key === "ArrowLeft") album.move(-1);
                if (e.key === "ArrowRight") album.move(1);
            };
        }
        show(0);
    }

    let year, grid;
    events.sort((a, b) => b.date.slice(0, 7).localeCompare(a.date.slice(0, 7)));
    for (const event of events) {
        if (year !== event.date.slice(0, 4)) {
            year = event.date.slice(0, 4);
            const section = make("section", "gallery-year");
            grid = make("div", "gallery-grid");
            section.append(make("h2", "", year), grid);
            root.append(section);
        }
        const card = make("article", "gallery-card");
        const frame = make("div", "gallery-frame" + (event.logo ? " is-logo" : ""));
        frame.append(make("span", "gallery-empty", event.logo ? "PRISM Lab." : "사진 준비 중"));
        const info = make("div", "gallery-info");
        if (event.title) info.append(make("h3", "", event.title));
        const line = make(event.logo ? "h3" : "p", "gallery-caption");
        line.lang = "ko";
        line.append(make("span", "gallery-date", "[" + event.date + "]"), " " + event.description);
        info.append(line);
        card.append(frame, info);
        grid.append(card);
        loadPhotos(event, frame);
    }
})();
