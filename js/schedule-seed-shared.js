export const PROVIDER_IDS = {
  ME: 'prov-me',
  EJ: 'prov-ej',
  AM: 'prov-am',
  LB: 'prov-lb',
  NT: 'prov-nt',
  JH: 'prov-jh',
  RJ: 'prov-rj',
  AP: 'prov-ap',
  BB: 'prov-bb',
  MP: 'prov-mp',
};

export const CATEGORY_IDS = [
  'cat-1',  // 2300
  'cat-2',  // 2200
  'cat-3',  // Nights
  'cat-4',  // 1200
  'cat-5',  // Floor
  'cat-6',  // CALL
  'cat-7',  // Sh. Call
  'cat-8',  // Clinic/G
  'cat-9',  // Clinic/P
  'cat-10', // Clinic 1
  'cat-11', // Clinic 2
  'cat-12', // Off
  'cat-13', // PTO
  'cat-14', // CME
  'cat-15', // Vacation
];

export function resolveProvider(cell) {
  if (!cell || !cell.trim()) return null;
  const initials = cell.split('/')[0].trim();
  const lower = initials.toLowerCase();
  if (lower.includes('graduation') || lower.includes('patel to fellowship')) return null;
  return PROVIDER_IDS[initials] || null;
}

export function buildAssignmentsFromRows(year, month, rows) {
  const assignments = {};

  rows.forEach((row, index) => {
    const day = index + 1;
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayAssignments = {};

    row.forEach((cell, colIndex) => {
      const providerId = resolveProvider(cell);
      if (providerId) {
        dayAssignments[CATEGORY_IDS[colIndex]] = providerId;
      }
    });

    if (Object.keys(dayAssignments).length > 0) {
      assignments[dateStr] = dayAssignments;
    }
  });

  return assignments;
}

export const MANA_PROVIDERS = [
  { id: 'prov-me', name: 'Dr. Michael Eckles', specialty: 'Critical Care', email: 'michael.eckles@example.com', status: 'active' },
  { id: 'prov-ej', name: 'Dr. Edward Jackson', specialty: 'Critical Care', email: 'edward.jackson@example.com', status: 'active' },
  { id: 'prov-am', name: 'Dr. Allen Moseley', specialty: 'Critical Care', email: 'allen.moseley@example.com', status: 'active' },
  { id: 'prov-lb', name: 'Dr. Lindsey Barnes', specialty: 'Critical Care', email: 'lindsey.barnes@example.com', status: 'active' },
  { id: 'prov-nt', name: 'Dr. Nathan Tobey', specialty: 'Critical Care', email: 'nathan.tobey@example.com', status: 'active' },
  { id: 'prov-jh', name: 'Dr. Jennifer Hood', specialty: 'Critical Care', email: 'jennifer.hood@example.com', status: 'active' },
  { id: 'prov-rj', name: 'Dr. Ryan James', specialty: 'Critical Care', email: 'ryan.james@example.com', status: 'active' },
  { id: 'prov-ap', name: 'Dr. Akash Patel', specialty: 'Critical Care', email: 'akash.patel@example.com', status: 'active' },
  { id: 'prov-bb', name: 'Dr. Barrett Burger', specialty: 'Critical Care', email: 'barrett.burger@example.com', status: 'active' },
  { id: 'prov-mp', name: 'Dr. Marc Phan', specialty: 'Critical Care', email: 'marc.phan@example.com', status: 'active' },
];