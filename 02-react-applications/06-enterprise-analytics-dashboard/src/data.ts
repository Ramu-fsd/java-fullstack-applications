export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "Enterprise Analytics Dashboard",
  "description": "An executive analytics workspace with KPI cards, trend visualization, segment performance and export-ready reporting concepts.",
  "domain": "Business Intelligence",
  "items": [
    {
      "label": "Revenue",
      "value": "₹4.82Cr",
      "note": "+11.8%"
    },
    {
      "label": "Active customers",
      "value": "42,810",
      "note": "+6.3%"
    },
    {
      "label": "Conversion",
      "value": "6.42%",
      "note": "+0.9%"
    },
    {
      "label": "Avg. order value",
      "value": "₹3,840",
      "note": "+2.1%"
    }
  ],
  "columns": [
    "Business segment",
    "Revenue",
    "Growth",
    "Performance"
  ],
  "rows": [
    {
      "Business segment": "Enterprise",
      "Revenue": "₹2.14Cr",
      "Growth": "+14.2%",
      "Performance": "Above target"
    },
    {
      "Business segment": "Mid-market",
      "Revenue": "₹1.26Cr",
      "Growth": "+9.8%",
      "Performance": "On target"
    },
    {
      "Business segment": "SMB",
      "Revenue": "₹94.5L",
      "Growth": "+7.1%",
      "Performance": "On target"
    },
    {
      "Business segment": "Digital",
      "Revenue": "₹47.5L",
      "Growth": "+18.6%",
      "Performance": "Above target"
    },
    {
      "Business segment": "Partners",
      "Revenue": "₹31.2L",
      "Growth": "+4.3%",
      "Performance": "Needs review"
    },
    {
      "Business segment": "Other",
      "Revenue": "₹8.1L",
      "Growth": "+1.2%",
      "Performance": "Needs review"
    }
  ],
  "labels": [
    "Executive summary",
    "Segments",
    "Reports"
  ]
} as const;
