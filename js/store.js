import { buildJune2026Assignments, JUNE_2026_PROVIDERS } from './june-2026-seed.js';
import { buildMay2026Assignments } from './may-2026-seed.js';
import { buildApril2026Assignments } from './april-2026-seed.js';

const STORAGE_KEY = 'shiftmd-data-v6';

export const SPECIALTIES = [
  'Critical Care',
  'Hospital Medicine',
  'Internal Medicine',
  'Emergency Medicine',
  'Cardiology',
  'Pulmonology',
  'Family Medicine',
  'Neurology',
];

const DEFAULT_CATEGORIES = [
  { id: 'cat-1', name: '2300', type: 'inpatient', order: 1, status: 'active' },
  { id: 'cat-2', name: '2200', type: 'inpatient', order: 2, status: 'active' },
  { id: 'cat-3', name: 'Nights', type: 'inpatient', order: 3, status: 'active' },
  { id: 'cat-4', name: '1200', type: 'inpatient', order: 4, status: 'active' },
  { id: 'cat-5', name: 'Floor', type: 'inpatient', order: 5, status: 'active' },
  { id: 'cat-6', name: 'CALL', type: 'inpatient', order: 6, status: 'active' },
  { id: 'cat-7', name: 'Sh. Call', type: 'inpatient', order: 7, status: 'active' },
  { id: 'cat-8', name: 'Clinic/G', type: 'outpatient', order: 8, status: 'active' },
  { id: 'cat-9', name: 'Clinic/P', type: 'outpatient', order: 9, status: 'active' },
  { id: 'cat-10', name: 'Clinic 1', type: 'outpatient', order: 10, status: 'active' },
  { id: 'cat-11', name: 'Clinic 2', type: 'outpatient', order: 11, status: 'active' },
  { id: 'cat-12', name: 'Off', type: 'off-shift', order: 12, status: 'active' },
  { id: 'cat-13', name: 'PTO', type: 'off-shift', order: 13, status: 'active' },
  { id: 'cat-14', name: 'CME', type: 'off-shift', order: 14, status: 'active' },
  { id: 'cat-15', name: 'Vacation', type: 'off-shift', order: 15, status: 'active' },
];

const DEFAULT_PROVIDERS = JUNE_2026_PROVIDERS.map((p) => ({ ...p }));

const DEFAULT_ASSIGNMENTS = {
  ...buildApril2026Assignments(),
  ...buildMay2026Assignments(),
  ...buildJune2026Assignments(),
};

function normalizeProvider(p) {
  return {
    ...p,
    specialty: p.specialty || 'Hospital Medicine',
    email: p.email || '',
    status: p.status || 'active',
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      data.providers = (data.providers || []).map(normalizeProvider);
      data.categories = (data.categories || []).map((c) => ({
        order: 0,
        status: 'active',
        ...c,
        status: c.status || 'active',
      }));
      return data;
    }
  } catch {
    /* use defaults */
  }
  return {
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    providers: DEFAULT_PROVIDERS.map((p) => ({ ...p })),
    assignments: JSON.parse(JSON.stringify(DEFAULT_ASSIGNMENTS)),
  };
}

let state = load();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function nextCategoryOrder() {
  if (state.categories.length === 0) return 1;
  return Math.max(...state.categories.map((c) => c.order || 0)) + 1;
}

function sortCategories(cats) {
  return [...cats].sort((a, b) => (a.order || 0) - (b.order || 0));
}

export function getCategories(type) {
  const cats = sortCategories(state.categories);
  return type ? cats.filter((c) => c.type === type) : cats;
}

export function getActiveCategories(type) {
  return getCategories(type).filter((c) => c.status === 'active');
}

export function addCategory(name, type) {
  const trimmed = name.trim();
  if (!trimmed) return null;
  const category = {
    id: generateId('cat'),
    name: trimmed,
    type,
    order: nextCategoryOrder(),
    status: 'active',
  };
  state.categories.push(category);
  persist();
  return category;
}

export function updateCategory(id, updates) {
  const cat = state.categories.find((c) => c.id === id);
  if (!cat) return null;
  if (updates.name !== undefined) cat.name = updates.name.trim();
  if (updates.type !== undefined) cat.type = updates.type;
  if (updates.order !== undefined) cat.order = Number(updates.order);
  if (updates.status !== undefined) cat.status = updates.status;
  persist();
  return cat;
}

export function deleteCategory(id) {
  state.categories = state.categories.filter((c) => c.id !== id);
  for (const date of Object.keys(state.assignments)) {
    delete state.assignments[date][id];
    if (Object.keys(state.assignments[date]).length === 0) {
      delete state.assignments[date];
    }
  }
  persist();
}

export function getProviders() {
  return [...state.providers];
}

export function getActiveProviders() {
  return state.providers.filter((p) => p.status === 'active');
}

export function addProvider(name, specialty, email) {
  const trimmed = name.trim();
  if (!trimmed) return null;
  const provider = {
    id: generateId('prov'),
    name: trimmed,
    specialty: specialty || 'Hospital Medicine',
    email: email || '',
    status: 'active',
  };
  state.providers.push(provider);
  persist();
  return provider;
}

export function updateProvider(id, updates) {
  const prov = state.providers.find((p) => p.id === id);
  if (!prov) return null;
  if (updates.name !== undefined) prov.name = updates.name.trim();
  if (updates.specialty !== undefined) prov.specialty = updates.specialty;
  if (updates.email !== undefined) prov.email = updates.email.trim();
  if (updates.status !== undefined) prov.status = updates.status;
  persist();
  return prov;
}

export function deleteProvider(id) {
  state.providers = state.providers.filter((p) => p.id !== id);
  for (const date of Object.keys(state.assignments)) {
    for (const catId of Object.keys(state.assignments[date])) {
      if (state.assignments[date][catId] === id) {
        delete state.assignments[date][catId];
      }
    }
    if (Object.keys(state.assignments[date]).length === 0) {
      delete state.assignments[date];
    }
  }
  persist();
}

export function getProviderById(id) {
  return state.providers.find((p) => p.id === id) || null;
}

export function getCategoryById(id) {
  return state.categories.find((c) => c.id === id) || null;
}

export function getAssignmentsForDate(dateStr) {
  return { ...(state.assignments[dateStr] || {}) };
}

export function saveDayAssignments(dateStr, dayAssignments) {
  const filtered = {};
  for (const [catId, provId] of Object.entries(dayAssignments)) {
    if (provId) filtered[catId] = provId;
  }
  if (Object.keys(filtered).length === 0) {
    delete state.assignments[dateStr];
  } else {
    state.assignments[dateStr] = filtered;
  }
  persist();
}

export function deleteAssignment(date, categoryId) {
  if (!state.assignments[date]) return;
  delete state.assignments[date][categoryId];
  if (Object.keys(state.assignments[date]).length === 0) {
    delete state.assignments[date];
  }
  persist();
}

export function getAllAssignments() {
  const results = [];
  for (const [date, cats] of Object.entries(state.assignments)) {
    for (const [categoryId, providerId] of Object.entries(cats)) {
      const category = getCategoryById(categoryId);
      const provider = getProviderById(providerId);
      if (category && provider) {
        results.push({
          date,
          categoryId,
          providerId,
          category,
          provider,
          status: 'scheduled',
          key: `${date}:${categoryId}`,
        });
      }
    }
  }
  return results.sort((a, b) => b.date.localeCompare(a.date));
}

export function getAssignmentsForMonth(year, month) {
  const prefix = `${year}-${String(month).padStart(2, '0')}`;
  const results = [];
  for (const [date, cats] of Object.entries(state.assignments)) {
    if (date.startsWith(prefix)) {
      for (const [categoryId, providerId] of Object.entries(cats)) {
        results.push({ date, categoryId, providerId });
      }
    }
  }
  return results;
}

export function getTotalShiftCount() {
  return getActiveCategories().length;
}