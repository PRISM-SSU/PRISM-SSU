(() => {
    // 새 행사는 이 목록에 추가합니다. 사진 파일명은 01.webp부터 시작합니다.
    const events = [
        {
            date: "2026.10.06. - 10.08.",
            title: "2026 KIChE Fall Meeting",
            description: "2026 한국화학공학회 추계 학술대회",
            folder: "KIChE_Fall",
            count: 4,
        },
        {
            date: "2026.08.19. - 08.20.",
            title: "2026 PSE Workshop",
            description: "2026 공정한 만남 워크샵",
            folder: "PSE_Workshop",
            count: 3,
        },
        {
            date: "2026.08.07.",
            title: "2026 PRISM Summer Workshop",
            description: "2026 PRISM 하계 워크샵",
            folder: "PRISM_Summer_Workshop",
            count: 3,
        },
        {
            date: "2026.06.23 – 08.31.",
            title: "2026 Summer Co-curricular Program",
            description: "2026 하계 비교과 프로그램 (AI기반 화학공정 데이터 분석 및 최적화)",
            folder: "Summer_Program",
            count: 4,
        },
        {
            date: "2026.03.03.",
            title: "PRISM Lab Opening",
            description: "PRISM 연구실 개설 & 첫 회식!🥳",
            folder: "Lab_Opening",
            count: 2,
        },
    ];
    const root = document.getElementById("gallery-archive");
    const viewer = document.getElementById("gallery-viewer");
    const full = viewer.querySelector("img");
    const caption = viewer.querySelector("p");
    let active = null;

    function make(tag, cls, text = "") {
        const el = document.createElement(tag);
        el.className = cls;
        el.textContent = text;
        return el;
    }

    function button(cls, label, action) {
        const el = make("button", cls);
        el.type = "button";
        el.setAttribute("aria-label", label);
        el.onclick = action;
        return el;
    }
    // 카드와 확대 화면에서 같은 조작을 지원합니다.

    function controls(container, move) {
        const prev = button("gallery-prev", "이전 사진", () => move(-1));
        const next = button("gallery-next", "다음 사진", () => move(1));
        container.append(prev, next);
        container.onkeydown = (e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
        };
        let start = null;
        container.addEventListener(
            "touchstart",
            (e) => {
                start = e.touches.length === 1 ? e.touches[0] : null;
            },
            { passive: true },
        );
        container.addEventListener(
            "touchend",
            (e) => {
                if (!start) return;
                const dx = e.changedTouches[0].clientX - start.clientX;
                const dy = e.changedTouches[0].clientY - start.clientY;
                start = null;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                    if (e.cancelable) e.preventDefault();
                    move(dx < 0 ? 1 : -1);
                }
            },
            { passive: false },
        );
        return [prev, next];
    }
    const arrows = controls(viewer, (step) => active?.move(step));
    viewer.querySelector(".gallery-close").onclick = () => viewer.close();
    viewer.onclick = (e) => {
        if (e.target === viewer || e.target === full) viewer.close();
    };
    viewer.onclose = () => {
        active = null;
    };
    function loadPhotos(event, frame) {
        const year = event.date.slice(0, 4);
        const folder = "images/gallery/" + year + "/" + event.folder + "/";
        const photos = Array.from(
            { length: event.count },
            (_, i) => folder + String(i + 1).padStart(2, "0") + ".webp",
        );
        if (!photos.length) return;
        const empty = frame.firstElementChild;
        const current = new Image();
        current.decoding = "async";
        let index = 0;
        const album = { move: (step) => show(index + step) };
        const open = button("gallery-open", event.description + " 확대", () => {
            active = album;
            show(index);
            viewer.showModal();
        });
        open.setAttribute("aria-haspopup", "dialog");
        frame.replaceChildren(open);
        const counter = make("span", "gallery-counter");
        let buttons = [];
        if (photos.length > 1) {
            buttons = controls(frame, album.move);
            frame.append(counter);
        }

        function show(number) {
            index = (number + photos.length) % photos.length;
            const src = photos[index];
            if (current.getAttribute("src") !== src) current.src = src;
            const position = index + 1 + " / " + photos.length;
            current.alt = event.description + " " + position;
            open.replaceChildren(current);
            counter.textContent = position;
            if (active !== album) return;
            full.src = current.src;
            full.alt = current.alt;
            caption.textContent = event.description + "  ·  " + position;
            arrows.forEach((arrow) => {
                arrow.hidden = photos.length === 1;
            });
        }
        current.onerror = () => {
            photos.splice(index, 1);
            if (!photos.length) {
                frame.replaceChildren(empty);
                if (active === album) viewer.close();
                return;
            }
            if (photos.length === 1) {
                buttons.forEach((button) => button.remove());
                counter.remove();
            }
            show(index);
        };
        show(0);
    }

    function dateKey(date) {
        const match = date.match(/^(\d{4})\.(\d{2})(?:\.(\d{2}))?/);
        return match ? Number(match[1] + match[2] + (match[3] || "00")) : 0;
    }
    events.sort((a, b) => dateKey(b.date) - dateKey(a.date));
    // 화면 가까이에 있는 행사부터 불러옵니다.
    const pending = new WeakMap();
    const observer = new IntersectionObserver(
        (entries) => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                observer.unobserve(target);
                loadPhotos(pending.get(target), target);
            }
        },
        { rootMargin: "400px" },
    );
    let year, grid;
    for (const event of events) {
        const eventYear = event.date.slice(0, 4);
        if (year !== eventYear) {
            year = eventYear;
            const section = make("section", "gallery-year");
            grid = make("div", "gallery-grid");
            section.append(make("h2", "", year), grid);
            root.append(section);
        }
        const card = make("article", "gallery-card");
        const frame = make("div", "gallery-frame" + (event.logo ? " is-logo" : ""));
        frame.append(make("span", "gallery-empty", "사진 준비 중"));
        const info = make("div", "gallery-info");
        info.append(make("span", "gallery-date", event.date));
        if (event.title) info.append(make("h3", "", event.title));
        if (event.description) {
            const description = make(
                event.title ? "p" : "h3",
                "gallery-caption",
                event.description,
            );
            description.lang = "ko";
            info.append(description);
        }
        card.append(frame, info);
        grid.append(card);
        pending.set(frame, event);
        observer.observe(frame);
    }
})();
