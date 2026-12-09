const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Buka navigasi" : "Tutup navigasi");
        navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Buka navigasi");
            navLinks.classList.remove("is-open");
        });
    });
}

let activeScrollFrame = null;
let previousScrollBehavior = null;

function stopScrollAnimation() {
    if (activeScrollFrame !== null) {
        cancelAnimationFrame(activeScrollFrame);
        activeScrollFrame = null;
    }

    if (previousScrollBehavior !== null) {
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
        previousScrollBehavior = null;
    }
}

["wheel", "touchstart", "pointerdown"].forEach((eventName) => {
    window.addEventListener(eventName, stopScrollAnimation, { passive: true });
});

document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.getElementById(link.hash.slice(1));
        if (!target) {
            return;
        }

        event.preventDefault();
        stopScrollAnimation();

        if (window.location.protocol !== "file:" && window.location.hash !== link.hash) {
            window.history.pushState(null, "", link.hash);
        }

        const header = document.querySelector(".site-header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const start = window.scrollY;
        const end = Math.max(0, target.getBoundingClientRect().top + start - headerHeight);
        const distance = end - start;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const scrollElement = document.scrollingElement || document.documentElement;

        if (reduceMotion || Math.abs(distance) < 1) {
            scrollElement.scrollTop = end;
            return;
        }

        const duration = Math.min(1800, Math.max(1100, Math.abs(distance) * 0.8));
        let startTime = null;
        previousScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";

        const animateScroll = (time) => {
            if (startTime === null) {
                startTime = time;
            }

            const progress = Math.min((time - startTime) / duration, 1);
            const easedProgress = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            scrollElement.scrollTop = start + distance * easedProgress;

            if (progress < 1) {
                activeScrollFrame = requestAnimationFrame(animateScroll);
            } else {
                stopScrollAnimation();
            }
        };

        activeScrollFrame = requestAnimationFrame(animateScroll);
    });
});

const revealElements = document.querySelectorAll(".reveal-on-scroll");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add("reveal-ready");
        revealObserver.observe(element);
    });
}

const year = document.querySelector("#current-year");
if (year) {
    year.textContent = String(new Date().getFullYear());
}