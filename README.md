# Student Budget Manager

Term project for **CTIS 255 – Frontend Web Technologies** (Fall 2026).

Student Budget Manager is a small web application that helps students manage their personal finances. Students can track income and expenses, set a monthly spending limit and look at their spending habits over time.

The app runs entirely in the browser. It is built with plain HTML, CSS and JavaScript, with no backend, framework or external library.

## Developers

- Enes Zengin
- Denizalp Sağlık
- Ege Karaer

## Features

**Transactions**
- Add, edit and delete income and expense transactions
- Each transaction has a type, amount, category, date and description
- Predefined categories:
  - Expense: Food, Transportation, Housing, Subscriptions, Education, Entertainment, Health, Shopping, Other
  - Income: Scholarship, Family Support, Part-time Job, Other
- Input validation: nothing is saved until every field is valid

**Transaction history**
- Table on desktop, cards on phones
- Income and expense are visually distinct (color plus `+` / `−` signs)
- Filter by type, category and month
- Sort by date or amount
- Live search by description that ignores letter case and Turkish characters

**Dashboard (selected month)**
- Total income, total expenses and net balance
- Expenses by category, with amounts and percentages shown as bars
- The last few transactions of the month

**Monthly budget**
- Set a spending limit for each month
- Shows the amount spent and the remaining budget
- Progress bar that turns amber at 80% and shows a warning when the limit is exceeded

**Annual reports (selected year)**
- Monthly and annual income, expenses and net balance
- Average monthly expenses and the month with the highest expenses
- Annual expense distribution by category
- Shown as both a chart and a table

**Data**
- Saved automatically to `localStorage` and restored when the app is reopened
- Export all data as a JSON file
- Import a previously exported file, with validation and a confirmation before existing data is replaced
- Demo data covering every month of at least two full years

**Team**
- A Team panel that lists the developers

## Technologies

- HTML, CSS and vanilla JavaScript using the DOM API
- CSS Flexbox and Grid for a responsive layout (breakpoint at 768px)
- `localStorage` for data persistence

## How to Run

1. Clone or download this repository.
2. Open `index.html` in a browser by double-clicking it. No server or installation is needed.
3. To load the demo data, go to the **Data** panel, click **Import** and choose `data/sample.json`.

`localStorage` is kept separately for each way of opening the page. Data imported while using `file://` will not appear when the page is opened through a local server such as Live Server, and the reverse is also true.

## Project Structure

```
index.html
css/style.css
js/storage.js        save, load, import, export
js/calc.js           totals, percentages, formatting
js/form.js           add / edit dialog and validation
js/dashboard.js      monthly overview
js/transactions.js   transaction list, filters, sorting, search
js/budget.js         monthly limit and usage
js/reports.js        annual reports
js/app.js            start, menu, screen updates
data/sample.json     demo data
```

All calculations are kept in `calc.js`. After any data change, the app saves the data and then calls one shared function that updates every panel.

## Data Model

All data is stored as one object under one `localStorage` key. Exported files use the same shape.

```json
{
  "transactions": [
    {
      "id": "t1",
      "type": "expense",
      "amount": 85.5,
      "category": "Food",
      "date": "2026-12-12",
      "description": "Kahve"
    }
  ],
  "budgets": {
    "2026-12": 8000
  }
}
```

Dates are stored as `YYYY-MM-DD` text to avoid time zone errors. Totals are always calculated from the transactions and never stored.

## Documents

- [`CTIS 255_Project_26.pdf`](CTIS%20255_Project_26.pdf): the official project description from the course
- [`PROJECT_GUIDE.md`](PROJECT_GUIDE.md): the team's detailed guide covering design rules, colors, layout, panels and code conventions
