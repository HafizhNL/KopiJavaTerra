class Product {
    constructor(name, description, price, image, imageAlt, tag) {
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

        const tag = document.createElement("span");
        tag.className = "product-tag";
        tag.textContent = this.tag;
        imageContainer.append(image, tag);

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

// Parameter: nama, deskripsi, harga, URL gambar, alt gambar, label.
const products = [
    new Product(
        "Original",
        "Espresso lembut, susu segar, dan manis alami gula aren.",
        "Rp 28.000",
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
        "Kopi susu dengan es",
        "Favorit"
    ),
    new Product(
        "Creamy",
        "Kopi hitam dengan karakter cokelat, rempah, dan akhir yang bersih.",
        "Rp 22.000",
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
        "Kopi hitam yang disajikan di cangkir",
        "House blend"
    ),
    new Product(
        "Cokelat",
        "Ekstraksi dingin selama 18 jam, ringan, segar, dan menyegarkan.",
        "Rp 26.000",
        "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85",
        "Minuman kopi dingin dengan es",
        "Segar"
    ),
    new Product(
        "Aren Latte",
        "Espresso dan susu lembut dengan sentuhan gula aren khas Jawa.",
        "Rp 30.000",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
        "Kopi latte hangat dengan latte art",
        "Creamy"
    )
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

const year = document.querySelector("#current-year");
if (year) {
    year.textContent = String(new Date().getFullYear());
}