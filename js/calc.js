// calc.js: all calculations and text formats. Nothing here changes the page or the data.

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

/* ---------- Totals ---------- */

// Adding decimals can give 0.30000000000000004, so results are rounded to kuruş
function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

// period is a month ("2026-12") or a year ("2026"), because dates start with both
function getTransactionsIn(transactions, period) {
  return transactions.filter(function (transaction) {
    return transaction.date.startsWith(period + "-");
  });
}

function sumByType(transactions, type) {
  let total = 0;
  transactions.forEach(function (transaction) {
    if (transaction.type === type) {
      total += transaction.amount;
    }
  });
  return roundMoney(total);
}

function getTotals(transactions) {
  const income = sumByType(transactions, "income");
  const expenses = sumByType(transactions, "expense");
  return {
    income: income,
    expenses: expenses,
    net: roundMoney(income - expenses)
  };
}

// Returns only categories with expenses, highest first
function getCategoryTotals(transactions) {
  const allExpenses = sumByType(transactions, "expense");
  const categories = [];
  EXPENSE_CATEGORIES.forEach(function (name) {
    const inCategory = transactions.filter(function (transaction) {
      return transaction.category === name;
    });
    const total = sumByType(inCategory, "expense");
    if (total > 0) {
      categories.push({ name: name, total: total, percent: total / allExpenses * 100 });
    }
  });
  return categories.sort(function (a, b) {
    return b.total - a.total;
  });
}

/* ---------- Budget ---------- */

function getBudgetStatus(spent, limit) {
  const percent = spent / limit * 100;
  const remaining = roundMoney(limit - spent);
  if (percent > 100) {
    return { level: "over", percent: 100, remaining: remaining, text: "Over budget by " + formatMoney(-remaining) };
  }
  if (percent >= 80) {
    return { level: "warning", percent: percent, remaining: remaining, text: "Only " + formatMoney(remaining) + " left" };
  }
  return { level: "ok", percent: percent, remaining: remaining, text: formatMoney(remaining) + " left" };
}

/* ---------- Year report ---------- */

function getYearReport(transactions, year) {
  const inYear = getTransactionsIn(transactions, year);
  const months = [];
  let activeMonths = 0;
  let highest = null;

  for (let number = 1; number <= 12; number++) {
    const month = year + "-" + padTwo(number);
    const inMonth = getTransactionsIn(inYear, month);
    const totals = getTotals(inMonth);
    months.push({ month: month, totals: totals });

    if (inMonth.length > 0) {
      activeMonths++;
    }
    if (totals.expenses > 0 && (highest === null || totals.expenses > highest.totals.expenses)) {
      highest = months[months.length - 1];
    }
  }

  const yearTotals = getTotals(inYear);
  return {
    months: months,
    totals: yearTotals,
    average: activeMonths === 0 ? 0 : Math.round(yearTotals.expenses / activeMonths),
    highestMonth: highest === null ? null : highest.month,
    categories: getCategoryTotals(inYear)
  };
}

/* ---------- Dates ---------- */

function padTwo(number) {
  return String(number).padStart(2, "0");
}

function getToday() {
  const now = new Date();
  return now.getFullYear() + "-" + padTwo(now.getMonth() + 1) + "-" + padTwo(now.getDate());
}

// shiftMonth("2026-12", 1) gives "2027-01"
function shiftMonth(month, step) {
  const parts = month.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1 + step, 1);
  return date.getFullYear() + "-" + padTwo(date.getMonth() + 1);
}

/* ---------- Formats ---------- */

// 1200 gives ₺1.200 and 85.5 gives ₺85,50
function formatMoney(amount) {
  const decimals = Number.isInteger(amount) ? 0 : 2;
  const text = Math.abs(amount).toLocaleString("tr-TR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  return (amount < 0 ? "−₺" : "₺") + text;
}

function formatSignedAmount(transaction) {
  const sign = transaction.type === "income" ? "+" : "−";
  return sign + formatMoney(transaction.amount);
}

// "2026-12" gives "December 2026"
function formatMonth(month) {
  return getMonthName(month) + " " + month.slice(0, 4);
}

function getMonthName(month) {
  return MONTH_NAMES[Number(month.slice(5, 7)) - 1];
}

function getShortMonthName(month) {
  return getMonthName(month).slice(0, 3);
}

// "2026-12-05" gives "5 Dec 2026"
function formatDate(date) {
  return Number(date.slice(8)) + " " + getShortMonthName(date) + " " + date.slice(0, 4);
}

// formatCount(1, "result") gives "1 result", formatCount(2, "result") gives "2 results"
function formatCount(count, word) {
  return count + " " + word + (count === 1 ? "" : "s");
}

/* ---------- Text input ---------- */

// Accepts 85.50 and 85,50. Anything else gives NaN, including 1.200,
// because it could mean either 1200 or 1.2.
function parseAmount(text) {
  const trimmed = text.trim();
  if (!/^\d+([.,]\d{1,2})?$/.test(trimmed)) {
    return NaN;
  }
  return Number(trimmed.replace(",", "."));
}

// Makes IŞIK, ışık and isik the same text, so search finds all of them
function normalizeText(text) {
  const turkish = "ışğüöçâîû";
  const plain = "isguocaiu";
  let result = text.toLocaleLowerCase("tr-TR");
  for (let i = 0; i < turkish.length; i++) {
    result = result.replaceAll(turkish[i], plain[i]);
  }
  return result;
}
