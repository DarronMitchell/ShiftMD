import { buildAssignmentsFromRows } from './schedule-seed-shared.js';

// MANA Critical Care Inpatient Schedule — May 2026 (31 days)
const MAY_2026_ROWS = [
  ['NT', 'MP', 'EJ', 'BB', 'AP', 'EJ', 'BB', 'RJ', 'AM', 'LB', 'ME', 'JH', '', '', ''],
  ['NT', '', '', 'BB', '', 'NT', 'BB', '', '', '', '', 'JH', '', '', ''],
  ['NT', '', '', 'BB', '', 'NT', 'BB', '', '', '', '', 'JH', '', '', ''],
  ['RJ', 'LB', 'ME', 'AP', 'BB', 'ME', '', 'AM', 'EJ', 'JH', 'NT', 'JH', '', '', ''],
  ['RJ', 'LB', 'ME', 'AP', 'BB', 'ME', '', 'AM', 'EJ', 'JH', 'NT', '', '', '', ''],
  ['RJ', 'LB', 'ME', 'AP', 'BB', 'ME', '', 'AM', 'EJ', 'JH', 'NT', '', '', '', ''],
  ['RJ', 'LB', 'ME', 'AP', 'BB', 'ME', '', 'AM', 'EJ', 'JH', 'NT', '', '', '', ''],
  ['RJ', 'LB', 'ME', 'AP', 'BB', 'ME', '', 'AM', 'EJ', '', 'NT', 'JH', '', '', ''],
  ['RJ', '', '', 'AP', '', 'RJ', 'AP', '', '', '', '', '', '', '', ''],
  ['RJ', '', '', 'AP', '', 'RJ', 'AP', '', '', '', '', '', '', '', ''],
  ['LB', 'BB', 'JH', 'EJ', 'ME', 'JH', '', 'AP', 'NT', 'AM', '', 'RJ', '', '', ''],
  ['LB', 'BB', 'JH', 'EJ', 'ME', 'JH', '', 'AP', 'NT', 'AM', '', 'RJ', '', '', ''],
  ['LB', 'BB', 'JH', 'EJ', 'ME', 'JH', '', 'AP', 'NT', 'AM', '', 'RJ', '', '', ''],
  ['LB', 'BB', 'JH', 'EJ', 'ME', 'JH', '', 'AP', 'NT', 'AM', '', 'RJ', '', '', ''],
  ['LB', 'BB', 'JH', 'EJ', 'ME', 'JH', '', 'AP', 'NT', 'AM', '', 'RJ', '', '', ''],
  ['LB', '', '', 'EJ', '', 'LB', 'EJ', '', '', '', '', 'RJ', '', '', ''],
  ['LB', '', '', 'EJ', '', 'LB', 'EJ', '', '', '', '', 'RJ', '', '', ''],
  ['AM', 'AP', 'NT', 'ME', 'JH', 'NT', '', 'EJ', 'RJ', 'BB', '', 'LB', '', '', ''],
  ['AM', 'AP', 'NT', 'ME', 'JH', 'NT', '', 'EJ', 'RJ', 'BB', '', 'LB', '', '', ''],
  ['AM', 'AP', 'NT', 'ME', 'JH', 'NT', '', 'EJ', 'RJ', 'BB', '', 'LB', '', '', ''],
  ['AM', 'AP', 'NT', 'ME', 'JH', 'NT', '', 'EJ', 'RJ', 'BB', '', 'LB', '', '', ''],
  ['AM', 'AP', 'NT', 'ME', 'JH', 'NT', '', 'EJ', 'RJ', 'BB', '', 'LB', '', '', ''],
  ['AM', '', '', 'ME', 'JH', 'NT', 'ME', 'AM', 'AM', '', '', 'LB', '', '', ''],
  ['AM', '', '', 'ME', '', 'AM', 'ME', 'AM', 'AM', '', '', 'LB', '', '', ''],
  ['AM', '', '', 'ME', '', 'AM', 'ME', '', '', '', '', 'LB', '', '', ''],
  ['BB', 'MP', 'EJ', 'JH', 'NT', 'EJ', '', 'RJ', 'AP', 'LB', 'ME', 'AM', '', '', ''],
  ['BB', 'MP', 'EJ', 'JH', 'NT', 'EJ', '', 'RJ', 'AP', 'LB', 'ME', 'AM', '', '', ''],
  ['BB', 'MP', 'EJ', 'JH', 'NT', 'EJ', '', 'RJ', 'AP', 'LB', 'ME', 'AM', '', '', ''],
  ['BB', 'MP', 'EJ', 'JH', 'NT', 'EJ', '', 'RJ', 'AP', 'LB', 'ME', 'AM', '', '', ''],
  ['BB', '', '', 'JH', 'NT', 'BB', 'JH', '', '', '', '', 'AM', '', '', ''],
  ['BB', '', '', 'JH', '', 'BB', 'JH', '', '', '', '', 'AM', '', '', ''],
];

export function buildMay2026Assignments() {
  return buildAssignmentsFromRows(2026, 5, MAY_2026_ROWS);
}