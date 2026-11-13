import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DASHBOARD = {
  "title": "Angular Fundamentals Dashboard",
  "description": "Angular Fundamentals Dashboard – responsive Angular portfolio application with synthetic sample data.",
  "kpis": [
    {
      "label": "Tasks completed",
      "value": "84"
    },
    {
      "label": "Open tasks",
      "value": "16"
    },
    {
      "label": "Team members",
      "value": "12"
    },
    {
      "label": "Completion",
      "value": "84%"
    }
  ],
  "columns": [
    "Task",
    "Owner",
    "Priority",
    "Status"
  ],
  "rows": [
    {
      "Task": "Build navigation",
      "Owner": "R. Boya",
      "Priority": "High",
      "Status": "In progress"
    },
    {
      "Task": "Create KPI cards",
      "Owner": "A. Sharma",
      "Priority": "Medium",
      "Status": "Completed"
    },
    {
      "Task": "Add search",
      "Owner": "M. Kumar",
      "Priority": "Medium",
      "Status": "Completed"
    },
    {
      "Task": "Responsive layout",
      "Owner": "S. Reddy",
      "Priority": "Low",
      "Status": "Pending"
    },
    {
      "Task": "Add empty state",
      "Owner": "P. Das",
      "Priority": "Low",
      "Status": "Pending"
    },
    {
      "Task": "Review accessibility",
      "Owner": "N. Rao",
      "Priority": "High",
      "Status": "In progress"
    }
  ],
  "tabs": [
    "Overview",
    "Components",
    "Tasks"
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
