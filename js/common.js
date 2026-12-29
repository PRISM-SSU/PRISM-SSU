(() => {
    /* BASIC SETTINGS */
    const base = new URL("../", document.currentScript.src).href;
    const page = document.body.dataset.page;
    const researchURL = base + "research.html";

    /* HEADER */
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
            <a href="${base}index.html" class="nav-link" data-nav="home">Home</a>

            <!-- Members Dropdown -->
            <div class="dropdown">
                <button class="nav-link dropdown-toggle"
                        data-nav="members"
                        aria-expanded="false"
                        aria-controls="members-menu">
                    Members
                    <span class="dropdown-arrow"></span>
                </button>
                <div class="dropdown-menu"
                     id="members-menu">
                    <a href="${base}members/professor.html">Professor</a>
                    <a href="${base}members/current.html">Current Members</a>
                    <a href="${base}members/alumni.html">Alumni</a>
                </div>
            </div>
            <a href="${researchURL}" class="nav-link" data-nav="research">Research</a>
            <a href="${base}projects.html" class="nav-link" data-nav="projects">Projects</a>
            <a href="${base}publications.html" class="nav-link" data-nav="publications">Publications</a>
            <a href="${base}news.html" class="nav-link" data-nav="news">News</a>
