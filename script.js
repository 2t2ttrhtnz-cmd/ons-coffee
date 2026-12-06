let lang = "ar";
let selectedCategory = "all";

const categories = [
    { id: "all", ar: "الكل", en: "All" },
    { id: "hot", ar: "قهوة ساخنة", en: "Hot Coffee" },
    { id: "cold", ar: "قهوة باردة", en: "Iced Coffee" },
    { id: "other", ar: "مشروبات", en: "Drinks" },
    { id: "dessert", ar: "حلويات", en: "Desserts" }
];

const products = [
    {
        ar: "سبانش لاتيه",
        en: "Spanish Latte",
        category: "cold",
        price: 22,
        image: "spanish.jpg",
        descAr: "إسبريسو مع الحليب ولمسة من الحلاوة.",
        descEn: "Espresso, milk and a touch of sweetness.",
        special: true
    },
    {
        ar: "فلات وايت",
        en: "Flat White",
        category: "hot",
        price: 18,
        image: "flatwhite.jpg",
        descAr: "إسبريسو غني مع حليب بقوام مخملي.",
        descEn: "Rich espresso with silky steamed milk."
    },
    {
        ar: "كابتشينو",
        en: "Cappuccino",
        category: "hot",
        price: 17,
        image: "cappuccino.jpg",
        descAr: "قهوة متوازنة مع رغوة حليب ناعمة.",
        descEn: "Balanced espresso with soft milk foam."
    },
    {
        ar: "أمريكانو",
        en: "Americano",
        category: "hot",
        price: 14,
        image: "americano.jpg",
        descAr: "إسبريسو كلاسيكي بنكهة غنية.",
        descEn: "Classic espresso with a rich flavor."
    },
    {
        ar: "آيس لاتيه",
        en: "Iced Latte",
        category: "cold",
        price: 19,
        image: "icedlatte.jpg",
        descAr: "إسبريسو وحليب بارد مع الثلج.",
        descEn: "Espresso and cold milk served over ice."
    },
    {
        ar: "آيس ماتشا",
        en: "Iced Matcha",
        category: "other",
        price: 25,
        image: "matcha.jpg",
        descAr: "ماتشا يابانية مع حليب بارد.",
        descEn: "Japanese matcha with chilled milk.",
        special: true
    },
    {
        ar: "موهيتو التوت",
        en: "Berry Mojito",
        category: "other",
        price: 23,
        image: "mojito.jpg",
        descAr: "توت منعش مع النعناع والليمون.",
        descEn: "Refreshing berries, mint and lime."
    },
    {
        ar: "سان سباستيان",
        en: "San Sebastian",
        category: "dessert",
        price: 29,
        image: "cheesecake.jpg",
        descAr: "تشيز كيك كريمي بقوام ناعم.",
        descEn: "Creamy Basque-style cheesecake.",
        special: true
    },
    {
        ar: "كرواسون الزبدة",
        en: "Butter Croissant",
        category: "dessert",
        price: 15,
        image: "croissant.jpg",
        descAr: "كرواسون هش بطبقات الزبدة الذهبية.",
        descEn: "Flaky croissant with golden buttery layers."
    },
    {
        ar: "كوكيز الشوكولاتة",
        en: "Chocolate Cookies",
        category: "dessert",
        price: 16,
        image: "cookies.jpg",
        descAr: "كوكيز طري بقطع الشوكولاتة.",
        descEn: "Soft cookies with chocolate chunks."
    }
];

const translations = {
    ar: {
        heroTitle: "لحظات من أُنس",
        heroText: "لكل رشفة حكاية، ولكل لقاء أُنس.",
        exploreBtn: "استكشف القائمة",
        menuTitle: "قائمة أُنس",
        menuText: "اختيارات صُنعت لترافق لحظاتك.",
        taxNote: "الأسعار بالريال السعودي",
        footerText: "قهوة تجمعنا، ولحظات تبقى.",
        search: "ابحث عن مشروبك المفضل...",
        empty: "لا توجد نتائج مطابقة للبحث.",
        special: "الأكثر طلبًا",
        currency: "ر.س"
    },
    en: {
        heroTitle: "Moments of ONS",
        heroText: "Every sip tells a story.",
        exploreBtn: "Explore Menu",
        menuTitle: "Our Menu",
        menuText: "Made for your favorite moments.",
        taxNote: "Prices in Saudi Riyals",
        footerText: "Coffee brings us together.",
        search: "Find your favorite drink...",
        empty: "No matching items found.",
        special: "Bestseller",
        currency: "SAR"
    }
};

function renderCategories() {
    document.getElementById("categories").innerHTML =
        categories.map(category => `
            <button
                class="category-btn
                ${selectedCategory === category.id ? "active" : ""}"
                onclick="selectCategory('${category.id}')">
                ${category[lang]}
            </button>
        `).join("");
}

function selectCategory(category) {
    selectedCategory = category;
    renderCategories();
    renderProducts();
}

function renderProducts() {
    const query = document
        .getElementById("searchInput")
        .value.trim().toLowerCase();

    const t = translations[lang];

    const filtered = products.filter(product => {
        const categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const searchMatch =
            product.ar.includes(query) ||
            product.en.toLowerCase().includes(query);

        return categoryMatch && searchMatch;
    });

    document.getElementById("products").innerHTML =
        filtered.length ? filtered.map(product => `
            <article class="product-card">
                <div class="product-image">
                    <div class="image-placeholder">
                        ONS COFFEE
                    </div>
                    <img src="images/${product.image}"
                         alt="${product[lang]}"
                         loading="lazy"
                         onerror="this.style.display='none'">
                    ${product.special ? `
                        <span class="product-tag">
                            ${t.special}
                        </span>` : ""}
                </div>

                <div class="product-info">
                    <h3>${product[lang]}</h3>
                    <p>${lang === "ar"
                        ? product.descAr
                        : product.descEn}</p>
                    <span class="price">
                        ${product.price} ${t.currency}
                    </span>
                </div>
            </article>
        `).join("") : `
            <div class="empty">${t.empty}</div>
        `;
}

document.getElementById("searchInput")
    .addEventListener("input", renderProducts);

document.getElementById("languageBtn")
    .addEventListener("click", () => {

        lang = lang === "ar" ? "en" : "ar";

        document.documentElement.lang = lang;
        document.documentElement.dir =
            lang === "ar" ? "rtl" : "ltr";

        const t = translations[lang];

        Object.keys(t).forEach(key => {
            const element = document.getElementById(key);

            if (element) {
                element.textContent = t[key];
            }
        });

        document.getElementById("languageBtn")
            .textContent = lang === "ar" ? "EN" : "عربي";

        document.getElementById("searchInput")
            .placeholder = t.search;

        document.getElementById("searchInput")
            .setAttribute("aria-label", t.search);

        renderCategories();
        renderProducts();
    });

renderCategories();
renderProducts();