import {
  getProviders,
  addProvider,
  updateProvider,
  deleteProvider,
  SPECIALTIES,
} from '../store.js';
import { showToast, escapeHtml } from '../utils.js';

let editingId = null;

function specialtyOptions(current) {
  const list = [...SPECIALTIES];
  if (current && !list.includes(current)) list.unshift(current);
  return list
    .map((s) => `<option value="${escapeHtml(s)}" ${s === current ? 'selected' : ''}>${escapeHtml(s)}</option>`)
    .join('');
}

function renderProviderRow(p) {
  if (editingId === p.id) {
    return `
      <tr class="edit-row">
        <td><input type="text" class="form-input table-input" id="edit-name" value="${escapeHtml(p.name)}" required></td>
        <td>
          <select class="form-select table-input" id="edit-specialty">
            ${specialtyOptions(p.specialty)}
          </select>
        </td>
        <td><input type="email" class="form-input table-input" id="edit-email" value="${escapeHtml(p.email || '')}"></td>
        <td>
          <select class="form-select table-input" id="edit-status">
            <option value="active" ${p.status === 'active' ? 'selected' : ''}>Active</option>
            <option value="inactive" ${p.status === 'inactive' ? 'selected' : ''}>Inactive</option>
          </select>
        </td>
        <td class="actions-cell">
          <button class="btn-action btn-action-edit" id="save-edit" data-id="${p.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            Save
          </button>
          <button class="btn-action btn-action-cancel" id="cancel-edit">
            Cancel
          </button>
        </td>
      </tr>
    `;
  }

  return `
    <tr>
      <td>${escapeHtml(p.name)}</td>
      <td>${escapeHtml(p.specialty || '—')}</td>
      <td>${escapeHtml(p.email || '—')}</td>
      <td><span class="status-badge status-${p.status || 'active'}">${p.status === 'inactive' ? 'Inactive' : 'Active'}</span></td>
      <td class="actions-cell">
        <button class="btn-action btn-action-edit" data-edit-prov="${p.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Edit
        </button>
        <button class="btn-action btn-action-delete" data-delete-prov="${p.id}" aria-label="Delete">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
        </button>
      </td>
    </tr>
  `;
}

export function renderProviders(container) {
  const providers = getProviders();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div class="page-icon teal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        </div>
        <div>
          <h1 class="page-title">Providers</h1>
          <p class="page-subtitle">Maintain physicians available for coverage assignments.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Add Provider</div>
      <form class="form-row" id="add-provider-form">
        <div class="form-group" style="flex: 2;">
          <input type="text" id="prov-name" class="form-input" placeholder="e.g. Dr. Avery Jones" required>
        </div>
        <div class="form-group">
          <select id="prov-specialty" class="form-select">
            ${SPECIALTIES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn btn-primary">+ Add</button>
      </form>
    </div>

    <div class="card">
      <div class="card-title">Provider Roster</div>
      ${providers.length === 0
        ? '<div class="empty-state">No providers yet. Add one above to get started.</div>'
        : `<p class="table-scroll-hint">Swipe horizontally to see more columns</p>
          <div class="table-scroll"><table class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialty</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${providers.map((p) => renderProviderRow(p)).join('')}
            </tbody>
          </table></div>`
      }
    </div>
  `;

  container.querySelector('#add-provider-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#prov-name').value;
    const specialty = container.querySelector('#prov-specialty').value;
    const email = name.trim()
      ? `${name.trim().replace(/^Dr\.\s*/i, '').toLowerCase().replace(/\s+/g, '.')}@example.com`
      : '';
    if (addProvider(name, specialty, email)) {
      showToast(`Provider "${name.trim()}" added`);
      renderProviders(container);
    }
  });

  container.querySelectorAll('[data-edit-prov]').forEach((btn) => {
    btn.addEventListener('click', () => {
      editingId = btn.dataset.editProv;
      renderProviders(container);
    });
  });

  container.querySelector('#save-edit')?.addEventListener('click', () => {
    const id = container.querySelector('#save-edit').dataset.id;
    const name = container.querySelector('#edit-name').value.trim();
    if (!name) {
      showToast('Name is required');
      return;
    }
    updateProvider(id, {
      name,
      specialty: container.querySelector('#edit-specialty').value,
      email: container.querySelector('#edit-email').value,
      status: container.querySelector('#edit-status').value,
    });
    editingId = null;
    showToast(`Provider "${name}" updated`);
    renderProviders(container);
  });

  container.querySelector('#cancel-edit')?.addEventListener('click', () => {
    editingId = null;
    renderProviders(container);
  });

  container.querySelectorAll('[data-delete-prov]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prov = getProviders().find((p) => p.id === btn.dataset.deleteProv);
      if (prov && confirm(`Delete provider "${prov.name}"?`)) {
        if (editingId === prov.id) editingId = null;
        deleteProvider(prov.id);
        showToast(`Provider "${prov.name}" deleted`);
        renderProviders(container);
      }
    });
  });
}