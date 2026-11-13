import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular Banking Dashboard",
  "description": "Angular Banking Dashboard – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Total balance",
      "value": "₹12,84,520"
    },
    {
      "label": "Monthly income",
      "value": "₹1,85,000"
    },
    {
      "label": "Monthly expenses",
      "value": "₹76,420"
    },
    {
      "label": "Savings rate",
      "value": "58.7%"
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
  "tabs": [
    "Accounts",
    "Transactions",
    "Spending"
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
