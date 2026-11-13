export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "Trading Portfolio Dashboard",
  "description": "A portfolio monitoring interface for positions, watchlists, market movement and risk indicators using illustrative, non-live data.",
  "domain": "Capital Markets",
  "items": [
    {
      "label": "Portfolio value",
      "value": "₹24.8L",
      "note": "+2.4%"
    },
    {
      "label": "Day P&L",
      "value": "+₹18,420",
      "note": "+0.8%"
    },
    {
      "label": "Invested value",
      "value": "₹21.2L",
      "note": "85.5%"
    },
    {
      "label": "Risk score",
      "value": "Moderate",
      "note": "Within limit"
    }
  ],
  "columns": [
    "Instrument",
    "Asset class",
    "Quantity",
    "Market value"
  ],
  "rows": [
    {
      "Instrument": "NIFTY 50 ETF",
      "Asset class": "ETF",
      "Quantity": "120",
      "Market value": "₹3,12,000"
    },
    {
      "Instrument": "HDFC Bank",
      "Asset class": "Equity",
      "Quantity": "80",
      "Market value": "₹1,48,800"
    },
    {
      "Instrument": "Infosys",
      "Asset class": "Equity",
      "Quantity": "55",
      "Market value": "₹92,400"
    },
    {
      "Instrument": "Gold ETF",
      "Asset class": "ETF",
      "Quantity": "140",
      "Market value": "₹78,400"
    },
    {
      "Instrument": "Government Bond",
      "Asset class": "Fixed income",
      "Quantity": "10",
      "Market value": "₹1,05,000"
    },
    {
      "Instrument": "Reliance Industries",
      "Asset class": "Equity",
      "Quantity": "25",
      "Market value": "₹72,500"
    }
  ],
  "labels": [
    "Portfolio",
    "Watchlist",
    "Risk"
  ]
} as const;
