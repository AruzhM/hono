
document.addEventListener("DOMContentLoaded", () => {

    const whatsappNumber = "77024891545";

    const products = {
        wave: {
            name: "Wave",
            description: "Стакан с волнистым краем",
            price: 1190,
            image: "assets/images/waves.jpg",
            available: true
        },

        fluted: {
            name: "Fluted",
            description: "Рифлёный стакан",
            price: 1050,
            image: "assets/images/fluted.jpg",
            available: false
        },

        square: {
            name: "Square",
            description: "Квадратный стакан",
            price: 980,
            image: "assets/images/square.jpg",
            available: false
        }
    };

    let selectedModel = "wave";
    let quantity = 1;

    const selectedImage = document.getElementById("selectedImage");

    if (!selectedImage) return;

    const modelName = document.getElementById("modelName");
    const modelDescription = document.getElementById("modelDescription");
    const stockStatus = document.getElementById("stockStatus");
    const unitPrice = document.getElementById("unitPrice");
    const totalPrice = document.getElementById("totalPrice");
    const quantityText = document.getElementById("quantity");
    const scentSelect = document.getElementById("scentSelect");
    const orderBtn = document.getElementById("orderBtn");
    const orderMessage = document.getElementById("orderMessage");

    function formatPrice(price) {
        return price.toLocaleString("ru-RU") + " ₸";
    }

    // Обновление информации о товаре

    function updateProduct() {

        const product = products[selectedModel];

        selectedImage.src = product.image;
        selectedImage.alt = product.description;

        modelName.textContent = product.name;
        modelDescription.textContent = product.description;

        unitPrice.textContent = formatPrice(product.price);

        stockStatus.textContent = product.available
            ? "В наличии"
            : "Скоро в наличии";

        stockStatus.classList.toggle(
            "soon",
            !product.available
        );

        orderBtn.textContent = product.available
            ? "Заказать в WhatsApp →"
            : "Узнать о поступлении →";

        updateTotal();
    }

    // Расчёт стоимости

    function updateTotal() {

        const product = products[selectedModel];

        quantityText.textContent = quantity;

        totalPrice.textContent = formatPrice(
            product.price * quantity
        );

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

        const total = product.price * quantity;

        const message = [

            product.available
                ? "Здравствуйте! Хочу заказать ароматические свечи HONŌ."
                : "Здравствуйте! Хочу узнать о поступлении свечей HONŌ.",

            "",

            "Модель: " + product.name,
            "Форма: " + product.description,
            "Аромат: " + scentSelect.value,
            "Количество: " + quantity + " шт.",
            "Цена за штуку: " + formatPrice(product.price),
            "Стоимость: " + formatPrice(total),

            "",

            product.available
                ? "Подскажите, пожалуйста, наличие, условия оплаты и доставки."
                : "Подскажите, пожалуйста, когда эта модель появится в наличии."

        ].join("\n");

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        orderMessage.textContent =
            "Переходим в WhatsApp...";

        window.location.href = whatsappURL;
    });

    updateProduct();

});
