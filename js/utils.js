export function formatDateLong(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date) {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const y = date.getFullYear();
  return `${m}/${d}/${y}`;
}

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISODate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

export function getDayLabel(day, year, month) {
  const date = new Date(year, month - 1, day);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  return `${day} · ${weekday}`;
}

export function formatProviderShort(name) {
  if (!name) return '';
  const cleaned = name.replace(/^Dr\.\s*/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return name;
  if (parts.length === 1) return parts[0];
  const firstInitial = parts[0][0].toUpperCase();
  const lastName = parts[parts.length - 1];
  return `${firstInitial}. ${lastName}`;
}

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const TYPE_LABELS = {
  inpatient: 'Inpatient',
  outpatient: 'Outpatient',
  'off-shift': 'Off-Shift',
};

export const TYPE_DESCRIPTIONS = {
  inpatient: 'Hospital-based shifts and call coverage.',
  outpatient: 'Clinic and ambulatory coverage.',
  'off-shift': 'Time off, PTO, and non-clinical days.',
};

export function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function openModal({ title, bodyHtml, onSubmit }) {
  let overlay = document.getElementById('modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h2 class="modal-title">${escapeHtml(title)}</h2>
        <button class="modal-close" type="button" aria-label="Close">&times;</button>
      </div>
      <form class="modal-body" id="modal-form">${bodyHtml}</form>
    </div>
  `;

  const close = () => overlay.classList.remove('visible');

  overlay.querySelector('.modal-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  overlay.querySelector('#modal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    if (onSubmit(data, form)) close();
  });

  overlay.classList.add('visible');
}

export function downloadExcelCsv(filename, headers, rows) {
  const escapeCell = (value) => {
    const s = String(value ?? '');
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const csv = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\r\n');

  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

export function emailMonthlyReport({ monthLabel, year, headers, rows, recipientEmails }) {
  const subject = `ShiftMD Monthly Coverage Report — ${monthLabel} ${year}`;
  const headerLine = headers.join('\t');
  const bodyLines = rows.map((row) => row.join('\t'));
  const body = [
    `ShiftMD Monthly Coverage Report`,
    `${monthLabel} ${year}`,
    '',
    headerLine,
    ...bodyLines,
  ].join('\n');

  const params = new URLSearchParams();
  if (recipientEmails.length) params.set('bcc', recipientEmails.join(','));
  params.set('subject', subject);
  params.set('body', body);

  window.location.href = `mailto:?${params.toString()}`;
}

export function emailAssignments(assignments) {
  if (assignments.length === 0) return;

  const emails = [...new Set(assignments.map((a) => a.provider.email).filter(Boolean))];
  const subject = 'ShiftMD Coverage Assignments';
  const body = assignments
    .map((a) => `${a.date} — ${a.provider.name} — ${a.category.name} [Scheduled]`)
    .join('\n');

  const params = new URLSearchParams();
  if (emails.length) params.set('bcc', emails.join(','));
  params.set('subject', subject);
  params.set('body', body);

  window.location.href = `mailto:?${params.toString()}`;
}