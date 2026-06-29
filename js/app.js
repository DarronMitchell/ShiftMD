import { renderSchedule } from './pages/schedule.js';
import { renderAssignments } from './pages/assignments.js';
import { renderMonthlyReport } from './pages/monthly-report.js';
import { renderProviders } from './pages/providers.js';
import { renderCategories } from './pages/categories.js';

const pages = {
  schedule: renderSchedule,
  assignments: renderAssignments,
  'monthly-report': renderMonthlyReport,
  providers: renderProviders,
  categories: renderCategories,
};

const main = document.getElementById('main-content');
const navItems = document.querySelectorAll('.nav-item');

function getPageFromHash() {
  const hash = location.hash.slice(1) || 'schedule';
  return pages[hash] ? hash : 'schedule';
}

function navigate(page) {
  const render = pages[page];
  if (!render) return;

  navItems.forEach((item) => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  render(main);
}

function init() {
  window.addEventListener('hashchange', () => navigate(getPageFromHash()));

  if (!location.hash) {
    location.hash = 'schedule';
  } else {
    navigate(getPageFromHash());
  }
}

init();