(() => {
    const email = document.getElementById("contact-email");
    const copy = document.getElementById("copy-email");
    const status = copy.querySelector("span");
    let timer;

    copy.onclick = async () => {
        clearTimeout(timer);
        try {
            await navigator.clipboard.writeText(email.textContent.trim());
            status.textContent = "Copied!";
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(email);
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent = "Email selected · Copy manually";
        }
        timer = setTimeout(() => { status.textContent = "Copy Email"; }, 3500);
    };

    const map = document.querySelector(".map-panel iframe");
    const link = document.getElementById("map-link");
    const locations = document.querySelectorAll(".location [data-place]");
    locations.forEach(button => {
        button.onclick = () => {
            if (button.getAttribute("aria-pressed") === "true") return;
            const place = button.dataset.place;
            const query = encodeURIComponent(place);
            locations.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
            map.title = place + " 지도";
            map.src = "https://www.google.com/maps?q=" + query + "&z=17&output=embed";
            link.href = "https://www.google.com/maps/search/?api=1&query=" + query;
        };
    });
})();
