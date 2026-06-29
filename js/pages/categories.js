import { getCategories, addCategory, updateCategory, deleteCategory } from '../store.js';
import { TYPE_LABELS, showToast, escapeHtml, openModal } from '../utils.js';

export function renderCategories(container) {
  const categories = getCategories();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div class="page-icon teal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div>
          <h1 class="page-title">Categories</h1>
          <p class="page-subtitle">Create a new shift category and tag it as inpatient, outpatient, or off-shift.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Add Shift Category</div>
      <form class="form-row" id="add-category-form">
        <div class="form-group" style="flex: 2;">
          <input type="text" id="cat-name" class="form-input" placeholder="e.g. Swing" required>
        </div>
        <div class="form-group">
          <select id="cat-type" class="form-select">
            <option value="inpatient">Inpatient</option>
            <option value="outpatient">Outpatient</option>
            <option value="off-shift">Off-Shift</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary">+ Add</button>
      </form>
    </div>

    <div class="card">
      <div class="card-title">Shift Categories</div>
      ${categories.length === 0
        ? '<div class="empty-state">No categories yet.</div>'
        : `<p class="table-scroll-hint">Swipe horizontally to see more columns</p>
          <div class="table-scroll"><table class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Coverage Type</th>
                <th>Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${categories.map((cat) => `
                <tr>
                  <td>${escapeHtml(cat.name)}</td>
                  <td>${TYPE_LABELS[cat.type]}</td>
                  <td>${cat.order || '—'}</td>
                  <td><span class="status-badge status-${cat.status || 'active'}">${cat.status === 'inactive' ? 'Inactive' : 'Active'}</span></td>
                  <td class="actions-cell">
                    <button class="btn-action btn-action-edit" data-edit-cat="${cat.id}">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      Edit
                    </button>
                    <button class="btn-action btn-action-delete" data-delete-cat="${cat.id}" aria-label="Delete">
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

  container.querySelector('#add-category-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#cat-name').value;
    const type = container.querySelector('#cat-type').value;
    if (addCategory(name, type)) {
      showToast(`Category "${name.trim()}" added`);
      renderCategories(container);
    }
  });

  container.querySelectorAll('[data-edit-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = getCategories().find((c) => c.id === btn.dataset.editCat);
      if (!cat) return;
      openEditCategory(cat, container);
    });
  });

  container.querySelectorAll('[data-delete-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = getCategories().find((c) => c.id === btn.dataset.deleteCat);
      if (cat && confirm(`Delete category "${cat.name}"?`)) {
        deleteCategory(cat.id);
        showToast(`Category "${cat.name}" deleted`);
        renderCategories(container);
      }
    });
  });
}

function openEditCategory(cat, container) {
  openModal({
    title: 'Edit Category',
    bodyHtml: `
      <div class="form-group">
        <label>Name</label>
        <input type="text" name="name" class="form-input" value="${escapeHtml(cat.name)}" required>
      </div>
      <div class="form-group">
        <label>Coverage Type</label>
        <select name="type" class="form-select">
          <option value="inpatient" ${cat.type === 'inpatient' ? 'selected' : ''}>Inpatient</option>
          <option value="outpatient" ${cat.type === 'outpatient' ? 'selected' : ''}>Outpatient</option>
          <option value="off-shift" ${cat.type === 'off-shift' ? 'selected' : ''}>Off-Shift</option>
        </select>
      </div>
      <div class="form-group">
        <label>Order</label>
        <input type="number" name="order" class="form-input" value="${cat.order || 1}" min="1" required>
      </div>
      <div class="form-group">
        <label>Status</label>
        <select name="status" class="form-select">
          <option value="active" ${cat.status !== 'inactive' ? 'selected' : ''}>Active</option>
          <option value="inactive" ${cat.status === 'inactive' ? 'selected' : ''}>Inactive</option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary modal-cancel">Cancel</button>
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    `,
    onSubmit: (data) => {
      updateCategory(cat.id, data);
      showToast(`Category "${data.name}" updated`);
      renderCategories(container);
      return true;
    },
  });

  document.querySelector('.modal-cancel')?.addEventListener('click', () => {
    document.getElementById('modal-overlay')?.classList.remove('visible');
  });
}