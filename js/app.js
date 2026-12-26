// app.js: starts the app and controls the menu, the dialogs, the toast and screen updates

const TOAST_TIME = 2500;

let selectedMonth = getToday().slice(0, 7);
let selectedYear = getToday().slice(0, 4);
let toastTimer = null;
let confirmAction = null;
// The button that opened the dialog gets the focus back when it closes
let modalOpener = null;

/* ---------- Screen updates ---------- */

// Called after every change of the data, the month or the panel
function refreshApp() {
  document.querySelectorAll(".month-label").forEach(function (label) {
    label.textContent = formatMonth(selectedMonth);
  });
  renderDashboard();
  renderTransactions();
  renderBudget();
  renderReports();
}

function showPanel(panelId) {
  document.querySelectorAll(".panel").forEach(function (panel) {
    panel.hidden = panel.id !== panelId;
  });
  document.querySelectorAll("#menu button").forEach(function (button) {
    if (button.dataset.panel === panelId) {
      button.setAttribute("aria-current", "page");
      document.getElementById("panelTitle").textContent = button.textContent;
    } else {
      button.removeAttribute("aria-current");
    }
  });
  // On phones Data and Team are inside More, so More shows that one of them is open
  document.getElementById("moreButton").classList.toggle("active", panelId === "data" || panelId === "team");
  setMoreMenuOpen(false);
  document.getElementById("topBar").hidden = panelId === "dashboard";
  showImportError("");
  window.scrollTo(0, 0);
  refreshApp();
}

// Only has an effect on phones. On desktop Data and Team are always visible.
function setMoreMenuOpen(isOpen) {
  document.getElementById("moreMenu").classList.toggle("open", isOpen);
  document.getElementById("moreButton").setAttribute("aria-expanded", isOpen);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

// Main numbers are not created again when the month changes, so their animation
// is restarted by hand: remove the class, make the browser notice, add it back.
function replayNumberAnimation() {
  document.querySelectorAll(".main-number").forEach(function (number) {
    number.classList.remove("fade-in");
    number.getBoundingClientRect();
    number.classList.add("fade-in");
  });
}

/* ---------- Dialogs ---------- */

function openModal(modalId, focusTarget) {
  modalOpener = document.activeElement;
  document.getElementById(modalId).classList.add("open");
  // inert keeps the keyboard and mouse away from the page behind the dialog
  document.getElementById("app").inert = true;
  focusTarget.focus();
}

function closeModal() {
  const modal = document.querySelector(".modal.open");
  if (!modal) {
    return;
  }
  modal.classList.remove("open");
  document.getElementById("app").inert = false;
  modalOpener.focus();
}

function isModalOpen(modalId) {
  return document.getElementById(modalId).classList.contains("open");
}

function askConfirmation(message, buttonText, action) {
  document.getElementById("confirmMessage").textContent = message;
  document.getElementById("confirmYes").textContent = buttonText;
  confirmAction = action;
  openModal("confirmModal", document.getElementById("confirmNo"));
}

/* ---------- Toast ---------- */

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, TOAST_TIME);
}

/* ---------- Events ---------- */

document.getElementById("moreButton").addEventListener("click", function () {
  const isOpen = document.getElementById("moreMenu").classList.contains("open");
  setMoreMenuOpen(!isOpen);
});

// A click anywhere outside the menu closes More
document.addEventListener("click", function (event) {
  if (!event.target.closest("#menu")) {
    setMoreMenuOpen(false);
  }
});

document.getElementById("menu").addEventListener("click", function (event) {
  const button = event.target.closest("[data-panel]");
  if (!button) {
    return;
  }
  if (button.dataset.panel === "transactions") {
    resetTransactionFilters();
  }
  showPanel(button.dataset.panel);
});

// The add, month and year buttons are on several panels, so one listener handles them all
document.getElementById("app").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  if (button.dataset.add) {
    openAddForm(button.dataset.add);
  }
  if (button.dataset.monthStep) {
    selectedMonth = shiftMonth(selectedMonth, Number(button.dataset.monthStep));
    refreshApp();
    replayNumberAnimation();
  }
  if (button.dataset.yearStep) {
    selectedYear = String(Number(selectedYear) + Number(button.dataset.yearStep));
    refreshApp();
    replayNumberAnimation();
  }
});

document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
    setMoreMenuOpen(false);
  }
});

document.getElementById("confirmYes").addEventListener("click", function () {
  // The dialog stays visible while it fades out, so a second click must do nothing
  if (isModalOpen("confirmModal")) {
    closeModal();
    confirmAction();
  }
});

document.getElementById("exportButton").addEventListener("click", exportData);

document.getElementById("importButton").addEventListener("click", function () {
  document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", function (event) {
  showImportError("");
  if (event.target.files.length > 0) {
    importFile(event.target.files[0]);
  }
  // Without this, choosing the same file again would not fire "change"
  event.target.value = "";
});

/* ---------- Start ---------- */

loadData();
showPanel("dashboard");
