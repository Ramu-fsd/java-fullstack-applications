export type RecordItem = Record<string, string>;
    export const dashboard = {
  "name": "E-Commerce Storefront",
  "description": "A storefront experience with product discovery, category filtering, cart management and an order summary.",
  "domain": "Commerce",
  "items": [
    {
      "label": "Products",
      "value": "1,248",
      "note": "Catalog"
    },
    {
      "label": "Orders today",
      "value": "384",
      "note": "+12.4%"
    },
    {
      "label": "Cart conversion",
      "value": "4.8%",
      "note": "+0.7%"
    },
    {
      "label": "Gross sales",
      "value": "₹8.42L",
      "note": "+9.1%"
    }
  ],
  "columns": [
    "Product",
    "Category",
    "Price",
    "Availability"
  ],
  "rows": [
    {
      "Product": "Wireless Headphones",
      "Category": "Electronics",
      "Price": "₹4,999",
      "Availability": "In stock"
    },
    {
      "Product": "Mechanical Keyboard",
      "Category": "Electronics",
      "Price": "₹6,499",
      "Availability": "In stock"
    },
    {
      "Product": "Everyday Backpack",
      "Category": "Accessories",
      "Price": "₹2,199",
      "Availability": "Low stock"
    },
    {
      "Product": "Smart Watch",
      "Category": "Wearables",
      "Price": "₹8,999",
      "Availability": "In stock"
    },
    {
      "Product": "Desk Lamp",
      "Category": "Home",
      "Price": "₹1,499",
      "Availability": "Out of stock"
    },
    {
      "Product": "Travel Bottle",
      "Category": "Accessories",
      "Price": "₹799",
      "Availability": "In stock"
    }
  ],
  "labels": [
    "Discover",
    "Products",
    "Orders"
  ]
} as const;
