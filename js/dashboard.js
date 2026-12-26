// dashboard.js: the overview of the selected month, and the category bars shared with Reports

const RECENT_COUNT = 4;

function renderDashboard() {
  const transactions = getTransactionsIn(appData.transactions, selectedMonth);
  const totals = getTotals(transactions);

  document.getElementById("balanceNet").textContent = formatMoney(totals.net);
  document.getElementById("balanceIncome").textContent = "↑ " + formatMoney(totals.income);
  document.getElementById("balanceExpenses").textContent = "↓ " + formatMoney(totals.expenses);

  renderBalanceBudget(totals.expenses);
  renderCategoryBars(document.getElementById("dashboardCategories"), getCategoryTotals(transactions), true);
  renderRecent(transactions);
}

function renderBalanceBudget(spent) {
  const limit = appData.budgets[selectedMonth];
  const bar = document.getElementById("balanceBar");
  const text = document.getElementById("balanceBudgetText");
  const hasLimit = limit !== undefined;

  bar.hidden = !hasLimit;
  text.hidden = !hasLimit;
  document.getElementById("balanceSetBudget").hidden = hasLimit;
  if (!hasLimit) {
    return;
  }

  const budgetStatus = getBudgetStatus(spent, limit);
  const isOver = budgetStatus.level === "over";
  updateBudgetBar(bar, budgetStatus);
  text.textContent = isOver ? budgetStatus.text : budgetStatus.text + " of " + formatMoney(limit);
  text.classList.toggle("over-label", isOver);
}

/* ---------- Category bars ---------- */

// On the Dashboard each row is a button. In Reports it is only text.
function renderCategoryBars(container, categories, isClickable) {
  container.replaceChildren();
  if (categories.length === 0) {
    container.appendChild(createElement("p", "muted", "No expenses"));
    return;
  }
  categories.forEach(function (category) {
    const row = createElement(isClickable ? "button" : "div", "category-row");
    if (isClickable) {
      row.type = "button";
      row.dataset.category = category.name;
    }

    const fill = createElement("span", "bar-fill grow-right");
    fill.style.width = category.percent + "%";
    const track = createElement("span", "bar-track");
    track.appendChild(fill);

    row.appendChild(createElement("span", "category-name", category.name));
    row.appendChild(createElement("span", "category-amount", formatMoney(category.total)));
    row.appendChild(createElement("span", "category-percent", Math.round(category.percent) + "%"));
    row.appendChild(track);
    container.appendChild(row);
  });
}

/* ---------- Recent transactions ---------- */

function renderRecent(transactions) {
  const container = document.getElementById("recentList");
  const recent = sortTransactions(transactions, "date-desc").slice(0, RECENT_COUNT);

  container.replaceChildren();
  document.getElementById("viewAll").hidden = recent.length === 0;
  if (recent.length === 0) {
    container.appendChild(createElement("p", "muted", "No transactions"));
    return;
  }
  recent.forEach(function (transaction) {
    const row = createElement("button", "recent-row fade-in");
    row.type = "button";
    row.dataset.id = transaction.id;
    row.appendChild(createElement("span", "recent-description", transaction.description));
    row.appendChild(createElement("span", "amount " + transaction.type, formatSignedAmount(transaction)));
    row.appendChild(createElement("span", "recent-date muted", formatDate(transaction.date)));
    container.appendChild(row);
  });
}

/* ---------- Events ---------- */

document.getElementById("dashboardCategories").addEventListener("click", function (event) {
  const row = event.target.closest("button");
  if (row) {
    openTransactions({ type: "expense", category: row.dataset.category, month: selectedMonth });
  }
});

document.getElementById("recentList").addEventListener("click", function (event) {
  const row = event.target.closest("button");
  if (row) {
    openEditForm(row.dataset.id);
  }
});

document.getElementById("viewAll").addEventListener("click", function () {
  openTransactions({ type: "all", category: "all", month: selectedMonth });
});

document.getElementById("balanceSetBudget").addEventListener("click", function () {
  showPanel("budget");
  openBudgetForm();
});
