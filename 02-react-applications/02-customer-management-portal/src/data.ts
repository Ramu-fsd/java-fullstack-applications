export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "Customer Management Portal",
  "description": "A customer operations workspace for searching customer profiles, reviewing account status and tracking service cases.",
  "domain": "Customer Operations",
  "items": [
    {
      "label": "Total customers",
      "value": "8,492",
      "note": "+5.2%"
    },
    {
      "label": "Active customers",
      "value": "7,918",
      "note": "+2.8%"
    },
    {
      "label": "Open cases",
      "value": "136",
      "note": "-6.0%"
    },
    {
      "label": "High priority",
      "value": "12",
      "note": "-2"
    }
  ],
  "columns": [
    "Customer",
    "Segment",
    "Account status",
    "Cases"
  ],
  "rows": [
    {
      "Customer": "Northstar Capital",
      "Segment": "Enterprise",
      "Account status": "Active",
      "Cases": "2"
    },
    {
      "Customer": "BluePeak Retail",
      "Segment": "Business",
      "Account status": "Active",
      "Cases": "0"
    },
    {
      "Customer": "Summit Healthcare",
      "Segment": "Enterprise",
      "Account status": "Review",
      "Cases": "3"
    },
    {
      "Customer": "Greenfield Logistics",
      "Segment": "Business",
      "Account status": "Active",
      "Cases": "1"
    },
    {
      "Customer": "Apex Manufacturing",
      "Segment": "Enterprise",
      "Account status": "Onboarding",
      "Cases": "4"
    },
    {
      "Customer": "Cedar Financial",
      "Segment": "Business",
      "Account status": "Active",
      "Cases": "0"
    }
  ],
  "labels": [
    "Customers",
    "Service cases",
    "Insights"
  ]
} as const;
