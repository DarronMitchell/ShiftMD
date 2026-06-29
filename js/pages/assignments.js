import {
  getAllAssignments,
  getProviders,
  getCategories,
  deleteAssignment,
} from '../store.js';
import { escapeHtml, emailAssignments, showToast } from '../utils.js';

let filters = { search: '', provider: '', category: '' };
let selected = new Set();

export function renderAssignments(container) {
  const all = getAllAssignments();
  const filtered = applyFilters(all);
  const providers = getProviders();
  const categories = getCategories();

  const validKeys = new Set(filtered.map((a) => a.key));
  selected = new Set([...selected].filter((k) => validKeys.has(k)));

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div class="page-icon teal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>
        </div>
        <div>
          <h1 class="page-title">Assignments</h1>
          <p class="page-subtitle">Every saved coverage assignment, searchable and sortable.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Filters</div>
      <p class="card-desc">Narrow down the list of assignments.</p>
      <div class="filters-row">
        <div class="form-group">
          <label for="search">Search</label>
          <div class="search-wrap">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" id="search" class="search-input" placeholder="Provider, category, or date..." value="${escapeHtml(filters.search)}">
          </div>
        </div>
        <div class="form-group">
          <label for="filter-provider">Provider</label>
          <select id="filter-provider" class="form-select">
            <option value="">All providers</option>
            ${providers.map((p) => `<option value="${p.id}" ${filters.provider === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="filter-category">Category</label>
          <select id="filter-category" class="form-select">
            <option value="">All categories</option>
            ${categories.map((c) => `<option value="${c.id}" ${filters.category === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header-row">
        <div class="card-title">Results (${filtered.length})</div>
        <button class="btn btn-primary btn-email" id="email-selected" ${selected.size === 0 ? 'disabled' : ''}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Email selected
        </button>
      </div>
      ${filtered.length === 0
        ? '<div class="empty-state">No assignments found. Head to the Schedule tab to assign providers.</div>'
        : `<p class="table-scroll-hint">Swipe horizontally to see more columns</p>
          <div class="table-scroll"><table class="data-table assignments-table">
            <thead>
              <tr>
                <th class="col-check"><input type="checkbox" id="select-all" ${selected.size === filtered.length && filtered.length > 0 ? 'checked' : ''}></th>
                <th>Date</th>
                <th>Provider</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((a) => `
                <tr>
                  <td class="col-check"><input type="checkbox" class="row-check" data-key="${a.key}" ${selected.has(a.key) ? 'checked' : ''}></td>
                  <td>${a.date}</td>
                  <td>${escapeHtml(a.provider.name)}</td>
                  <td>${escapeHtml(a.category.name)}</td>
                  <td><span class="status-badge status-scheduled">Scheduled</span></td>
                  <td>
                    <button class="btn-icon btn-icon-danger" data-delete="${a.date}:${a.categoryId}" aria-label="Delete assignment">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table></div>`
      }
    </div>
  `;

  container.querySelector('#search')?.addEventListener('input', (e) => {
    filters.search = e.target.value;
    renderAssignments(container);
  });

  container.querySelector('#filter-provider')?.addEventListener('change', (e) => {
    filters.provider = e.target.value;
    renderAssignments(container);
  });

  container.querySelector('#filter-category')?.addEventListener('change', (e) => {
    filters.category = e.target.value;
    renderAssignments(container);
  });

  container.querySelector('#select-all')?.addEventListener('change', (e) => {
    if (e.target.checked) {
      filtered.forEach((a) => selected.add(a.key));
    } else {
      selected.clear();
    }
    renderAssignments(container);
  });

  container.querySelectorAll('.row-check').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      const key = e.target.dataset.key;
      if (e.target.checked) selected.add(key);
      else selected.delete(key);
      renderAssignments(container);
    });
  });

  container.querySelector('#email-selected')?.addEventListener('click', () => {
    const toEmail = filtered.filter((a) => selected.has(a.key));
    if (toEmail.length === 0) {
      showToast('Select at least one assignment to email');
      return;
    }
    emailAssignments(toEmail);
    showToast(`Opening email for ${toEmail.length} assignment${toEmail.length > 1 ? 's' : ''}`);
  });

  container.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [date, categoryId] = btn.dataset.delete.split(':');
      const assignment = all.find((a) => a.date === date && a.categoryId === categoryId);
      if (assignment && confirm(`Delete assignment: ${assignment.provider.name} — ${assignment.category.name} on ${date}?`)) {
        deleteAssignment(date, categoryId);
        selected.delete(`${date}:${categoryId}`);
        showToast('Assignment deleted');
        renderAssignments(container);
      }
    });
  });
}

function applyFilters(assignments) {
  return assignments.filter((a) => {
    if (filters.provider && a.providerId !== filters.provider) return false;
    if (filters.category && a.categoryId !== filters.category) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !a.provider.name.toLowerCase().includes(q) &&
        !a.category.name.toLowerCase().includes(q) &&
        !a.date.includes(q)
      ) {
        return false;
      }
    }
    return true;
  });
}