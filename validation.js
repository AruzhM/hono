document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("partnerForm");

    if (!form) return;

    const company = document.getElementById("companyName");
    const name = document.getElementById("contactName");
    const phone = document.getElementById("contactPhone");
    const comment = document.getElementById("partnerComment");
    const counter = document.getElementById("commentCounter");
    const result = document.getElementById("partnerResult");

    // Отображение ошибки

    function showError(input, errorId, message) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        input.setAttribute("aria-invalid", "true");

        document.getElementById(errorId).textContent = message;

        return false;
    }

    // Успешная проверка

    function showSuccess(input, errorId) {
        input.classList.remove("invalid");
        input.classList.add("valid");
        input.setAttribute("aria-invalid", "false");

        document.getElementById(errorId).textContent = "";

        return true;
    }

    // Проверка компании

    function validateCompany() {
        if (company.value.trim().length < 2) {
            return showError(
                company,
                "companyError",
                "Введите название компании."
            );
        }

        return showSuccess(company, "companyError");
    }

    // Проверка имени

    function validateName() {
        const value = name.value.trim();

        if (value.length < 2) {
            return showError(
                name,
                "nameError",
                "Введите минимум 2 символа."
            );
        }

        if (!/^[\p{L}\p{M}\s'’-]+$/u.test(value)
            || !/\p{L}/u.test(value)) {
            return showError(
                name,
                "nameError",
                "Введите корректное имя."
            );
        }

        return showSuccess(name, "nameError");
    }

    // Проверка телефона

    function validatePhone() {
        const value = phone.value.replace(/[\s()-]/g, "");
        const phonePattern = /^(?:\+7|8)\d{10}$/;

        if (!phonePattern.test(value)) {
            return showError(
                phone,
                "phoneError",
                "Введите корректный номер телефона."
            );
        }

        return showSuccess(phone, "phoneError");
    }

    // Проверка количества свечей

    function validateQuantity() {

        const inputs = [
            document.getElementById("waveQty"),
            document.getElementById("flutedQty"),
            document.getElementById("squareQty")
        ];

        const quantities = inputs.map(
            input => Number(input.value)
        );

        if (inputs.some(input =>
            input.value.trim() === "" ||
            !input.validity.valid
        ) || quantities.some(qty =>
            !Number.isInteger(qty) || qty < 0
        )) {
            return "Введите корректное количество свечей.";
        }

        const total = quantities.reduce(
            (sum, qty) => sum + qty, 0
        );

        if (total < 10) {
            return `Минимальный оптовый заказ — 10 свечей. Добавьте ещё ${10 - total} шт.`;
        }

        return "";
    }

    // Проверка после выхода из поля

    company.addEventListener("blur", validateCompany);
    name.addEventListener("blur", validateName);
    phone.addEventListener("blur", validatePhone);

    // Проверка во время ввода

    company.addEventListener("input", validateCompany);
    name.addEventListener("input", validateName);
    phone.addEventListener("input", validatePhone);

    // Счётчик символов

    function updateCounter() {
        counter.textContent =
            comment.value.length + " / 500";
    }

    comment.addEventListener("input", updateCounter);

    updateCounter();

    // Проверка перед отправкой

    form.addEventListener("submit", event => {

        const companyValid = validateCompany();
        const nameValid = validateName();
        const phoneValid = validatePhone();
        const quantityError = validateQuantity();

        if (quantityError) {

            event.preventDefault();
            event.stopImmediatePropagation();

            result.textContent = quantityError;
            result.style.color = "#a65d52";

            return;
        }

        if (!companyValid || !nameValid || !phoneValid) {

            event.preventDefault();
            event.stopImmediatePropagation();

            result.textContent =
                "Пожалуйста, проверьте заполнение полей.";

            result.style.color = "#a65d52";

            form.querySelector(".invalid")?.focus();

            return;
        }

        result.textContent = "";
        result.style.color = "";

    }, true);

});