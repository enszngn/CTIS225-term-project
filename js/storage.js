// storage.js: holds the data, checks it, and saves, loads, exports and imports it

const STORAGE_KEY = "studentBudgetManager";

const EXPENSE_CATEGORIES = [
  "Food", "Transportation", "Housing",
  "Subscriptions", "Education", "Entertainment",
  "Health", "Shopping", "Other"
];
const INCOME_CATEGORIES = ["Scholarship", "Family Support", "Part-time Job", "Other"];

// The single data object that every panel reads from
let appData = { transactions: [], budgets: {} };

function getCategories(type) {
  return type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

/* ---------- Save and load ---------- */

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

function loadData() {
  const savedData = parseData(localStorage.getItem(STORAGE_KEY));
  if (savedData !== null) {
    appData = savedData;
  }
}

/* ---------- Validation ---------- */

// Returns the data object, or null if the text is not valid data
function parseData(text) {
  try {
    const data = JSON.parse(text);
    return isValidData(data) ? data : null;
  } catch (error) {
    // JSON.parse throws an error when the text is not JSON
    return null;
  }
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidData(data) {
  return isPlainObject(data)
    && Array.isArray(data.transactions)
    && data.transactions.every(isValidTransaction)
    && hasUniqueIds(data.transactions)
    && isPlainObject(data.budgets)
    && Object.keys(data.budgets).every(function (month) {
      return isRealDate(month + "-01") && isValidAmount(data.budgets[month]);
    });
}

function isValidTransaction(transaction) {
  return isPlainObject(transaction)
    && typeof transaction.id === "string"
    && transaction.id !== ""
    && (transaction.type === "income" || transaction.type === "expense")
    && isValidAmount(transaction.amount)
    && getCategories(transaction.type).includes(transaction.category)
    && isRealDate(transaction.date)
    && typeof transaction.description === "string"
    && transaction.description.trim() !== "";
}

// Edit and delete find a transaction by its id, so two must never share one
function hasUniqueIds(transactions) {
  const ids = transactions.map(function (transaction) {
    return transaction.id;
  });
  return ids.every(function (id, index) {
    return ids.indexOf(id) === index;
  });
}

function isValidAmount(amount) {
  return Number.isFinite(amount) && amount > 0 && roundMoney(amount) === amount;
}

// JavaScript turns 2026-02-31 into 3 March, so the parts are compared again
function isRealDate(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return false;
  }
  const parts = text.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.getFullYear() === parts[0]
    && date.getMonth() === parts[1] - 1
    && date.getDate() === parts[2];
}

/* ---------- Export and import ---------- */

function exportData() {
  const file = new Blob([JSON.stringify(appData, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "budget-" + getToday() + ".json";
  link.click();
  showToast("Data exported");
}

function importFile(file) {
  const reader = new FileReader();
  reader.addEventListener("load", function () {
    const newData = parseData(reader.result);
    if (newData === null) {
      showImportError("Invalid file");
      return;
    }
    askConfirmation(getImportQuestion(newData), "Replace", function () {
      appData = newData;
      saveData();
      refreshApp();
      showToast("Data imported");
    });
  });
  reader.addEventListener("error", function () {
    showImportError("Invalid file");
  });
  reader.readAsText(file);
}

function getImportQuestion(newData) {
  const question = "Replace " + formatCount(appData.transactions.length, "transaction")
    + " with " + newData.transactions.length;
  return haveSameBudgets(appData.budgets, newData.budgets)
    ? question + "?"
    : question + ", and all budgets?";
}

function haveSameBudgets(first, second) {
  const months = Object.keys(first);
  return months.length === Object.keys(second).length
    && months.every(function (month) {
      return first[month] === second[month];
    });
}

function showImportError(message) {
  document.getElementById("importError").textContent = message;
}
