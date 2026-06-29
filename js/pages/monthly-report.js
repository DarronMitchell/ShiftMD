import {
  getActiveCategories,
  getProviderById,
  getAssignmentsForMonth,
} from '../store.js';
import {
  MONTHS,
  getDaysInMonth,
  getDayLabel,
  formatProviderShort,
  escapeHtml,
  downloadExcelCsv,
  emailMonthlyReport,
  showToast,
} from '../utils.js';

let selectedYear = 2026;
let selectedMonth = 6;

function buildReportData() {
  const categories = getActiveCategories();
  const assignments = getAssignmentsForMonth(selectedYear, selectedMonth);
  const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);

  const assignmentMap = {};
  for (const a of assignments) {
    assignmentMap[`${a.date}:${a.categoryId}`] = a.providerId;
  }

  const headers = ['Day', ...categories.map((c) => c.name)];
  const rows = [];
  const recipientIds = new Set();

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const row = [getDayLabel(day, selectedYear, selectedMonth)];

    for (const cat of categories) {
      const provId = assignmentMap[`${dateStr}:${cat.id}`];
      const prov = provId ? getProviderById(provId) : null;
      if (prov) {
        recipientIds.add(prov.id);
        row.push(formatProviderShort(prov.name));
      } else {
        row.push('—');
      }
    }
    rows.push(row);
  }

  const recipientEmails = [...recipientIds]
    .map((id) => getProviderById(id)?.email)
    .filter(Boolean);

  return {
    categories,
    headers,
    rows,
    recipientEmails,
    monthLabel: MONTHS[selectedMonth - 1],
    daysInMonth,
    assignmentMap,
  };
}

export function renderMonthlyReport(container) {
  const report = buildReportData();
  const { categories, assignmentMap, daysInMonth, monthLabel } = report;

  const years = [];
  for (let y = 2024; y <= 2030; y++) years.push(y);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div class="page-icon pink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        </div>
        <div>
          <h1 class="page-title">Monthly Report</h1>
          <p class="page-subtitle">Full-month coverage grid by day and category.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="month-heading">${monthLabel} ${selectedYear}</div>
      <p class="card-desc">Select a month and year to view its coverage report.</p>
      <div class="month-selector">
        <div class="form-group" style="max-width: 200px;">
          <label for="report-month">Month</label>
          <select id="report-month" class="form-select">
            ${MONTHS.map((m, i) => `<option value="${i + 1}" ${selectedMonth === i + 1 ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="max-width: 140px;">
          <label for="report-year">Year</label>
          <select id="report-year" class="form-select">
            ${years.map((y) => `<option value="${y}" ${selectedYear === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="card matrix-card">
      <div class="card-header-row matrix-header">
        <div class="card-title">${monthLabel} ${selectedYear} Coverage Matrix</div>
        <div class="report-actions">
          <button class="btn btn-secondary btn-report" id="export-excel">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            Export to Excel
          </button>
          <button class="btn btn-primary btn-report" id="email-report">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Email
          </button>
        </div>
      </div>
      <p class="table-scroll-hint">Swipe horizontally to see all categories</p>
      <div class="grid-wrap matrix-wrap table-scroll">
        <table class="coverage-grid matrix-table">
          <thead>
            <tr>
              <th class="day-col">Day</th>
              ${categories.map((cat) => `<th>${escapeHtml(cat.name)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              return `
                <tr>
                  <td class="day-col">${getDayLabel(day, selectedYear, selectedMonth)}</td>
                  ${categories.map((cat) => {
                    const provId = assignmentMap[`${dateStr}:${cat.id}`];
                    const prov = provId ? getProviderById(provId) : null;
                    const display = prov ? formatProviderShort(prov.name) : '—';
                    const title = prov ? `${prov.name} — ${cat.name}` : '';
                    return `<td class="${prov ? 'has-provider' : ''}" ${title ? `title="${escapeHtml(title)}"` : ''}>${escapeHtml(display)}</td>`;
                  }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelector('#report-month').addEventListener('change', (e) => {
    selectedMonth = Number(e.target.value);
    renderMonthlyReport(container);
  });

  container.querySelector('#report-year').addEventListener('change', (e) => {
    selectedYear = Number(e.target.value);
    renderMonthlyReport(container);
  });

  container.querySelector('#export-excel').addEventListener('click', () => {
    const data = buildReportData();
    const filename = `ShiftMD-Coverage-${data.monthLabel}-${selectedYear}.csv`;
    downloadExcelCsv(filename, data.headers, data.rows);
    showToast(`Exported ${data.monthLabel} ${selectedYear} report`);
  });

  container.querySelector('#email-report').addEventListener('click', () => {
    const data = buildReportData();
    emailMonthlyReport({
      monthLabel: data.monthLabel,
      year: selectedYear,
      headers: data.headers,
      rows: data.rows,
      recipientEmails: data.recipientEmails,
    });
    showToast(`Opening email for ${data.monthLabel} ${selectedYear} report`);
  });
}