
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("show");
        });
    }

    // Close mobile menu after clicking a navigation link
    document.querySelectorAll(".navigation a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");
        });
    });

});
