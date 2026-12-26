// transactions.js: the transaction list with search, filters, sorting and delete

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");
const filterMonth = document.getElementById("filterMonth");
const sortOrder = document.getElementById("sortOrder");

// Same length as the "leaving" transition in style.css
const ROW_LEAVE_TIME = 200;

/* ---------- Filters ---------- */

// Opens the panel with the given filters. Search and sorting go back to their defaults.
function openTransactions(filters) {
  setTransactionFilters(filters);
  showPanel("transactions");
}

function setTransactionFilters(filters) {
  searchInput.value = "";
  sortOrder.value = "date-desc";
  filterType.value = filters.type;
  renderFilterOptions();
  filterCategory.value = filters.category;
  filterMonth.value = filters.month;
}

function resetTransactionFilters() {
  setTransactionFilters({ type: "all", category: "all", month: "all" });
}

// The months come from the data, so the lists are filled again after every change
function renderFilterOptions() {
  fillSelect(filterCategory, "All categories", getFilterCategories(), function (category) {
    return category;
  });
  fillSelect(filterMonth, "All months", getFilterMonths(), formatMonth);
}

function getFilterCategories() {
  if (filterType.value !== "all") {
    return getCategories(filterType.value);
  }
  // "Other" is in both lists, so the income one is left out
  return EXPENSE_CATEGORIES.concat(INCOME_CATEGORIES.filter(function (category) {
    return !EXPENSE_CATEGORIES.includes(category);
  }));
}

// Every month with a transaction plus the Dashboard month, newest first
function getFilterMonths() {
  const months = [selectedMonth];
  appData.transactions.forEach(function (transaction) {
    const month = transaction.date.slice(0, 7);
    if (!months.includes(month)) {
      months.push(month);
    }
  });
  return months.sort().reverse();
}

// Keeps the current choice if it is still in the list
function fillSelect(select, allText, values, getText) {
  const current = select.value;
  select.replaceChildren(new Option(allText, "all"));
  values.forEach(function (value) {
    select.appendChild(new Option(getText(value), value));
  });
  select.value = values.includes(current) ? current : "all";
}

/* ---------- Find and sort ---------- */

function getVisibleTransactions() {
  const searchText = normalizeText(searchInput.value.trim());
  const found = appData.transactions.filter(function (transaction) {
    return (filterType.value === "all" || transaction.type === filterType.value)
      && (filterCategory.value === "all" || transaction.category === filterCategory.value)
      && (filterMonth.value === "all" || transaction.date.startsWith(filterMonth.value))
      && normalizeText(transaction.description).includes(searchText);
  });
  return sortTransactions(found, sortOrder.value);
}

// order is "date-desc", "date-asc", "amount-desc" or "amount-asc"
function sortTransactions(transactions, order) {
  const field = order.split("-")[0];
  const direction = order.endsWith("asc") ? 1 : -1;
  // Reversed first, so on the same date the last added one comes first
  return transactions.slice().reverse().sort(function (a, b) {
    if (a[field] === b[field]) {
      return 0;
    }
    return a[field] > b[field] ? direction : -direction;
  });
}

/* ---------- Render ---------- */

function renderTransactions() {
  renderFilterOptions();
  const visible = getVisibleTransactions();
  const rows = document.getElementById("transactionRows");
  const hasData = appData.transactions.length > 0;
  const isEmpty = visible.length === 0;

  rows.replaceChildren();
  visible.forEach(function (transaction) {
    rows.appendChild(createTransactionRow(transaction));
  });

  document.getElementById("resultCount").textContent = formatCount(visible.length, "result");
  document.getElementById("transactionCard").hidden = isEmpty;
  document.getElementById("noResults").hidden = !isEmpty;
  document.getElementById("noResultsText").textContent = hasData ? "No transactions found" : "No transactions yet";
  document.getElementById("clearFilters").hidden = !hasData;
}

function createTransactionRow(transaction) {
  const row = createElement("tr", "");
  row.dataset.id = transaction.id;
  row.appendChild(createElement("td", "cell-date muted", formatDate(transaction.date)));
  row.appendChild(createElement("td", "cell-description", transaction.description));
  row.appendChild(createElement("td", "cell-category muted", transaction.category));
  row.appendChild(createElement("td", "cell-amount number amount " + transaction.type, formatSignedAmount(transaction)));

  const actions = createElement("td", "cell-actions");
  actions.appendChild(createRowButton("edit", "Edit", transaction));
  actions.appendChild(createRowButton("delete", "Delete", transaction));
  row.appendChild(actions);
  return row;
}

function createRowButton(action, text, transaction) {
  const button = createElement("button", "button text-button", text);
  button.type = "button";
  button.dataset.action = action;
  button.setAttribute("aria-label", text + " " + transaction.description);
  return button;
}

/* ---------- Delete ---------- */

function deleteTransaction(row) {
  appData.transactions = appData.transactions.filter(function (transaction) {
    return transaction.id !== row.dataset.id;
  });
  saveData();
  showToast("Transaction deleted");
  // The data is already saved. The screen waits until the row has faded out.
  row.classList.add("leaving");
  setTimeout(refreshApp, ROW_LEAVE_TIME);
}

/* ---------- Events ---------- */

document.getElementById("transactionRows").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  const row = button.closest("tr");
  if (button.dataset.action === "edit") {
    openEditForm(row.dataset.id);
  } else {
    askConfirmation("Delete this transaction?", "Delete", function () {
      deleteTransaction(row);
    });
  }
});

searchInput.addEventListener("input", renderTransactions);
document.getElementById("filters").addEventListener("change", renderTransactions);

document.getElementById("clearFilters").addEventListener("click", function () {
  resetTransactionFilters();
  renderTransactions();
});

// Only visible on phones
document.getElementById("filterToggle").addEventListener("click", function (event) {
  const isOpen = document.getElementById("filters").classList.toggle("open");
  event.target.setAttribute("aria-expanded", isOpen);
});
