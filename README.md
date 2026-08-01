# Interactive Personal Expense & Budget Tracker

A single-page dashboard for tracking income and expenses, categorizing them,
and visualizing spending habits with charts. Built to demonstrate core React
state management, form validation, and data visualization patterns.

## Stack

- **React 18 + Vite** — no backend required; this is a fully client-side app.
- **Context API + `useReducer`** — global transaction state.
- **Recharts** — pie chart (spending by category) and bar chart (income vs.
  expenses by month).
- **`localStorage`** — all data persists across refreshes.

## Project Structure

```
expense-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx                          # Dashboard layout
    ├── index.css
    ├── context/
    │   └── TransactionContext.jsx       # Global state + localStorage persistence
    ├── data/
    │   └── categories.js                # Income/expense categories + chart colors
    ├── utils/
    │   ├── validation.js                # Form validation rules
    │   └── formatters.js                # Currency/date formatting helpers
    └── components/
        ├── SummaryCards.jsx             # Income / Expenses / Balance cards
        ├── TransactionForm.jsx          # Add & edit form with validation
        ├── TransactionList.jsx          # List + delete confirmation
        ├── TransactionItem.jsx          # Single row
        ├── Filters.jsx                  # Category / type / date-range filters
        ├── CategoryPieChart.jsx         # Recharts pie chart
        └── MonthlyBarChart.jsx          # Recharts bar chart
```

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
```

The app ships with a few sample transactions pre-seeded on first load so the
charts and dashboard aren't empty — everything after that is driven entirely
by what you add.

## Key Features & Where to Find Them

| Feature | Location |
|---|---|
| Add / edit / delete transactions | `TransactionForm.jsx`, `TransactionContext.jsx`, `TransactionList.jsx` |
| Form validation (amount, category, date, description) | `utils/validation.js`, wired into `TransactionForm.jsx` |
| Filter by category, type, and date range | `Filters.jsx`, filtering logic in `App.jsx` |
| Spending breakdown pie chart | `components/CategoryPieChart.jsx` (Recharts) |
| Income vs. expense trend bar chart | `components/MonthlyBarChart.jsx` (Recharts) |
| `localStorage` persistence | `context/TransactionContext.jsx` (`loadFromStorage`, save `useEffect`, cross-tab `storage` listener) |
| Income/expense totals & balance | `TransactionContext.jsx` (`totals` `useMemo`), displayed in `SummaryCards.jsx` |

## Form Validation Rules

- **Amount** — required, must be a positive number, capped at a sane upper
  bound to catch typos.
- **Category** — required; the dropdown options change depending on whether
  "Income" or "Expense" is selected.
- **Date** — required, must be a valid date, and cannot be in the future.
- **Description** — optional, capped at 120 characters.

Errors appear inline under each field once it's been touched (on blur or on
submit attempt), and submission is blocked until all errors are resolved.

## Data Model

Each transaction is stored as:

```js
{
  id: "uuid",
  type: "income" | "expense",
  amount: 42.50,
  category: "Food",
  description: "Groceries",
  date: "2026-07-30"
}
```
The crypto.randomUUID() or uuid in the project structure highlights modern JS standards.
All transactions live in one array in `localStorage` under the key
`budgetly_transactions_v1`.

## Categories

- **Income:** Salary, Freelance, Investment, Gift, Other Income
- **Expense:** Rent, Food, Utilities, Transportation, Entertainment,
  Healthcare, Shopping, Education, Other Expense

Each category has a fixed color (see `data/categories.js`) so it stays
visually consistent between the pie chart, the bar chart, and the list dots.

## Working Screenshots of the WebApp
![](Working%20Screenshots/Screenshot.png)