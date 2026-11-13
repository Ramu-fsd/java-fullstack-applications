import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular Customer Management",
  "description": "Angular Customer Management – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Customers",
      "value": "8,492"
    },
    {
      "label": "Active",
      "value": "7,918"
    },
    {
      "label": "Under review",
      "value": "312"
    },
    {
      "label": "Open cases",
      "value": "136"
    }
  ],
  "columns": [
    "Customer",
    "Segment",
    "Status",
    "Cases"
  ],
  "rows": [
    {
      "Customer": "Northstar Capital",
      "Segment": "Enterprise",
      "Status": "Active",
      "Cases": "2"
    },
    {
      "Customer": "BluePeak Retail",
      "Segment": "Business",
      "Status": "Active",
      "Cases": "0"
    },
    {
      "Customer": "Summit Healthcare",
      "Segment": "Enterprise",
      "Status": "Review",
      "Cases": "3"
    },
    {
      "Customer": "Greenfield Logistics",
      "Segment": "Business",
      "Status": "Active",
      "Cases": "1"
    },
    {
      "Customer": "Apex Manufacturing",
      "Segment": "Enterprise",
      "Status": "Onboarding",
      "Cases": "4"
    },
    {
      "Customer": "Cedar Financial",
      "Segment": "Business",
      "Status": "Active",
      "Cases": "0"
    }
  ],
  "tabs": [
    "Customers",
    "Service cases",
    "Insights"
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
