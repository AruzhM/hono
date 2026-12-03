document.addEventListener("DOMContentLoaded", () => {

    const priceList = {

        without: {
            retail: [1190, 1050, 980],
            tier10: [1070, 950, 880],
            tier20: [1010, 890, 830],
            tier30: [950, 840, 780]
        },

        with: {
            retail: [1700, 1500, 1400],
            tier10: [1530, 1350, 1260],
            tier20: [1450, 1280, 1190],
            tier30: [1360, 1200, 1120]
        }

    };

    const waveQty = document.getElementById("waveQty");
    const flutedQty = document.getElementById("flutedQty");
    const squareQty = document.getElementById("squareQty");
    const packaging = document.getElementById("packaging");

    function formatPrice(price) {
        return price.toLocaleString("ru-RU") + " ₸";
    }

    function getQuantity(input) {
        return Math.max(0, Math.floor(Number(input.value) || 0));
    }

    function calculateWholesale() {

        const wave = getQuantity(waveQty);
        const fluted = getQuantity(flutedQty);
        const square = getQuantity(squareQty);

        const quantity = wave + fluted + square;

        let tier = "retail";
        let discount = 0;

        if (quantity >= 30) {
            tier = "tier30";
            discount = 20;

        } else if (quantity >= 20) {
            tier = "tier20";
            discount = 15;

        } else if (quantity >= 10) {
            tier = "tier10";
            discount = 10;
        }

        const prices = priceList[packaging.value][tier];

        const total =
            wave * prices[0] +
            fluted * prices[1] +
            square * prices[2];

        document.getElementById("wavePrice").textContent =
            formatPrice(prices[0]) + " / шт.";

        document.getElementById("flutedPrice").textContent =
            formatPrice(prices[1]) + " / шт.";

        document.getElementById("squarePrice").textContent =
            formatPrice(prices[2]) + " / шт.";

        document.getElementById("wholesaleQty").textContent =
            quantity + " шт.";

        document.getElementById("wholesaleDiscount").textContent =
            discount + "%";

        document.getElementById("wholesaleTotal").textContent =
            formatPrice(total);

        const messages = [];

        if (quantity < 10) {
            messages.push(
                "Добавьте ещё " + (10 - quantity) +
                " шт. для получения оптовой цены."
            );
        }

        if (fluted > 0 || square > 0) {
            messages.push(
                "Некоторые модели скоро в наличии."
            );
        }

        if (packaging.value === "with") {
            messages.push(
                "Подарочная коробка скоро в наличии."
            );
        }

        messages.push("Наличие партии уточняется.");

        document.getElementById("wholesaleStatus").textContent =
            messages.join(" ");

        return {
            wave,
            fluted,
            square,
            quantity,
            discount,
            total
        };
    }

    // Автоматический пересчёт

    [waveQty, flutedQty, squareQty].forEach(input => {

        input.addEventListener("input", calculateWholesale);

        input.addEventListener("change", () => {
            input.value = getQuantity(input);
            calculateWholesale();
        });

    });

    packaging.addEventListener("change", calculateWholesale);

    // Формирование заявки

    document.getElementById("partnerForm")
        .addEventListener("submit", event => {

            event.preventDefault();

            const order = calculateWholesale();

            const result =
                document.getElementById("partnerResult");

            if (order.quantity < 10) {
                result.textContent =
                    "Для оптовой заявки выберите минимум 10 свечей.";
                return;
            }

            const company =
                document.getElementById("companyName").value;

            const name =
                document.getElementById("contactName").value;

            const phone =
                document.getElementById("contactPhone").value;

            const comment =
                document.getElementById("partnerComment").value;

            const message = [
                "Заявка на сотрудничество с HONŌ",
                "",
                "Компания: " + company,
                "Имя: " + name,
                "Телефон: " + phone,
                "",
                "Wave: " + order.wave + " шт.",
                "Fluted: " + order.fluted + " шт.",
                "Square: " + order.square + " шт.",
                "Всего: " + order.quantity + " шт.",
                "Упаковка: " +
                    (packaging.value === "with"
                        ? "Подарочная коробка"
                        : "Без коробки"),
                "Ступень скидки: " + order.discount + "%",
                "Стоимость: " + formatPrice(order.total),
                "Комментарий: " + comment
            ].join("\n");

            const whatsappNumber = "77024891545";

    const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    result.textContent =
    "Заявка сформирована. Переходим в WhatsApp...";

    window.location.href = whatsappURL;

        });

    calculateWholesale();

});
