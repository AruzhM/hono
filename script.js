document.addEventListener("DOMContentLoaded", () => {

    const whatsappNumber = "77024891545";

    const products = {
        wave: {
        name: "Wave",
        description: "Стакан с волнистым краем",
        size: "Ø 5,5 × 3,7 см",
        prices: {
            without: 1190,
            with: 1700
        },
        image: "assets/images/waves.webp",
        available: true
        },

        fluted: {
        name: "Fluted",
        description: "Рифлёный стакан",
        size: "Ø 5,5 × 3,7 см",
        prices: {
            without: 1050,
            with: 1500
        },
        image: "assets/images/fluted.webp",
        available: false
        },

        square: {
        name: "Square",
        description: "Квадратный стакан",
        size: "Ø 5 × 3,5 см",
        prices: {
            without: 980,
            with: 1400
        },
        image: "assets/images/square.webp",
        available: false
        }
    };

    const packagingAvailable = false;

    let selectedModel = "wave";
    let quantity = 1;

    const selectedImage = document.getElementById("selectedImage");

    if (!selectedImage) return;

    const modelSize = document.getElementById("modelSize");
    const modelDescription = document.getElementById("modelDescription");
    const stockStatus = document.getElementById("stockStatus");
    const unitPrice = document.getElementById("unitPrice");
    const totalPrice = document.getElementById("totalPrice");
    const quantityText = document.getElementById("quantity");
    const scentSelect = document.getElementById("scentSelect");
    const orderBtn = document.getElementById("orderBtn");
    const orderMessage = document.getElementById("orderMessage");

    const packaging = document.getElementById("retailPackaging");
    const packagingNote = document.getElementById("packagingNote");

    // Форматирование цены

    function formatPrice(price) {
        return price.toLocaleString("ru-RU") + " ₸";
    }

    // Цена выбранной комплектации

    function getUnitPrice() {
        return products[selectedModel].prices[packaging.value];
    }

    // Проверка наличия заказа

    function isAvailable() {

        const product = products[selectedModel];

        return product.available &&
            (packaging.value === "without" || packagingAvailable);
    }

    // Обновление информации о товаре

    function updateProduct() {

        const product = products[selectedModel];

        selectedImage.src = product.image;
        selectedImage.alt = product.description;

        modelName.textContent = product.name;
        modelDescription.textContent = product.description;
        modelSize.textContent = product.size;

        stockStatus.textContent = product.available
            ? "В наличии"
            : "Скоро в наличии";

        stockStatus.classList.toggle(
            "soon",
            !product.available
        );

        updateTotal();
    }

    // Расчёт стоимости

    function updateTotal() {

        const price = getUnitPrice();

        quantityText.textContent = quantity;

        unitPrice.textContent = formatPrice(price);

        totalPrice.textContent = formatPrice(
            price * quantity
        );

        packagingNote.hidden =
            packaging.value !== "with" || packagingAvailable;

        orderBtn.textContent = isAvailable()
            ? "Заказать в WhatsApp →"
            : "Узнать о поступлении →";

        orderMessage.textContent = "";
    }

    // Выбор модели

    document.querySelectorAll(".model-option")
        .forEach(button => {

            button.addEventListener("click", () => {

                document.querySelectorAll(".model-option")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

                selectedModel = button.dataset.model;

                updateProduct();
            });
        });

    // Выбор упаковки

    packaging.addEventListener("change", updateTotal);

    // Увеличение количества

    document.getElementById("plusBtn")
        .addEventListener("click", () => {

            quantity++;
            updateTotal();
        });

    // Уменьшение количества

    document.getElementById("minusBtn")
        .addEventListener("click", () => {

            if (quantity > 1) {
                quantity--;
                updateTotal();
            }
        });

    // Выбор аромата

    scentSelect.addEventListener("change", () => {
        orderMessage.textContent = "";
    });

    // Формирование заказа для WhatsApp

    orderBtn.addEventListener("click", event => {

        event.preventDefault();

        const product = products[selectedModel];

        if (!scentSelect.value) {

            orderMessage.textContent =
                "Пожалуйста, выберите аромат.";

            return;
        }

        const price = getUnitPrice();
        const total = price * quantity;
        const available = isAvailable();

        const packagingName = packaging.value === "with"
            ? "Подарочная коробка"
            : "Без коробки";

        const message = [

            available
                ? "Здравствуйте! Хочу заказать ароматические свечи HONŌ."
                : "Здравствуйте! Хочу узнать о поступлении продукции HONŌ.",

            "",

            "Модель: " + product.name,
            "Форма: " + product.description,
            "Аромат: " + scentSelect.value,
            "Упаковка: " + packagingName,
            "Количество: " + quantity + " шт.",
            "Цена за штуку: " + formatPrice(price),
            "Стоимость: " + formatPrice(total),

            "",

            available
                ? "Подскажите, пожалуйста, наличие, условия оплаты и доставки."
                : "Подскажите, пожалуйста, когда выбранная комплектация появится в наличии."

        ].join("\n");

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        orderMessage.textContent =
            "Переходим в WhatsApp...";

        window.location.href = whatsappURL;
    });

    updateProduct();

});