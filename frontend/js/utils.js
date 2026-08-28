// ================================
// CURRENCY FORMATTING
// ================================

const formatCurrency = (amount) => {
    const numericAmount = Number(amount ?? 0);

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(numericAmount);
};


// ================================
// DATE FORMATTING
// ================================

const formatDate = (dateValue) => {
    if (!dateValue) {
        return "Not available";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Invalid date";
    }

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);
};


// ================================
// STATUS FORMATTING
// ================================

const formatStatus = (status) => {
    return String(status ?? "")
        .toLowerCase()
        .replace(/\b\w/g, (character) => character.toUpperCase());
};


// ================================
// HTML ESCAPING
// ================================

const escapeHtml = (value) => {
    const element = document.createElement("div");

    element.textContent = value ?? "";

    return element.innerHTML;
};


// ================================
// AMOUNT VALIDATION
// ================================

const isValidAmount = (amount) => {
    const numericAmount = Number(amount);

    return Number.isFinite(numericAmount)
        && numericAmount > 0;
};


// ================================
// GET INITIALS
// ================================

const getInitials = (name) => {
    return String(name ?? "")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase();
};
// 