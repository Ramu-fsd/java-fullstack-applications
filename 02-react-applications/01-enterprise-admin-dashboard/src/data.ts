export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "Enterprise Admin Dashboard",
  "description": "An operational dashboard for monitoring users, service health, work queues and recent activity.",
  "domain": "Operations",
  "items": [
    {
      "label": "Active users",
      "value": "12,840",
      "note": "+8.4%"
    },
    {
      "label": "Open requests",
      "value": "248",
      "note": "-3.1%"
    },
    {
      "label": "Services healthy",
      "value": "98.7%",
      "note": "+0.6%"
    },
    {
      "label": "SLA at risk",
      "value": "17",
      "note": "-2"
    }
  ],
  "columns": [
    "Work item",
    "Owner",
    "Status",
    "Updated"
  ],
  "rows": [
    {
      "Work item": "Access review",
      "Owner": "A. Sharma",
      "Status": "In progress",
      "Updated": "10 min ago"
    },
    {
      "Work item": "Quarterly report",
      "Owner": "R. Patel",
      "Status": "Completed",
      "Updated": "32 min ago"
    },
    {
      "Work item": "API certificate renewal",
      "Owner": "M. Kumar",
      "Status": "At risk",
      "Updated": "1 hour ago"
    },
    {
      "Work item": "User provisioning",
      "Owner": "S. Reddy",
      "Status": "In progress",
      "Updated": "2 hours ago"
    },
    {
      "Work item": "Audit evidence",
      "Owner": "P. Das",
      "Status": "Pending",
      "Updated": "3 hours ago"
    },
    {
      "Work item": "Service review",
      "Owner": "N. Rao",
      "Status": "Completed",
      "Updated": "Yesterday"
    }
  ],
  "labels": [
    "Overview",
    "Work queue",
    "Activity"
  ]
} as const;
