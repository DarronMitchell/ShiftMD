import {
  getActiveCategories,
  getActiveProviders,
  getAssignmentsForDate,
  saveDayAssignments,
  getTotalShiftCount,
} from '../store.js';
import {
  formatDateLong,
  formatDateShort,
  toISODate,
  parseISODate,
  addDays,
  TYPE_LABELS,
  TYPE_DESCRIPTIONS,
  showToast,
} from '../utils.js';

let currentDate = new Date(2026, 5, 26);
let draftAssignments = {};

const COVERAGE_ORDER = ['inpatient', 'outpatient', 'off-shift'];

export function renderSchedule(container) {
  const dateStr = toISODate(currentDate);
  draftAssignments = getAssignmentsForDate(dateStr);
  const total = getTotalShiftCount();
  const assigned = Object.values(draftAssignments).filter(Boolean).length;

  container.innerHTML = `
    <div class="schedule-hero">
      <div class="schedule-hero-left">
        <div class="hero-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          Daily Schedule
        </div>
        <div class="hero-date">${formatDateLong(currentDate)}</div>
        <div class="hero-status">${assigned} of ${total} shifts assigned</div>
      </div>
      <div class="schedule-hero-right">
        <button class="date-nav-btn" id="prev-day" aria-label="Previous day">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="date-input-wrap">
          <svg class="cal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <input type="date" class="date-input" id="date-picker" value="${dateStr}">
        </div>
        <button class="date-nav-btn" id="next-day" aria-label="Next day">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <button class="btn btn-primary" id="save-schedule">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          Save
        </button>
      </div>
    </div>
    ${COVERAGE_ORDER.map((type) => renderCoverageSection(type)).join('')}
  `;

  bindEvents(container);
}

function renderCoverageSection(type) {
  const categories = getActiveCategories(type);
  if (categories.length === 0) return '';

  const providers = getActiveProviders();
  const label = TYPE_LABELS[type];
  const badgeClass = `badge-${type}`;

  const shifts = categories
    .map((cat) => {
      const selected = draftAssignments[cat.id] || '';
      const options = providers
        .map(
          (p) =>
            `<option value="${p.id}"${p.id === selected ? ' selected' : ''}>${p.name}</option>`
        )
        .join('');
      return `
        <div class="shift-card">
          <div class="shift-label">${cat.name}</div>
          <select class="shift-select" data-category="${cat.id}">
            <option value="">— Unassigned —</option>
            ${options}
          </select>
        </div>
      `;
    })
    .join('');

  return `
    <section class="coverage-section">
      <div class="coverage-header">
        <h2>${label} Coverage</h2>
        <span class="badge ${badgeClass}">${label}</span>
      </div>
      <p class="coverage-desc">${TYPE_DESCRIPTIONS[type]}</p>
      <div class="shift-grid shift-grid-2col">${shifts}</div>
    </section>
  `;
}

function bindEvents(container) {
  container.querySelector('#prev-day').addEventListener('click', () => {
    currentDate = addDays(currentDate, -1);
    renderSchedule(container);
  });

  container.querySelector('#next-day').addEventListener('click', () => {
    currentDate = addDays(currentDate, 1);
    renderSchedule(container);
  });

  container.querySelector('#date-picker').addEventListener('change', (e) => {
    currentDate = parseISODate(e.target.value);
    renderSchedule(container);
  });

  container.querySelectorAll('.shift-select').forEach((select) => {
    select.addEventListener('change', (e) => {
      const catId = e.target.dataset.category;
      const val = e.target.value;
      if (val) draftAssignments[catId] = val;
      else delete draftAssignments[catId];
      updateStatus(container);
    });
  });

  container.querySelector('#save-schedule').addEventListener('click', () => {
    const dateStr = toISODate(currentDate);
    saveDayAssignments(dateStr, draftAssignments);
    showToast(`Schedule saved for ${formatDateShort(currentDate)}`);
    renderSchedule(container);
  });
}

function updateStatus(container) {
  const total = getTotalShiftCount();
  const assigned = Object.values(draftAssignments).filter(Boolean).length;
  const status = container.querySelector('.hero-status');
  if (status) status.textContent = `${assigned} of ${total} shifts assigned`;
}