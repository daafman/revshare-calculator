
"use strict";

// ========================================
// RevShare Calculator — v2.0.0
// ========================================

const APP_VERSION = "2.0.0";

const tg = window.Telegram?.WebApp;

const isTelegram = Boolean(
    tg && (
        tg.initData ||
        (tg.platform && tg.platform !== "unknown")
    )
);

// ========================================
// Default values
// ========================================

const DEFAULT_VALUES = Object.freeze({
    subscribers: 2000,
    conversion: 10,
    clientLoss: 300,
    revshare: 25
});

// ========================================
// DOM elements
// ========================================

const elements = {

    subscribers: document.getElementById("subscribers"),

    conversion: document.getElementById("conversion"),

    clientLoss: document.getElementById("clientLoss"),

    revshare: document.getElementById("revshare"),

    conversionValue: document.getElementById("conversionValue"),

    revshareValue: document.getElementById("revshareValue"),

    partnerIncome: document.getElementById("partnerIncome"),

    totalSubscribers: document.getElementById("totalSubscribers"),

    activeClients: document.getElementById("activeClients"),

    totalLoss: document.getElementById("totalLoss"),

    incomePerClient: document.getElementById("incomePerClient"),

    partnerBar: document.getElementById("partnerBar"),

    companyBar: document.getElementById("companyBar"),

    distributionBar: document.getElementById("distributionBar"),

    partnerLegend: document.getElementById("partnerLegend"),

    companyLegend: document.getElementById("companyLegend"),

    formula: document.getElementById("formula"),

    resetButton: document.getElementById("resetButton"),

    registrationButton: document.getElementById("registrationButton"),

    managerButton: document.getElementById("managerButton")
};

// ========================================
// Telegram API
// ========================================

function telegramCall(callback) {

    if (!isTelegram) {
        return false;
    }

    try {
        callback();
        return true;
    } catch (error) {
        console.warn("Telegram API:", error);
        return false;
    }
}

// ========================================
// Theme
// ========================================

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

function applyTheme() {

    const theme = isTelegram
        ? (tg.colorScheme === "dark" ? "dark" : "light")
        : (systemTheme.matches ? "dark" : "light");

    document.documentElement.dataset.theme = theme;

    const background = theme === "dark"
        ? "#081c36"
        : "#edf4fa";

    if (isTelegram) {

        if (tg.isVersionAtLeast?.("6.1")) {

            telegramCall(() => {
                tg.setBackgroundColor(background);
            });
        }

        if (tg.isVersionAtLeast?.("6.9")) {

            telegramCall(() => {
                tg.setHeaderColor(background);
            });
        }

        if (tg.isVersionAtLeast?.("7.10")) {

            telegramCall(() => {
                tg.setBottomBarColor(background);
            });
        }
    }
}

function initializeTelegram() {

    applyTheme();

    if (isTelegram) {

        telegramCall(() => {
            tg.ready();
            tg.expand();
        });

        telegramCall(() => {
            tg.onEvent("themeChanged", applyTheme);
        });

    } else {

        if (systemTheme.addEventListener) {

            systemTheme.addEventListener(
                "change",
                applyTheme
            );

        } else if (systemTheme.addListener) {

            systemTheme.addListener(applyTheme);
        }
    }
}

// ========================================
// Number formatting
// ========================================

const numberFormatter = new Intl.NumberFormat(
    "ru-RU",
    {
        maximumFractionDigits: 0
    }
);

const currencyFormatter = new Intl.NumberFormat(
    "en-US",
    {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }
);

function formatNumber(value) {
    return numberFormatter.format(value);
}

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

// ========================================
// Validation
// ========================================

function getNumber(input, min = 0, max = Infinity) {

    const value = Number(input.value);

    if (!Number.isFinite(value)) {
        return min;
    }

    return Math.min(
        max,
        Math.max(min, value)
    );
}

// ========================================
// Slider progress
// ========================================

function updateSlider(slider) {

    const min = Number(slider.min);
    const max = Number(slider.max);
    const value = Number(slider.value);

    const progress = max > min
        ? ((value - min) / (max - min)) * 100
        : 0;

    slider.style.setProperty(
        "--progress",
        `${progress}%`
    );
}

// ========================================
// Calculation
// ========================================

function calculate() {

    const subscribers = Math.floor(
        getNumber(
            elements.subscribers,
            0,
            1000000000
        )
    );

    const conversion = getNumber(
        elements.conversion,
        0,
        100
    );

    const clientLoss = getNumber(
        elements.clientLoss,
        0,
        100000000
    );

    const revshare = getNumber(
        elements.revshare,
        15,
        50
    );

    const activeClients = Math.floor(
        subscribers * conversion / 100
    );

    const totalLoss = activeClients * clientLoss;

    const partnerIncome = totalLoss * revshare / 100;

    const companyIncome = totalLoss - partnerIncome;

    const incomePerClient = clientLoss * revshare / 100;

    // Slider values

    elements.conversionValue.textContent =
        `${conversion}%`;

    elements.revshareValue.textContent =
        `${revshare}%`;

    updateSlider(elements.conversion);
    updateSlider(elements.revshare);

    // Main result

    elements.partnerIncome.textContent =
        formatCurrency(partnerIncome);

    // Statistics

    elements.totalSubscribers.textContent =
        formatNumber(subscribers);

    elements.activeClients.textContent =
        formatNumber(activeClients);

    elements.totalLoss.textContent =
        formatCurrency(totalLoss);

    elements.incomePerClient.textContent =
        formatCurrency(incomePerClient);

    // Distribution

    elements.partnerBar.style.width =
        totalLoss > 0 ? `${revshare}%` : "0%";

    elements.companyBar.style.width =
        totalLoss > 0 ? `${100 - revshare}%` : "0%";

    elements.partnerLegend.textContent =
        formatCurrency(partnerIncome);

    elements.companyLegend.textContent =
        formatCurrency(companyIncome);

    elements.distributionBar.setAttribute(
        "aria-label",
        `Партнёр: ${formatCurrency(partnerIncome)}. ` +
        `Компания: ${formatCurrency(companyIncome)}.`
    );

    // Formula

    elements.formula.textContent =
        `${formatNumber(activeClients)} × ` +
        `${formatCurrency(clientLoss)} × ` +
        `${revshare}% = ` +
        `${formatCurrency(partnerIncome)}`;
}

// ========================================
// Reset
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

    telegramCall(() => {
        tg.HapticFeedback?.impactOccurred("light");
    });
}

// ========================================
// Input events
// ========================================

const inputs = [
    elements.subscribers,
    elements.conversion,
    elements.clientLoss,
    elements.revshare
];

inputs.forEach(input => {

    input.addEventListener(
        "input",
        calculate
    );
});

// Normalize subscribers

elements.subscribers.addEventListener(
    "change",
    () => {

        elements.subscribers.value = Math.floor(
            getNumber(
                elements.subscribers,
                0,
                1000000000
            )
        );

        calculate();
    }
);

// Normalize client loss

elements.clientLoss.addEventListener(
    "change",
    () => {

        elements.clientLoss.value = getNumber(
            elements.clientLoss,
            0,
            100000000
        ).toFixed(2);

        calculate();
    }
);

// Reset button

elements.resetButton.addEventListener(
    "click",
    resetCalculator
);

// Telegram haptic feedback

[
    elements.conversion,
    elements.revshare
].forEach(slider => {

    slider.addEventListener(
        "change",
        () => {

            telegramCall(() => {
                tg.HapticFeedback?.selectionChanged();
            });
        }
    );
});

// ========================================
// External links
// ========================================

elements.registrationButton.addEventListener(
    "click",
    event => {

        if (!isTelegram) {
            return;
        }

        if (typeof tg.openLink === "function") {

            const opened = telegramCall(() => {

                tg.openLink(
                    elements.registrationButton.href
                );
            });

            if (opened) {
                event.preventDefault();
            }
        }
    }
);

elements.managerButton.addEventListener(
    "click",
    event => {

        if (!isTelegram) {
            return;
        }

        if (typeof tg.openTelegramLink === "function") {

            const opened = telegramCall(() => {

                tg.openTelegramLink(
                    elements.managerButton.href
                );
            });

            if (opened) {
                event.preventDefault();
            }
        }
    }
);

// ========================================
// Initialization
// ========================================

initializeTelegram();

calculate();

console.info(
    `RevShare Calculator v${APP_VERSION}`
);
