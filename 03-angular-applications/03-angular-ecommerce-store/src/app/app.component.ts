import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular E-Commerce Store",
  "description": "Angular E-Commerce Store – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Products",
      "value": "1,248"
    },
    {
      "label": "Orders today",
      "value": "384"
    },
    {
      "label": "Cart items",
      "value": "3"
    },
    {
      "label": "Gross sales",
      "value": "₹8.42L"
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
  "tabs": [
    "Discover",
    "Products",
    "Cart"
  ]
} as const;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly dashboard = DASHBOARD;
  readonly activeTab = signal(DASHBOARD.tabs[0]);
  readonly searchTerm = signal('');
  readonly currentPage = signal(1);
  readonly notice = signal('');
  readonly pageSize = 5;
  readonly Math = Math;

  readonly filteredRows = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.dashboard.rows;
    return this.dashboard.rows.filter(row => Object.values(row).some(value => value.toLowerCase().includes(term)));
  });
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.filteredRows().length / this.pageSize)));
  readonly visibleRows = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredRows().slice(start, start + this.pageSize);
  });

  selectTab(tab: string): void { this.activeTab.set(tab); this.currentPage.set(1); this.notice.set(`${tab} view selected`); }
  updateSearch(value: string): void { this.searchTerm.set(value); this.currentPage.set(1); }
  previousPage(): void { this.currentPage.update(page => Math.max(1, page - 1)); }
  nextPage(): void { this.currentPage.update(page => Math.min(this.pageCount(), page + 1)); }
  showDemoAction(): void { this.notice.set('Demo action only. Connect a secured API to persist changes.'); }
  statusClass(value: string): string { return value.toLowerCase().replace(/[^a-z]+/g, '-'); }
}
