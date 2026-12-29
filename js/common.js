(() => {

    /* ========================================
       01. BASIC SETTINGS
    ======================================== */

    const base = new URL(
        "../",
        document.currentScript.src
    ).href;

    const page = document.body.dataset.page;

    const researchURL = base + "research.html";


    /* ========================================
       02. HEADER
    ======================================== */

    document.getElementById("shared-header").innerHTML = `

        <div class="nav-container">

            <!-- Logo -->

            <a href="${base}index.html" class="logo">
                <img src="${base}images/logo/Logo.webp"
                     alt="PRISM Lab">
            </a>


            <!-- Mobile Menu Button -->

            <button class="menu-toggle"
                    aria-label="Open navigation"
                    aria-controls="main-nav"
                    aria-expanded="false">

                <span></span>
                <span></span>
                <span></span>

            </button>


            <!-- Navigation -->

            <nav class="navigation" id="main-nav">
