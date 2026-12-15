document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");
    const navigationLinks = document.querySelectorAll(".nav-link, .footer-nav a");
    const sectionLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const year = document.getElementById("current-year");
    const typedWord = document.querySelector(".typed-word");
    const contactForm = document.querySelector(".contact-form");
    const formStatus = document.querySelector(".form-status");
    const projectDialog = document.querySelector(".project-dialog");
    const dialogClose = document.querySelector(".dialog-close");
    const dialogTitle = document.querySelector("#dialog-title");
    const dialogCategory = document.querySelector(".dialog-category");
    const dialogDescription = document.querySelector(".dialog-description");
    const dialogTech = document.querySelector(".dialog-tech");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    year.textContent = new Date().getFullYear();

    function closeMenu() {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navigation.classList.remove("is-open");
    }

    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !isOpen);
    });

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach(function (link) {
                    link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
                });
            });
        }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        document.querySelectorAll(".reveal").forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        document.querySelectorAll(".reveal").forEach(function (element) {
            element.classList.add("is-visible");
        });
    }

    if (typedWord && !reducedMotion) {
        const words = ["IT Student", "Web Developer", "System Developer", "Technology Enthusiast"];
        let wordIndex = 0;
        window.setInterval(function () {
            wordIndex = (wordIndex + 1) % words.length;
            typedWord.textContent = words[wordIndex];
        }, 2300);
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        formStatus.textContent = "The form isn’t connected yet, so your message was not sent. Please email annabellealigato49@gmail.com instead.";
    });

    document.querySelectorAll(".project-details").forEach(function (button) {
        button.addEventListener("click", function () {
            dialogTitle.textContent = button.dataset.title;
            dialogCategory.textContent = button.dataset.category;
            dialogDescription.textContent = button.dataset.description;
            dialogTech.replaceChildren();
            button.dataset.technologies.split(", ").forEach(function (technology) {
                const item = document.createElement("li");
                item.textContent = technology;
                dialogTech.appendChild(item);
            });
            projectDialog.showModal();
        });
    });

    dialogClose.addEventListener("click", function () {
        projectDialog.close();
    });
});
