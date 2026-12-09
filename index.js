class Product {
    constructor({ name, description, price, image, imageAlt, tag }) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.image = image;
        // this.imageAlt = imageAlt;
        // this.tag = tag;
    }

    createCard(index) {
        const card = document.createElement("article");
        card.className = "product-card reveal-on-scroll";

        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        const image = document.createElement("img");
        image.src = this.image;
        image.alt = this.imageAlt;

        imageContainer.append(image);

        if (this.tag) {
            const tag = document.createElement("span");
            tag.className = "product-tag";
            tag.textContent = this.tag;
            imageContainer.append(tag);
        }

        const info = document.createElement("div");
        info.className = "product-info";

        const title = document.createElement("div");
        title.className = "product-title";

        const name = document.createElement("h3");
        name.textContent = this.name;

        const number = document.createElement("span");
        number.textContent = String(index + 1).padStart(2, "0");
        title.append(name, number);

        const description = document.createElement("p");
        description.textContent = this.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = this.price;
        bottom.append(price);

        info.append(title, description, bottom);
        card.append(imageContainer, info);
        return card;
    }
}

class ProductCatalog {
    constructor(container, products) {
        this.container = container;
        this.products = products;
    }

    render() {
        const cards = document.createDocumentFragment();
        this.products.forEach((product, index) => {
            cards.append(product.createCard(index));
        });
        this.container.replaceChildren(cards);
    }
}

// Setiap produk ditulis dalam satu object JavaScript.
const products = [
    new Product({
        name: "Original",
        description: "Espresso lembut, susu segar, dan manis alami gula aren.",
        price: "Rp 28.000",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Kopi susu dengan es",
        tag: "Favorit"
    }),
    new Product({
        name: "Creamy",
        description: "Kopi hitam dengan karakter cokelat, rempah, dan akhir yang bersih.",
        price: "Rp 22.000",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Kopi hitam yang disajikan di cangkir",
        tag: "House blend"
    }),
    new Product({
        name: "Cokelat",
        description: "Ekstraksi dingin selama 18 jam, ringan, segar, dan menyegarkan.",
        price: "Rp 26.000",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Minuman kopi dingin dengan es",
        tag: "Segar"
    }),
    new Product({
        name: "Sweet",
        description: "Espresso dan susu lembut dengan sentuhan gula aren khas Jawa.",
        price: "Rp 30.000",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Kopi latte hangat dengan latte art",
        tag: "Creamy"
    })
];

const productGrid = document.querySelector(".product-grid");
if (!productGrid) {
    throw new Error("Elemen .product-grid tidak ditemukan.");
}
new ProductCatalog(productGrid, products).render();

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

function stopNavScroll() {
    if (activeScrollFrame !== null) {
        cancelAnimationFrame(activeScrollFrame);
        activeScrollFrame = null;
    }

    if (previousScrollBehavior !== null) {
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
        previousScrollBehavior = null;
    }
}

["wheel", "touchstart"].forEach((eventName) => {
    window.addEventListener(eventName, stopNavScroll, { passive: true });
});

document.querySelectorAll(".navbar a[href^='#'], .hero-actions a[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.getElementById(link.hash.slice(1));
        if (!target) {
            return;
        }

        event.preventDefault();
        stopNavScroll();

        if (window.location.protocol !== "file:" && window.location.hash !== link.hash) {
            window.history.pushState(null, "", link.hash);
        }

        const header = document.querySelector(".site-header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const scrollElement = document.scrollingElement || document.documentElement;
        const start = scrollElement.scrollTop;
        const end = Math.max(0, target.getBoundingClientRect().top + start - headerHeight);
        const distance = end - start;

        if (Math.abs(distance) < 1) {
            return;
        }

        const duration = 700;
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
                stopNavScroll();
            }
        };

        activeScrollFrame = requestAnimationFrame(animateScroll);
    });
});

const year = document.querySelector("#current-year");
if (year) {
    year.textContent = String(new Date().getFullYear());
}