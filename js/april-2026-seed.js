import { buildAssignmentsFromRows } from './schedule-seed-shared.js';

// MANA Critical Care Inpatient Schedule — April 2026 (30 days, starts Wed Apr 1)
// Columns: 2300, 2200, Nights, 1200, Floor, CALL, Sh.Call,
//          Clinic/G, Clinic/P, Clinic 1, Clinic 2, Off, PTO, CME, Vacation
const APRIL_2026_ROWS = [
  // Apr 1–5 (W–SU)
  ['AP', 'ME', 'LB', 'NT', 'EJ', 'LB', '', 'RJ', 'JH', 'AM', 'BB', '', 'JH', '', ''],
  ['AP', 'ME', 'LB', 'NT', 'EJ', 'LB', '', 'RJ', 'JH', 'AM', 'BB', '', '', '', ''],
  ['AP', 'ME', 'LB', 'NT', 'EJ', 'LB', '', 'RJ', '', 'AM', 'BB', '', 'JH', '', ''],
  ['AP', '', '', 'NT', '', 'AP', 'NT', '', '', '', '', '', '', '', ''],
  ['AP', '', '', 'NT', '', 'AP', 'NT', '', '', '', '', '', '', '', ''],
  // Apr 6–12 (M–SU)
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', 'NT', 'AP', '', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', 'NT', 'AP', '', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', 'NT', 'AP', '', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', 'NT', 'AP', '', '', ''],
  ['EJ', 'JH', 'AM', 'RJ', 'LB', 'AM', '', 'ME', 'BB', '', 'NT', 'AP', '', '', ''],
  ['EJ', '', '', 'RJ', '', 'EJ', 'RJ', '', '', '', '', 'AP', '', '', ''],
  ['EJ', '', '', 'RJ', '', 'EJ', 'RJ', '', '', '', '', 'AP', '', '', ''],
  // Apr 13–19 (M–SU)
  ['ME', 'NT', 'BB', 'LB', 'AM', 'BB', '', '', 'JH', 'AP', 'RJ', 'EJ', 'JH', '', ''],
  ['ME', 'NT', 'BB', 'LB', 'AM', 'BB', '', 'JH', 'AP', 'RJ', '', 'EJ', '', '', ''],
  ['ME', 'NT', 'BB', 'LB', 'AM', 'BB', '', 'JH', 'AP', 'RJ', '', 'EJ', '', '', ''],
  ['ME', 'NT', 'BB', 'LB', 'AM', 'BB', '', 'JH', 'AP', 'RJ', '', 'EJ', 'JH', '', ''],
  ['ME', 'NT', 'BB', 'LB', 'AM', 'BB', '', '', 'AP', 'RJ', '', 'EJ', 'JH', '', ''],
  ['ME', '', '', 'LB', '', 'ME', 'LB', '', '', '', '', 'EJ', '', '', ''],
  ['ME', '', '', 'LB', '', 'ME', 'LB', '', '', '', '', 'EJ', '', '', ''],
  // Apr 20–26 (M–SU)
  ['JH', 'LB', 'AP', 'AM', 'BB', 'AP', '', 'NT', 'RJ', 'EJ', '', 'ME', '', '', ''],
  ['JH', 'LB', 'AP', 'AM', 'BB', 'AP', '', 'NT', 'RJ', 'EJ', '', 'ME', '', '', ''],
  ['JH', 'LB', 'AP', 'AM', 'BB', 'AP', '', 'NT', 'RJ', 'EJ', '', 'ME', '', '', ''],
  ['JH', 'LB', 'AP', 'AM', 'BB', 'AP', '', 'NT', 'RJ', 'EJ', '', 'ME', '', '', ''],
  ['JH', 'LB', 'AP', '', 'BB', 'AP', '', 'NT', 'RJ', 'EJ', '', 'ME', '', '', ''],
  ['JH', '', '', 'AM', '', 'JH', 'AM', '', '', '', '', 'ME', '', '', ''],
  ['JH', '', '', 'AM', '', 'JH', 'AM', '', '', '', '', 'ME', '', '', ''],
  // Apr 27–30 (M–TH)
  ['NT', 'JH', 'EJ', 'BB', 'AP', 'EJ', '', 'RJ', 'AM', 'LB', 'ME', 'JH', '', '', ''],
  ['NT', 'MP', 'EJ', 'BB', 'AP', 'EJ', '', 'RJ', 'AM', 'LB', 'ME', 'JH', '', '', ''],
  ['NT', 'MP', 'EJ', 'BB', 'AP', 'EJ', '', 'RJ', 'AM', 'LB', 'ME', 'JH', '', '', ''],
  ['NT', 'MP', 'EJ', 'BB', 'AP', 'EJ', '', 'RJ', 'AM', 'LB', 'ME', 'JH', '', '', ''],
];

export function buildApril2026Assignments() {
  return buildAssignmentsFromRows(2026, 4, APRIL_2026_ROWS);
}