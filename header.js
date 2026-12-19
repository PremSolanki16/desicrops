
async function loadHeader() {
    const container = document.getElementById("header-placeholder");

    if (!container) return;

    try {
        const response = await fetch("header.html");
        container.innerHTML = await response.text();

        // Highlight current page
        let currentPage = window.location.pathname
            .split("/")
            .pop()
            .replace(".html", "");

        if (!currentPage) currentPage = "index";

        const activeLink = container.querySelector(
            `[data-page="${currentPage}"]`
        );

        if (activeLink) {
            activeLink.classList.add("active");
        }

        // Mobile menu
        const menuToggle = container.querySelector("#menuToggle");
        const headerNav = container.querySelector("#headerNav");

        menuToggle.addEventListener("click", () => {
            headerNav.classList.toggle("show");
        });

    } catch (error) {
        console.error("Header could not be loaded:", error);
    }
}

loadHeader();
