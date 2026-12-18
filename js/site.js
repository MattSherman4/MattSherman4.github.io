/* ==========================================================================
   Shared site code. Edit the constants below to change the nav/footer on
   every page at once. Project cards are built from js/projects-data.js.
   ========================================================================== */
(function () {
    "use strict";

    var EMAIL = "mattsherman107@gmail.com";
    var RESUME = "links/Resume/Matthew%20Sherman%20Resume.pdf";
    var LINKEDIN = "https://www.linkedin.com/in/matthewsherman2/";
    var GITHUB = "https://github.com/MattSherman4";

    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    function navHTML() {
        return '' +
            '<a class="brand frank-ruhl-libre" href="index.html">Matthew Sherman</a>' +
            '<nav class="site-links" aria-label="Main">' +
                '<a href="index.html">Home</a>' +
                '<a href="projects.html">Projects</a>' +
                '<a href="' + RESUME + '" target="_blank" rel="noopener">Resume</a>' +
            '</nav>' +
            '<a class="site-button" href="mailto:' + EMAIL + '">Email Me</a>';
    }

    function footerHTML() {
        return '' +
            '<span class="brand frank-ruhl-libre">Matthew Sherman</span>' +
            '<nav class="site-links" aria-label="Footer">' +
                '<a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a>' +
                '<a href="' + GITHUB + '" target="_blank" rel="noopener">GitHub</a>' +
                '<a href="' + RESUME + '" target="_blank" rel="noopener">Resume</a>' +
            '</nav>' +
            '<span class="spacer"></span>';
    }

    function cardHTML(p) {
        var fit = p.fit && p.fit !== "cover" ? " fit-" + esc(p.fit) : "";
        return '' +
            '<a class="project-card" href="' + esc(p.page) + '">' +
                '<div class="thumb' + fit + '">' +
                    '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy">' +
                '</div>' +
                '<div class="project-title frank-ruhl-libre">' + esc(p.title) + '</div>' +
                '<div class="project-skills">' + esc(p.skills) + '</div>' +
                '<div class="project-desc">' + esc(p.description) + '</div>' +
            '</a>';
    }

    var nav = document.querySelector("[data-site-nav]");
    if (nav) nav.innerHTML = navHTML();

    var footer = document.querySelector("[data-site-footer]");
    if (footer) footer.innerHTML = footerHTML();

    var projects = window.PROJECTS || [];
    var featuredIds = window.FEATURED_PROJECT_IDS || [];

    document.querySelectorAll("[data-projects]").forEach(function (el) {
        var list = projects;
        if (el.getAttribute("data-projects") === "featured") {
            list = featuredIds
                .map(function (id) { return projects.filter(function (p) { return p.id === id; })[0]; })
                .filter(Boolean);
        }
        el.innerHTML = list.map(cardHTML).join("");
    });
})();
