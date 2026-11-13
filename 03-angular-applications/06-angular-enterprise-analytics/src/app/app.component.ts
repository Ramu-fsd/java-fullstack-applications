import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular Enterprise Analytics",
  "description": "Angular Enterprise Analytics – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Revenue",
      "value": "₹4.82Cr"
    },
    {
      "label": "Active customers",
      "value": "42,810"
    },
    {
      "label": "Conversion",
      "value": "6.42%"
    },
    {
      "label": "Average order value",
      "value": "₹3,840"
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
  "tabs": [
    "Executive summary",
    "Segments",
    "Reports"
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
