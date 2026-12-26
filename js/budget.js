// budget.js: shows the monthly limit and how much of it is used

const budgetForm = document.getElementById("budgetForm");
const budgetInput = document.getElementById("budgetInput");

function renderBudget() {
  const spent = getTotals(getTransactionsIn(appData.transactions, selectedMonth)).expenses;
  const limit = appData.budgets[selectedMonth];
  const hasLimit = limit !== undefined;

  closeBudgetForm();
  document.getElementById("budgetSpent").textContent = formatMoney(spent);

  ["budgetText", "budgetBar", "budgetLimitFigure", "budgetRemainingFigure", "editBudget", "removeBudget"].forEach(function (id) {
    document.getElementById(id).hidden = !hasLimit;
  });
  document.getElementById("setBudget").hidden = hasLimit;
  if (!hasLimit) {
    return;
  }

  const budgetStatus = getBudgetStatus(spent, limit);
  const text = document.getElementById("budgetText");
  text.textContent = budgetStatus.text;
  text.classList.toggle("expense", budgetStatus.level === "over");
  document.getElementById("budgetLimit").textContent = formatMoney(limit);
  document.getElementById("budgetRemaining").textContent = formatMoney(budgetStatus.remaining);
  updateBudgetBar(document.getElementById("budgetBar"), budgetStatus);
}

// Also used by the Dashboard. The colors of each level are in style.css.
function updateBudgetBar(bar, budgetStatus) {
  bar.classList.toggle("warning", budgetStatus.level === "warning");
  bar.classList.toggle("over", budgetStatus.level === "over");
  bar.querySelector(".bar-fill").style.width = budgetStatus.percent + "%";
}

/* ---------- Limit form ---------- */

function openBudgetForm() {
  const limit = appData.budgets[selectedMonth];
  budgetInput.value = limit === undefined ? "" : String(limit).replace(".", ",");
  setFieldError("budget", "");
  budgetForm.hidden = false;
  document.getElementById("budgetButtons").hidden = true;
  budgetInput.focus();
}

function closeBudgetForm() {
  budgetForm.hidden = true;
  document.getElementById("budgetButtons").hidden = false;
}

/* ---------- Events ---------- */

document.getElementById("setBudget").addEventListener("click", openBudgetForm);
document.getElementById("editBudget").addEventListener("click", openBudgetForm);
document.getElementById("cancelBudget").addEventListener("click", closeBudgetForm);

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const message = getAmountError(budgetInput.value);
  setFieldError("budget", message);
  if (message !== "") {
    return;
  }
  appData.budgets[selectedMonth] = parseAmount(budgetInput.value);
  saveData();
  refreshApp();
  showToast("Budget saved");
});

document.getElementById("removeBudget").addEventListener("click", function () {
  askConfirmation("Remove this budget?", "Remove", function () {
    delete appData.budgets[selectedMonth];
    saveData();
    refreshApp();
    showToast("Budget removed");
  });
});
