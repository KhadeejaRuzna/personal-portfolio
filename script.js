
/* =========================
   ANIMATED DESIGNATIONS
========================= */

const designation = document.getElementById("designation");

const roles = [
    "BCA Honours Student",
    "Aspiring Developer",
    "Technology Enthusiast",
    "Software Development Learner",
    "AI & ML Enthusiast"
];

let currentRole = 0;

function changeDesignation() {

    designation.classList.add("fade-out");

    setTimeout(() => {

        currentRole = (currentRole + 1) % roles.length;

        designation.textContent = roles[currentRole];

        designation.classList.remove("fade-out");

    }, 500);
}

setInterval(changeDesignation, 2500);


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


/* CLOSE MENU AFTER CLICKING A LINK */

const navItems = document.querySelectorAll(".nav-link");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-link[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    threshold: 0.4
});

sections.forEach(section => {
    observer.observe(section);
});
