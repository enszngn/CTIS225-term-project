# Student Budget Manager: Project Guide

CTIS 255 term project. Read this file before writing or changing any code.
If a request conflicts with **Hard Constraints** or **Required Features**, stop and say so.

## 1. Hard Constraints

- HTML, CSS, vanilla JavaScript and the DOM API only.
- No backend, database, framework or external JavaScript library. No CSS framework, icon set or CDN either.
- Layout uses Flexbox and/or Grid.
- UI components are created and updated dynamically through the DOM API.
- When data changes, every affected component updates without a page reload.
- All data is stored in `localStorage`.
- The app must work by double-clicking `index.html`. No `fetch`, no ES modules.
- Every team member must be able to explain every line. Simple beats clever.

## 2. Required Features

None of these may be dropped or simplified away.

**Transactions**
- [ ] Add, edit and delete income and expense transactions
- [ ] Fields: type, amount, category, date, description (all required)
- [ ] Predefined income and expense categories
- [ ] Input validation

**Transaction history**
- [ ] Table or card layout
- [ ] Income and expense are visually distinct
- [ ] Filter by type, category and month
- [ ] Sort by date or amount
- [ ] Search by description

**Dashboard (selected month)**
- [ ] Total income, total expenses, net balance
- [ ] Total expenses by category
- [ ] Percentage distribution of expenses by category
- [ ] Charts, progress bars or similar visuals

**Monthly budget**
- [ ] Set a spending limit for each month
- [ ] Show amount spent and remaining budget
- [ ] Progress bar for budget usage
- [ ] Visual warning when the limit is exceeded

**Annual reports (selected year)**
- [ ] Monthly income, expenses and net balance
- [ ] Annual income, expenses and net balance
- [ ] Average monthly expenses
- [ ] Month with the highest expenses
- [ ] Annual expense distribution by category
- [ ] Both charts and tables

**Data**
- [ ] Save automatically, restore on reopen
- [ ] Export all data as JSON
- [ ] Import exported JSON
- [ ] Validate the file and ask for confirmation before replacing data

**Demo data**
- [ ] Realistic data for every month of at least two full years

**Team**
- [ ] A `Team` panel that lists the developers: Enes Zengin, Denizalp Sağlık, Ege Karaer

## 3. Design Principles

1. **The most frequent task takes the fewest clicks.** Adding an expense comes first.
2. **One big number per screen.** Everything else is quieter.
3. **Very little text.** See section 4.
4. **The Dashboard is for reading.** Its only controls are the month selector, the add buttons and shortcuts to other panels.
5. **Calm and spacious.** Few borders, few shadows.

## 4. Text Rules

- UI language is English.
- Labels are 1 to 3 words.
- No subtitles, welcome messages, helper paragraphs or explanations of what a panel does.
- If a number or chart already says it, add no text.
- Sentences appear only in errors, confirmations and empty states. One short sentence at most.
- No logo, icons or emoji. Plain symbols are allowed: `↑ ↓ + − ‹ › ×`.

| Good | Bad |
|---|---|
| `₺1.200 left` | `Your remaining budget for this month is ₺1.200` |
| `Highest Sep` | `The month with your highest expenses was September` |

## 5. Colors

Define these once as CSS variables in `:root`. Never write a hex value anywhere else.

| Variable | Value | Use |
|---|---|---|
| `--brand` | `#1F5C43` | Main balance area, primary button, active menu item |
| `--brand-dark` | `#174634` | Hover, progress track inside the balance area |
| `--brand-light` | `#8FD3AE` | Budget bar inside the balance area |
| `--income` | `#24784A` | Income amounts |
| `--expense` | `#B4472E` | Expense amounts, errors, over-budget warning |
| `--warning` | `#D9942B` | Budget bar at 80 to 100% |
| `--bg` | `#F6F8F5` | Page background |
| `--surface` | `#FFFFFF` | Cards, forms, tables |
| `--border` | `#E3EAE4` | Thin lines, progress track on light areas |
| `--text` | `#1C2621` | Main text |
| `--text-muted` | `#5C6B63` | Labels, dates |

- Income always has `+` or `↑`, expense always has `−` or `↓`. Color never carries meaning alone.
- On the dark green area all text is **white**. Do not use `--income` or `--expense` there.
- `--warning` is for bars only, never for text.
- Category bars all use `--brand`. Categories have no individual colors.
- No dark mode.

## 6. Visual Style

- Font: `system-ui, sans-serif`. Amounts use `font-variant-numeric: tabular-nums`.
- Sizes: main number 40px (32px on phones), panel title 20px, body 16px, labels 14px.
- Spacing: 4, 8, 16, 24, 32px.
- Radius: 16px for cards, 12px for buttons and inputs.
- Buttons and inputs are at least 44px high.
- Keyboard focus is always visible.
- Every input has a `<label>`.

**Formats**
- Money: `₺1.200`, with decimals only when needed (`₺85,50`). Use one shared function based on `toLocaleString("tr-TR")`.
- Date in lists: `12 Dec 2026`. Month selector: `December 2026`.

**Animations**
- Short and calm: 0.2s for buttons, dialogs and the toast, 0.3s for panels, 0.6s for bars.
- Made with CSS `transition` and `@keyframes`. JavaScript only adds or removes a class.
- Panels slide in, bars grow, the dialog and toast fade, a deleted row fades out.
- All of them are off when the system asks for reduced motion.

## 7. Layout

Breakpoint: **768px**.

| | Desktop | Phone |
|---|---|---|
| Menu | Left side | Fixed at the bottom |
| Dashboard | Two columns below the balance area | One column |
| Add expense | In the balance area on the Dashboard, at the top of other panels | Fixed above the bottom menu, on every panel |
| Transactions | Table | Cards |
| Filters | Always visible | Behind a `Filter` button |

The page never scrolls horizontally.

Menu order: `Dashboard`, `Transactions`, `Budget`, `Reports`, `Data`, `Team`.
On phones `Data` and `Team` open from a `More` button, so the bottom menu has five items.

## 8. Panels

### Dashboard

```
┌────────┬─────────────────────────────────┐
│ Menu   │  ‹ December 2026 ›              │
│        │  Net balance                    │
│        │  ₺3.200                         │
│        │  ↑ ₺10.000   ↓ ₺6.800           │
│        │  ▓▓▓▓▓▓▓▓▓▓▓▓░░                 │
│        │  ₺1.200 left of ₺8.000          │
│        │         [+ Income] [+ Expense]  │
│        ├────────────────┬────────────────┤
│        │ Categories     │ Recent         │
└────────┴────────────────┴────────────────┘
```

- `+ Expense` is the primary button. `+ Income` is secondary.
- **Categories:** horizontal bars with name, amount and percentage, highest first.
- **Recent:** last 4 transactions of the selected month, plus `View all`.
- Clicking a category opens Transactions filtered by that category and month.
- Clicking a recent transaction opens it for editing.

### Transactions

- Opens with `All months`, newest first.
- Controls: search, type, category, month, sort (date or amount, both directions).
- Each row has edit and delete. Delete asks for confirmation.

**Search**
- Looks only in the description.
- Updates while typing. There is no search button.
- Matches parts of words: `kah` finds `Türk kahvesi`.
- Ignores letter case and Turkish characters: `IŞIK`, `ışık` and `isik` give the same results.
- Works together with the active filters.
- Shows the result count, such as `2 results`.
- No match: `No transactions found` and a `Clear filters` button.

### Budget

- Shares the selected month with the Dashboard.
- Shows limit, spent, remaining and the progress bar.

| Usage | Bar | Text |
|---|---|---|
| Under 80% | Green | `₺X left` |
| 80 to 100% | Amber | `Only ₺X left` |
| Over 100% | Full, `--expense` color | `Over budget by ₺X` |
| No limit set | No bar | `Set a budget` button |

In the green balance area, the over-budget message is `--expense` text on a white background, and the bar is full and white.

### Reports

```
‹ 2026 ›

₺18.400
↑ ₺120.000   ↓ ₺101.600

Avg expenses ₺8.467    Highest Sep

[ monthly chart ]
[ monthly table ]
[ categories    ]
```

- **Chart:** income and expense bars side by side for each month. Mark the month with the highest expenses.
- **Table:** Month, Income, Expenses, Net, with a total row.
- **Categories:** the same component as the Dashboard, for the whole year.
- Clicking a month opens the Dashboard for that month.
- On phones the chart shows only month letters. Exact values are in the table.

### Data

Two buttons only: `Export` and `Import`. 

Import steps:
1. Read and validate the whole file.
2. If invalid, show `Invalid file` and leave the current data untouched.
3. If valid, ask: `Replace 240 transactions with 312?` Mention budgets too if they will change.
4. Replace the data, save, and update the screen.

### Team

- Panel title: `Team`.
- One card with the three names, one per line: Enes Zengin, Denizalp Sağlık, Ege Karaer.
- Names only. No photos, roles, links or extra text.
- The names never change, so they are written directly in `index.html`. No JavaScript file is needed for this panel.

## 9. Transaction Form

One dialog is used for both adding and editing.

1. The type is already set by the button that opened it.
2. The cursor starts in **Amount**.
3. Categories are buttons, not a dropdown. Changing the type changes the categories.
4. The date defaults to today.
5. Enter saves. The dialog closes and shows `Expense added` briefly.

**Expense categories (3×3)**

| | | |
|---|---|---|
| Food | Transportation | Housing |
| Subscriptions | Education | Entertainment |
| Health | Shopping | Other |

**Income categories:** Scholarship, Family Support, Part-time Job, Other

**Validation**
- Amount: a number greater than 0, at most 2 decimals.
- Category: one of the categories for the selected type.
- Date: a real date.
- Description: not empty after trimming.
- An invalid field gets an `--expense` border and a short message below it. Nothing is saved until all fields are valid.

## 10. Calculations

- Net balance = income − expenses.
- Category percentage = category expenses ÷ total expenses. If there are no expenses, show an empty state, never `NaN`.
- Remaining budget = limit − expenses.
- **Average monthly expenses = annual expenses ÷ number of months that have any transaction.**

## 11. Data Model

One object under one `localStorage` key. The exported file has the same shape.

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

- Dates stay as `YYYY-MM-DD` text. The month is `date.slice(0, 7)`. This avoids time zone errors.
- Totals are always calculated from transactions, never stored.

## 12. Code Rules

**Files**

```
index.html
css/style.css
js/storage.js        save, load, import, export
js/calc.js           totals, percentages, formatting
js/form.js           add / edit dialog and validation
js/dashboard.js
js/transactions.js
js/budget.js
js/reports.js
js/app.js            start, menu, screen updates
data/sample.json     demo data
```

- JavaScript and CSS are always in external files. No `<style>`, no `style=""`, no inline `<script>` code, no `onclick=""`.
- Only exception: calculated values such as bar widths may be set from JavaScript (`bar.style.width`).
- Scripts are loaded with plain `<script src>` at the end of `<body>`, in the order listed above. `app.js` is always last.
- All scripts share one global scope, so names must be unique and clear: `renderDashboard()`, `renderBudget()`, never just `render()` in two files.
- `sample.json` is loaded through the `Import` button.

**Modularity**
- Each file has one job and starts with a short comment that says what it does.
- Each function does one thing.
- All calculations live in `calc.js`. Panels never calculate totals themselves.
- Shared parts, such as category bars, are written once and reused.
- After any data change: save, then call one shared function that updates the screen.

```js
// budget.js: shows the monthly limit and how much of it is used
```

**Simplicity**
- If there is a shorter way that is still easy to understand, use it.
- Do not shorten code when it becomes harder to read, such as nested ternaries.
- No unused code, no code "for later", no extra features that were not asked for.
- Comments explain why, not what the line already says.

**CSS**
- One declaration per line, with a new line after every `;`.

```css
.card {
  padding: 16px;
  border-radius: 16px;
  background: var(--surface);
}
```

**Safety**
- User text goes into the page with `textContent`, never `innerHTML`.

## 13. Before the Demo

- [ ] Import `sample.json` on the demo laptop **before** the presentation.
- [ ] Use the same browser and the same way of opening the page. `localStorage` is separate for `file://` and Live Server.
- [ ] Check that every month of two full years has data, and that at least one month is over budget.
- [ ] Test every item in section 2, on desktop and phone widths.
- [ ] Each member can explain every file.

## 14. Instructions for AI Tools

- Follow this file. If something is missing, ask or choose the simplest option and say what you chose.
- Change only what was requested.
- Do not add text, icons, colors, features or libraries that are not in this file.
- After each change, explain briefly what changed and why, so the team can present it.
