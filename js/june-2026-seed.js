import { buildAssignmentsFromRows, MANA_PROVIDERS } from './schedule-seed-shared.js';

// MANA Critical Care Inpatient Schedule — June 2026 (30 days)
const JUNE_2026_ROWS = [
  ['AP', 'EJ', 'ME', 'NT', 'RJ', 'ME', '', 'AM', 'JH', 'LB', 'BB', '', 'JH', '', ''],
  ['AP', 'EJ', 'ME', 'NT', 'RJ', 'ME', '', 'AM', 'JH', 'LB', 'BB', '', 'JH', '', ''],
  ['AP', 'EJ', 'ME', 'NT', 'RJ', 'ME', '', 'AM', 'JH', 'LB', 'BB', '', '', '', ''],
  ['AP', 'EJ', 'ME', 'NT', 'RJ', 'ME', '', 'AM', 'JH', 'LB', 'BB', '', '', '', ''],
  ['AP', 'EJ', 'ME', 'NT', 'RJ', 'ME', '', 'AM', '', 'LB', 'BB', '', 'JH', '', ''],
  ['AP', '', 'NT', '', '', 'AP', 'NT', '', '', '', '', '', '', '', ''],
  ['AP', '', 'NT', '', '', 'AP', 'NT', '', '', '', '', '', '', '', ''],
  ['EJ', 'MP', 'ME', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', '', 'AP', 'NT', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', '', 'AP', 'NT', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', '', 'AP', '', 'BB', 'NT', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'AP', '', '', 'AP', 'BB', 'NT', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', '', '', '', 'AP', 'BB', 'NT', ''],
  ['EJ', '', '', 'RJ', 'LB', 'EJ', 'RJ', '', '', '', '', 'AP', 'BB', 'NT', ''],
  ['EJ', '', '', 'RJ', '', 'EJ', 'RJ', '', '', '', '', 'AP', 'BB', 'NT', ''],
  ['ME', 'NT', 'AP', 'LB', 'AM', 'AP', '', 'RJ', 'JH', '', '', 'EJ', 'BB', 'JH', ''],
  ['ME', 'NT', 'AP', 'LB', 'AM', 'AP', '', 'JH', 'RJ', '', '', 'EJ', 'BB', '', ''],
  ['ME', 'NT', 'AP', 'LB', 'AM', 'AP', '', 'JH', 'RJ', '', '', 'EJ', 'BB', '', ''],
  ['ME', 'NT', 'AP', 'LB', 'AM', 'AP', '', 'JH', 'RJ', '', '', 'EJ', 'BB', 'JH', ''],
  ['ME', 'NT', 'AP', 'LB', 'AM', 'AP', '', '', '', '', '', 'EJ', 'BB', '', ''],
  ['ME', '', '', 'LB', '', 'ME', 'LB', '', '', '', '', 'EJ', 'BB', '', ''],
  ['ME', '', '', 'LB', '', 'ME', 'LB', '', '', '', '', 'EJ', 'BB', '', ''],
  ['JH', 'MP', 'BB', 'AM', 'RJ', 'BB', '', 'NT', 'LB', 'AP', '', 'EJ', 'ME', '', ''],
  ['JH', 'MP', 'BB', 'AM', 'RJ', 'BB', '', 'NT', 'LB', 'AP', '', 'EJ', 'ME', '', ''],
  ['JH', 'MP', 'BB', 'AM', 'RJ', 'BB', '', 'NT', 'LB', 'AP', '', 'EJ', 'ME', '', ''],
  ['JH', 'MP', 'BB', 'AM', 'RJ', 'BB', '', 'NT', 'LB', '', '', 'EJ', 'ME', '', ''],
  ['JH', 'MP', 'BB', 'AM', 'RJ', 'BB', '', 'NT', 'LB', '', '', 'EJ', 'ME', '', ''],
  ['JH', '', '', 'BB', '', 'JH', 'BB', '', '', '', '', 'EJ', 'ME', '', ''],
  ['JH', '', '', 'BB', '', 'JH', 'BB', '', '', '', '', 'EJ', 'ME', 'BB', ''],
  ['NT', 'LB', 'EJ', 'AM', 'RJ', 'EJ', '', '', '', '', '', 'JH', 'ME', 'BB', ''],
  ['NT', 'LB', 'EJ', 'AM', 'RJ', 'EJ', '', '', '', '', '', 'JH', 'ME', 'BB', ''],
];

export function buildJune2026Assignments() {
  return buildAssignmentsFromRows(2026, 6, JUNE_2026_ROWS);
}

export const JUNE_2026_PROVIDERS = MANA_PROVIDERS;