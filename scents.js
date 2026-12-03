console.log("Scents JS loaded");

const scentNames = [
    "Almond Macaron",
    "Black Coral and Moss",
    "Blood Orange",
    "Blue Spruce",
    "Bohemian Rose",
    "Caribbean Teakwood",
    "Chocolate Fudge",
    "Cinnamon Stick",
    "Citrus Sunshine",
    "Clean Cotton",
    "Coconut Lime Verbena",
    "Coffee Shop",
    "Iced Gingersnap",
    "Lavender",
    "Leather",
    "Lemon Blueberry Crumble",
    "Lily of the Valley",
    "Love Spell",
    "Macintosh Apple",
    "Mint White Chocolate Ganache",
    "Neroli and White Jasmine",
    "Orange Creamsicle",
    "Patchouli",
    "Pink Sugar Crystals",
    "Pink Watermelon Lemonade",
    "Pumpkin Souffle",
    "Rose Petals",
    "Santal and Coconut",
    "Seaside Plumeria",
    "Smoked Oud",
    "Tomato Leaf",
    "Tulip Fields",
    "Very Vanilla",
    "Warm Croissant",
    "Wild Honeysuckle",
    "Wisteria Vines"
];

const scentDetails = {
        "Black Coral and Moss": {
        categories: ["Древесные", "Свежие"],
        notes: ""
    },

    "Blue Spruce": {
        categories: ["Древесные", "Свежие"],
        notes: ""
    },

    "Bohemian Rose": {
        categories: ["Цветочные"],
        notes: ""
    },

    "Caribbean Teakwood": {
        categories: ["Древесные"],
        notes: ""
    },

    "Chocolate Fudge": {
        categories: ["Гурмэ"],
        notes: ""
    },

    "Cinnamon Stick": {
        categories: ["Гурмэ"],
        notes: ""
    },

    "Citrus Sunshine": {
        categories: ["Цитрусовые", "Свежие"],
        notes: ""
    },

    "Coconut Lime Verbena": {
        categories: ["Цитрусовые", "Фруктовые"],
        notes: ""
    },

    "Iced Gingersnap": {
        categories: ["Гурмэ"],
        notes: ""
    },

    "Leather": {
        categories: ["Древесные"],
        notes: ""
    },

    "Lily of the Valley": {
        categories: ["Цветочные"],
        notes: ""
    },

    "Love Spell": {
        categories: ["Фруктовые", "Цветочные"],
        notes: ""
    },

    "Mint White Chocolate Ganache": {
        categories: ["Гурмэ"],
        notes: ""
    },

    "Orange Creamsicle": {
        categories: ["Гурмэ", "Цитрусовые", "Фруктовые"],
        notes: ""
    },

    "Patchouli": {
        categories: ["Древесные", "Травяные"],
        notes: ""
    },

    "Pink Sugar Crystals": {
        categories: ["Гурмэ", "Фруктовые"],
        notes: ""
    },

    "Pink Watermelon Lemonade": {
        categories: ["Фруктовые", "Цитрусовые"],
        notes: ""
    },

    "Seaside Plumeria": {
        categories: ["Цветочные", "Свежие"],
        notes: ""
    },

    "Tomato Leaf": {
        categories: ["Свежие", "Травяные"],
        notes: ""
    },

    "Tulip Fields": {
        categories: ["Цветочные"],
        notes: ""
    },

    "Wild Honeysuckle": {
        categories: ["Цветочные"],
        notes: ""
    },
    
    "Almond Macaron": {
    categories: ["Гурмэ"],
    notes: "Корица, мускатный орех, лимонная цедра, амаретто, миндаль, ваниль, сахар."
},

"Lemon Blueberry Crumble": {
    categories: ["Гурмэ", "Фруктовые"],
    notes: "Лимон, черника, молоко, сливочное масло, ваниль."
},

"Neroli and White Jasmine": {
    categories: ["Цветочные"],
    notes: "Зелёные листья, цитрус, петитгрейн, нероли, жасмин, цветок апельсина, пудра, пачули."
},

"Pumpkin Souffle": {
    categories: ["Гурмэ"],
    notes: "Кардамон, тыква, сахар, корица, выпечка, сливочное масло, сливки, ваниль."
},

    "Very Vanilla": {
        categories: ["Гурмэ"],
        notes: "Сливочный крем, бисквит, ваниль, бурбон, сахар."
    },

    "Coffee Shop": {
        categories: ["Гурмэ"],
        notes: "Кофе, карамель, сахар, ваниль, молоко."
    },

    "Warm Croissant": {
        categories: ["Гурмэ"],
        notes: "Мёд, лимон, сливочное масло, орехи, карамель."
    },

    "Rose Petals": {
        categories: ["Цветочные"],
        notes: "Зелёные листья, роза, гвоздика, иланг-иланг, ландыш, пудра, перец."
    },

    "Wisteria Vines": {
        categories: ["Цветочные"],
        notes: "Фиалка, лимон, фрезия, сирень, глициния, мускус."
    },

    "Lavender": {
        categories: ["Цветочные", "Травяные"],
        notes: "Цитрус, бергамот, лаванда, эвкалипт, пудра, кедр."
    },

    "Clean Cotton": {
        categories: ["Свежие"],
        notes: "Лимон, цветок хлопка, лён, сандал, пудра, фиалка."
    },

    "Blood Orange": {
        categories: ["Цитрусовые"],
        notes: "Грейпфрут, апельсин, лимон, мандарин, гранат, ветивер, кедр."
    },

    "Macintosh Apple": {
        categories: ["Фруктовые"],
        notes: "Зелёные листья, груша, яблоко, ваниль, кедр."
    },

    "Santal and Coconut": {
        categories: ["Древесные", "Гурмэ"],
        notes: "Кокосовое молоко, сандал, кедр, бобы тонка, амирис."
    },

    "Smoked Oud": {
        categories: ["Древесные"],
        notes: "Ладан, мята, дым, уд, мирра, амбра, мускус, кожа."
    }
};

// Создание базы ароматов

const scents = scentNames.map((name, index) => ({
    id: index + 1,
    name: name,
    categories: scentDetails[name]?.categories || [],
    notes: scentDetails[name]?.notes || ""
}));

document.addEventListener("DOMContentLoaded", () => {

    // ===================================
    // Список ароматов в каталоге свечей
    // ===================================

    const scentSelect = document.getElementById("scentSelect");

    if (scentSelect) {

        scentSelect.innerHTML = scents.map(scent => `
            <option value="${scent.name}">
                ${scent.name}
            </option>
        `).join("");

        const params = new URLSearchParams(window.location.search);
        const chosenScent = params.get("scent");

        if (scentNames.includes(chosenScent)) {
            scentSelect.value = chosenScent;
        }
    }

    // ===================================
    // Страница ароматов
    // ===================================

    const grid = document.getElementById("scentGrid");
    const search = document.getElementById("scentSearch");
    const count = document.getElementById("scentCount");

    if (!grid || !search || !count) return;

    let activeCategory = "all";

    // Отображение карточек

    function renderScents() {

        const query = search.value.toLowerCase().trim();

        const filtered = scents.filter(scent => {

            const matchesSearch =
    scent.name.toLowerCase().includes(query) ||
    scent.notes.toLowerCase().includes(query) ||
    scent.categories.join(" ")
        .toLowerCase().includes(query);

            const matchesCategory =
                activeCategory === "all" ||
                scent.categories.includes(activeCategory);

            return matchesSearch && matchesCategory;
        });

        // Счётчик ароматов

        count.textContent =
            `Найдено ароматов: ${filtered.length} из ${scents.length}`;

        // Создание карточек

        grid.innerHTML = filtered.map(scent => `

            <article class="scent-card"
                     data-category="${scent.categories[0] || 'other'}">

                <span class="scent-number">
                    ${String(scent.id).padStart(2, "0")}
                </span>

                <span class="scent-category">
                    ${scent.categories.join(" · ") || "HONŌ COLLECTION"}
                </span>

                <h3>${scent.name}</h3>

                <p class="scent-notes">
                    ${scent.notes || "Подробное описание уточняется."}
                </p>

                <a class="scent-link"
                   href="catalog.html?scent=${encodeURIComponent(scent.name)}#constructor">
                    Выбрать аромат →
                </a>

            </article>

        `).join("");

        // Если ничего не найдено

        if (filtered.length === 0) {
            grid.innerHTML = `
                <p class="empty-scents">
                    Ароматы не найдены.
                    Попробуйте изменить параметры поиска.
                </p>
            `;
        }
    }

    // Поиск ароматов

    search.addEventListener("input", renderScents);

    // Фильтрация по категориям

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".filter-btn")
                .forEach(item => {
                    item.classList.remove("active");
                });

            button.classList.add("active");

            activeCategory = button.dataset.category;

            renderScents();
        });
    });

    // Первоначальная загрузка

    renderScents();

});
