export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "Banking Customer Dashboard",
  "description": "A retail banking dashboard showing account balances, recent transactions, spending categories and service actions using synthetic data.",
  "domain": "Digital Banking",
  "items": [
    {
      "label": "Total balance",
      "value": "₹12,84,520",
      "note": "Across accounts"
    },
    {
      "label": "Monthly income",
      "value": "₹1,85,000",
      "note": "+4.2%"
    },
    {
      "label": "Monthly expenses",
      "value": "₹76,420",
      "note": "-2.1%"
    },
    {
      "label": "Savings rate",
      "value": "58.7%",
      "note": "+3.4%"
    }
  ],
  "columns": [
    "Transaction",
    "Category",
    "Date",
    "Amount"
  ],
  "rows": [
    {
      "Transaction": "Salary credit",
      "Category": "Income",
      "Date": "07 Nov 2026",
      "Amount": "+₹1,85,000"
    },
    {
      "Transaction": "Rent payment",
      "Category": "Housing",
      "Date": "05 Nov 2026",
      "Amount": "-₹28,000"
    },
    {
      "Transaction": "Grocery store",
      "Category": "Shopping",
      "Date": "04 Nov 2026",
      "Amount": "-₹4,280"
    },
    {
      "Transaction": "Electricity bill",
      "Category": "Utilities",
      "Date": "02 Nov 2026",
      "Amount": "-₹2,140"
    },
    {
      "Transaction": "Investment SIP",
      "Category": "Investments",
      "Date": "01 Nov 2026",
      "Amount": "-₹15,000"
    },
    {
      "Transaction": "Restaurant",
      "Category": "Dining",
      "Date": "31 Oct 2026",
      "Amount": "-₹1,850"
    }
  ],
  "labels": [
    "Accounts",
    "Transactions",
    "Spending"
  ]
} as const;
