(() => {
    // 새 소식은 이 목록 맨 위에 추가하세요. 같은 달에는 작성 순서대로 표시됩니다.
    // 분류: Awards, Projects, Publications, Lab News
    // 이름 양쪽에 **를 붙이면 굵게 표시됩니다.
    const posts = [
        {
            date: "2026.10.08.",
            category: "Awards",
            text: "**서해민** 석사과정생이 2026 추계 한국화학공학회(KIChE)에서 우수 포스터 발표상을 수상하였습니다.",
            photo: "images/news/2026_fall_Haemin_PSE_chair_award.webp",
            alt: "우수 포스터 발표상 상장",
        },
        {
            date: "2026.04.",
            category: "Projects",
            text: "한국연구재단(NRF) 연구과제 선정: 차세대 바이오리파이너리를 위한 세포공장 구축",
        },
        {
            date: "2026.04.",
            category: "Projects",
            text: "GS건설 산업체 위탁과제 수행: RPB 기반 최적 운전조건 도출 및 ACM 모델 검증",
        },
        {
            date: "2026.03.03.",
            category: "Lab News",
            text: "**이원준**, **서해민** 학생이 석사과정생으로 PRISM 연구실에 합류하였습니다.",
        },
        {
            date: "2026.03.03.",
            category: "Lab News",
            text: "PRISM 연구실을 설립하였습니다.",
        },
        {
            date: "2026.03.03.",
            category: "Lab News",
            text: "**정호원** 교수님께서 숭실대학교 화학공학과에 부임하셨습니다.",
        },
    ];
    const archive = document.getElementById("news-archive");
    const recent = document.getElementById("recent-news");
    const viewer = document.getElementById("news-viewer");

    function make(tag, className, text) {
        const el = document.createElement(tag);
        el.className = className;
        if (text) el.textContent = text;
        return el;
    }

    function addPhoto(item, post) {
        const button = make("button", "news-photo");
        button.type = "button";
        button.hidden = true;
        button.setAttribute("aria-label", post.alt + " 확대");
        button.setAttribute("aria-haspopup", "dialog");
        const image = new Image();
        image.alt = post.alt;
        image.onload = () => {
            button.hidden = false;
        };
        image.onerror = () => button.remove();
        button.append(image);
        item.append(button);
        image.src = post.photo;
        button.addEventListener("click", () => {
            const full = viewer.querySelector("img");
            full.src = image.src;
            full.alt = post.alt;
            viewer.showModal();
        });
    }
    if (viewer) {
        viewer.querySelector("button").addEventListener("click", () => viewer.close());
        viewer.addEventListener("click", (e) => {
            if (e.target === viewer || e.target.tagName === "IMG") viewer.close();
        });
    }
    posts.sort((a, b) => b.date.localeCompare(a.date));
    let year, group;
    posts.forEach((post, index) => {
        if (!archive && (!recent || index >= 5)) return;
        const row = make("div", archive ? "news-entry" : "news-item");
        const date = make("time", "news-date", post.date.replaceAll("-", "."));
        date.dateTime = post.date.slice(0, -1).replaceAll(".", "-");
        if (archive) {
            if (year !== post.date.slice(0, 4)) {
                year = post.date.slice(0, 4);
                group = make("section", "news-year");
                group.append(make("h2", "", year));
                archive.append(group);
            }
            const meta = make("div", "news-meta");
            const label = make("span", "news-label", post.category);
            label.setAttribute("data-category", post.category);
            meta.append(date, label);
            row.append(meta);
            group.append(row);
        } else {
            row.append(date);
            recent.append(row);
        }
        const body = make("p", "news-body");
        body.lang = "ko";
        post.text.split("**").forEach((part, i) => {
            body.append(i % 2 ? make("strong", "", part) : part);
        });
        row.append(body);
        if (archive && viewer && post.photo) addPhoto(row, post);
    });
})();
