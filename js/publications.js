/* ========================================
   01. PUBLICATION LINKS

   논문 번호에 해당하는 URL을 입력합니다.
   신규 논문은 목록 맨 위에 추가합니다.
======================================== */

(() => {

    const publicationLinks = {

        // 2026

        14: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/advs.76415",


        // 2025

        13: "https://pubs.acs.org/cmatex/article/37/21/8797/3690635/Tuning-Pore-Chemistry-of-Metal-Organic-Frameworks",

        12: "https://www.sciencedirect.com/science/article/pii/S1385894725103343",

        11: "https://www.sciencedirect.com/science/article/pii/S0013468625007741",

        10: "https://www.sciencedirect.com/science/article/pii/S1385894725016614",


        // 2024

        9: "https://www.sciencedirect.com/science/article/pii/S0959652624034474",

        8: "https://www.sciencedirect.com/science/article/pii/S1385894724051532",

        7: "https://www.sciencedirect.com/science/article/pii/S0306261924006342",


        // ~2023

        6: "https://www.sciencedirect.com/science/article/pii/S0098135423003174",

        5: "https://www.sciencedirect.com/science/article/pii/S2405896322008886",

        4: "https://www.sciencedirect.com/science/article/pii/S0967066121001623",

        3: "https://www.sciencedirect.com/science/article/pii/S0098135420307754",

        2: "https://www.sciencedirect.com/science/article/pii/S0098135420303665",

        1: "https://www.sciencedirect.com/science/article/pii/S2405896318319402?via%3Dihub"

    };


    /* ========================================
       02. CREATE PUBLICATION LINKS
    ======================================== */

    const publications =
        document.querySelectorAll(".publication-list li");


    publications.forEach(function (item) {

        const numberElement =
            item.querySelector(".publication-number");

        const citation =
            item.querySelector("p");


        if (!numberElement || !citation) return;


        // 논문 번호 추출

        const number = numberElement.textContent
            .replace(/[\[\]]/g, "")
            .trim();


        // 해당 논문의 URL 확인

        const url = publicationLinks[number];

        if (!url) return;


        // 중복 생성 방지

        if (citation.querySelector(".publication-link")) {
            return;
        }


        // Link 버튼 생성

        const link = document.createElement("a");

        link.className = "publication-link";

        link.href = url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.setAttribute(
            "aria-label",
            "Open publication " + number + " in a new tab"
        );


        // Link 글씨 및 외부 링크 아이콘

        link.innerHTML = `
            Link

            <svg viewBox="0 0 24 24"
                 aria-hidden="true">

                <path d="M14 3h7v7"/>

                <path d="M21 3L10 14"/>

                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>

            </svg>
        `;


        // 인용문 전체가 끝나는 위치에 추가

        citation.appendChild(link);

    });

})();
