import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular Trading Portfolio",
  "description": "Angular Trading Portfolio – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Portfolio value",
      "value": "₹24.8L"
    },
    {
      "label": "Day P&L",
      "value": "+₹18,420"
    },
    {
      "label": "Invested value",
      "value": "₹21.2L"
    },
    {
      "label": "Risk level",
      "value": "Moderate"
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
  "tabs": [
    "Portfolio",
    "Watchlist",
    "Risk"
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
