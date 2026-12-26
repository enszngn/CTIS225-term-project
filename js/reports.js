// reports.js: the report of the selected year with its summary, chart, table and categories

function renderReports() {
  const report = getYearReport(appData.transactions, selectedYear);
  document.getElementById("yearLabel").textContent = selectedYear;
  renderReportSummary(report);
  renderMonthChart(report);
  renderReportTable(report);
  renderCategoryBars(document.getElementById("reportCategories"), report.categories, false);
}

function renderReportSummary(report) {
  document.getElementById("reportNet").textContent = formatMoney(report.totals.net);
  document.getElementById("reportIncome").textContent = "↑ " + formatMoney(report.totals.income);
  document.getElementById("reportExpenses").textContent = "↓ " + formatMoney(report.totals.expenses);
  document.getElementById("reportAverage").textContent = "Avg expenses " + formatMoney(report.average);
  document.getElementById("reportHighest").textContent =
    report.highestMonth === null ? "" : "Highest " + getShortMonthName(report.highestMonth);
}

/* ---------- Chart ---------- */

function renderMonthChart(report) {
  const chart = document.getElementById("monthChart");
  // The tallest bar fills the chart and the others are drawn relative to it
  let tallest = 0;
  report.months.forEach(function (item) {
    tallest = Math.max(tallest, item.totals.income, item.totals.expenses);
  });

  chart.replaceChildren();
  report.months.forEach(function (item) {
    chart.appendChild(createChartColumn(item, tallest, item.month === report.highestMonth));
  });
}

function createChartColumn(item, tallest, isHighest) {
  const column = createElement("button", "chart-column");
  column.type = "button";
  column.dataset.month = item.month;
  column.classList.toggle("highest", isHighest);
  column.setAttribute("aria-label", formatMonth(item.month)
    + ", income " + formatMoney(item.totals.income)
    + ", expenses " + formatMoney(item.totals.expenses));

  const bars = createElement("span", "chart-bars");
  bars.appendChild(createChartBar("income-bar", item.totals.income, tallest));
  bars.appendChild(createChartBar("expense-bar", item.totals.expenses, tallest));
  column.appendChild(bars);

  // Phones show only the first letter, the rest is hidden in style.css
  const name = getShortMonthName(item.month);
  const label = createElement("span", "chart-label", name[0]);
  label.appendChild(createElement("span", "desktop-only", name.slice(1)));
  column.appendChild(label);
  return column;
}

function createChartBar(className, amount, tallest) {
  const bar = createElement("span", "chart-bar " + className);
  // An empty year has no tallest bar, and dividing by 0 would give NaN
  bar.style.height = tallest === 0 ? "0" : amount / tallest * 100 + "%";
  return bar;
}

/* ---------- Table ---------- */

function renderReportTable(report) {
  const rows = document.getElementById("reportRows");
  rows.replaceChildren();
  report.months.forEach(function (item) {
    const monthButton = createElement("button", "button text-button", getShortMonthName(item.month));
    monthButton.type = "button";
    monthButton.dataset.month = item.month;
    monthButton.setAttribute("aria-label", formatMonth(item.month));
    const monthCell = createElement("td", "");
    monthCell.appendChild(monthButton);
    rows.appendChild(createReportRow(monthCell, item.totals));
  });

  const totalCell = createElement("th", "", "Total");
  document.getElementById("reportTotal").replaceChildren(createReportRow(totalCell, report.totals));
}

function createReportRow(firstCell, totals) {
  const row = createElement("tr", "");
  row.appendChild(firstCell);
  row.appendChild(createElement("td", "number income", "+" + formatMoney(totals.income)));
  row.appendChild(createElement("td", "number expense", "−" + formatMoney(totals.expenses)));
  row.appendChild(createElement("td", "number", formatMoney(totals.net)));
  return row;
}

/* ---------- Events ---------- */

// The chart and the table both have buttons with a data-month
document.getElementById("reports").addEventListener("click", function (event) {
  const button = event.target.closest("[data-month]");
  if (button) {
    selectedMonth = button.dataset.month;
    showPanel("dashboard");
  }
});
