// form.js: the dialog for adding and editing a transaction, and its validation

const transactionForm = document.getElementById("transactionForm");
const amountInput = document.getElementById("amountInput");
const dateInput = document.getElementById("dateInput");
const descriptionInput = document.getElementById("descriptionInput");

// null while adding, the id of the transaction while editing
let editingId = null;
let formType = "expense";
let formCategory = "";

/* ---------- Open ---------- */

function openAddForm(type) {
  editingId = null;
  formCategory = "";
  amountInput.value = "";
  dateInput.value = getToday();
  descriptionInput.value = "";
  openTransactionForm(type, "Add transaction");
}

function openEditForm(id) {
  const transaction = appData.transactions.find(function (item) {
    return item.id === id;
  });
  editingId = id;
  formCategory = transaction.category;
  amountInput.value = String(transaction.amount).replace(".", ",");
  dateInput.value = transaction.date;
  descriptionInput.value = transaction.description;
  openTransactionForm(transaction.type, "Edit transaction");
}

function openTransactionForm(type, title) {
  document.getElementById("formTitle").textContent = title;
  setFormType(type);
  clearFormErrors();
  openModal("formModal", amountInput);
}

/* ---------- Type and category buttons ---------- */

function setFormType(type) {
  formType = type;
  // "Other" exists in both types, every other category must be chosen again
  if (!getCategories(type).includes(formCategory)) {
    formCategory = "";
  }
  document.querySelectorAll("#typeButtons button").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.type === type);
  });
  renderCategoryButtons();
}

function renderCategoryButtons() {
  const container = document.getElementById("categoryButtons");
  container.replaceChildren();
  container.classList.toggle("income-choices", formType === "income");
  getCategories(formType).forEach(function (category) {
    const button = createElement("button", "choice", category);
    button.type = "button";
    button.dataset.category = category;
    button.setAttribute("aria-pressed", category === formCategory);
    container.appendChild(button);
  });
}

function selectFormCategory(category) {
  formCategory = category;
  document.querySelectorAll("#categoryButtons button").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.category === category);
  });
  setFieldError("category", "");
}

/* ---------- Validation ---------- */

// Shows the message under a field. An empty message clears the error.
function setFieldError(field, message) {
  const errorText = document.getElementById(field + "Error");
  errorText.textContent = message;
  errorText.parentElement.classList.toggle("invalid", message !== "");
}

function clearFormErrors() {
  ["amount", "category", "date", "description"].forEach(function (field) {
    setFieldError(field, "");
  });
}

function getAmountError(text) {
  return isValidAmount(parseAmount(text)) ? "" : "Enter an amount like 85,50";
}

function validateTransactionForm() {
  const errors = {
    amount: getAmountError(amountInput.value),
    category: formCategory === "" ? "Choose a category" : "",
    date: isRealDate(dateInput.value) ? "" : "Enter a valid date",
    description: descriptionInput.value.trim() === "" ? "Enter a description" : ""
  };
  let isValid = true;
  Object.keys(errors).forEach(function (field) {
    setFieldError(field, errors[field]);
    if (errors[field] !== "") {
      isValid = false;
    }
  });
  return isValid;
}

/* ---------- Save ---------- */

function saveTransactionForm() {
  const transaction = {
    id: editingId === null ? "t" + Date.now() : editingId,
    type: formType,
    amount: parseAmount(amountInput.value),
    category: formCategory,
    date: dateInput.value,
    description: descriptionInput.value.trim()
  };

  if (editingId === null) {
    appData.transactions.push(transaction);
  } else {
    appData.transactions = appData.transactions.map(function (item) {
      return item.id === editingId ? transaction : item;
    });
  }

  saveData();
  closeModal();
  refreshApp();
  const name = formType === "income" ? "Income" : "Expense";
  showToast(name + (editingId === null ? " added" : " saved"));
}

/* ---------- Events ---------- */

document.getElementById("typeButtons").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (button) {
    setFormType(button.dataset.type);
  }
});

document.getElementById("categoryButtons").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (button) {
    selectFormCategory(button.dataset.category);
  }
});

transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // The dialog stays visible while it fades out, so a second Enter must not save again
  if (isModalOpen("formModal") && validateTransactionForm()) {
    saveTransactionForm();
  }
});
