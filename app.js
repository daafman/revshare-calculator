
// ========================================
// Telegram Mini App
// ========================================

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}


// ========================================
// Начальные параметры
// ========================================

const DEFAULT_VALUES = {
    subscribers: 2000,
    conversion: 10,
    clientLoss: 300,
    revshare: 25
};


// ========================================
// Элементы интерфейса
// ========================================

const elements = {

    // Поля ввода

    subscribers: document.getElementById("subscribers"),

    conversion: document.getElementById("conversion"),

    clientLoss: document.getElementById("clientLoss"),

    revshare: document.getElementById("revshare"),

    // Значения ползунков

    conversionValue: document.getElementById("conversionValue"),

    revshareValue: document.getElementById("revshareValue"),

    // Статистика

    partnerIncome: document.getElementById("partnerIncome"),

    totalSubscribers: document.getElementById("totalSubscribers"),

    activeClients: document.getElementById("activeClients"),

    totalLoss: document.getElementById("totalLoss"),

    incomePerClient: document.getElementById("incomePerClient"),

    // Диаграмма

    partnerBar: document.getElementById("partnerBar"),

    companyBar: document.getElementById("companyBar"),

    partnerLegend: document.getElementById("partnerLegend"),

    companyLegend: document.getElementById("companyLegend"),

    // Дополнительные элементы

    formula: document.getElementById("formula"),

    resetButton: document.getElementById("resetButton")
};


// ========================================
// Форматирование чисел
// ========================================

function formatNumber(value) {

    return new Intl.NumberFormat("ru-RU", {
        maximumFractionDigits: 0
    }).format(value);

}


function formatCurrency(value) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(value);

}


// ========================================
// Проверка числовых значений
// ========================================

function getNumber(input, min = 0, max = Infinity) {

    const value = Number(input.value);

    if (!Number.isFinite(value)) {
        return min;
    }

    return Math.min(max, Math.max(min, value));

}


// ========================================
// Основная функция расчёта
// ========================================

function calculate() {

    // Получаем параметры

    const subscribers = Math.floor(
        getNumber(elements.subscribers, 0, 1000000000)
    );

    const conversion = getNumber(
        elements.conversion, 0, 100
    );

    const clientLoss = getNumber(
        elements.clientLoss, 0, 100000000
    );

    const revshare = getNumber(
        elements.revshare, 15, 50
    );


    // Количество активных клиентов

    const activeClients = Math.floor(
        subscribers * conversion / 100
    );


    // Суммарные проигрыши

    const totalLoss = activeClients * clientLoss;


    // Доход партнёра

    const partnerIncome = totalLoss * revshare / 100;


    // Расчётная доля компании до вычетов

    const companyIncome = totalLoss - partnerIncome;


    // Доход партнёра с одного клиента

    const incomePerClient = clientLoss * revshare / 100;


    // Обновляем значения ползунков

    elements.conversionValue.textContent =
        `${conversion}%`;

    elements.revshareValue.textContent =
        `${revshare}%`;


    // Обновляем основной показатель

    elements.partnerIncome.textContent =
        formatCurrency(partnerIncome);


    // Обновляем статистику

    elements.totalSubscribers.textContent =
        formatNumber(subscribers);

    elements.activeClients.textContent =
        formatNumber(activeClients);

    elements.totalLoss.textContent =
        formatCurrency(totalLoss);

    elements.incomePerClient.textContent =
        formatCurrency(incomePerClient);


    // Обновляем диаграмму

    elements.partnerBar.style.width =
        totalLoss > 0 ? `${revshare}%` : "0%";

    elements.companyBar.style.width =
        totalLoss > 0 ? `${100 - revshare}%` : "0%";


    // Обновляем подписи диаграммы

    elements.partnerLegend.textContent =
        `Партнёр — ${formatCurrency(partnerIncome)}`;

    elements.companyLegend.textContent =
        `Компания — ${formatCurrency(companyIncome)}`;


    // Обновляем итоговую формулу

    elements.formula.textContent =
        `${formatNumber(activeClients)} × ` +
        `${formatCurrency(clientLoss)} × ` +
        `${revshare}% = ` +
        `${formatCurrency(partnerIncome)}`;

}


// ========================================
// Сброс параметров
// ========================================

function resetCalculator() {

    elements.subscribers.value =
        DEFAULT_VALUES.subscribers;

    elements.conversion.value =
        DEFAULT_VALUES.conversion;

    elements.clientLoss.value =
        DEFAULT_VALUES.clientLoss;

    elements.revshare.value =
        DEFAULT_VALUES.revshare;

    calculate();

    tg?.HapticFeedback?.impactOccurred("light");

}


// ========================================
// Обработчики событий
// ========================================

const inputs = [
    elements.subscribers,
    elements.conversion,
    elements.clientLoss,
    elements.revshare
];

inputs.forEach(input => {

    input.addEventListener("input", calculate);

});


// Нормализация числовых полей после ввода

elements.subscribers.addEventListener("change", () => {

    elements.subscribers.value = Math.floor(
        getNumber(elements.subscribers, 0, 1000000000)
    );

    calculate();

});

elements.clientLoss.addEventListener("change", () => {

    elements.clientLoss.value = getNumber(
        elements.clientLoss, 0, 100000000
    ).toFixed(2);

    calculate();

});


// Кнопка сброса

elements.resetButton.addEventListener(
    "click",
    resetCalculator
);


// Тактильная обратная связь Telegram

[elements.conversion, elements.revshare].forEach(slider => {

    slider.addEventListener("change", () => {

        tg?.HapticFeedback?.selectionChanged();

    });

});


// ========================================
// Первый запуск
// ========================================

calculate();
