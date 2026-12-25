import { Injectable, Provider } from '@angular/core';

/**
 * Every user-facing string rendered by Lucernario components.
 * Override it at bootstrap: `provideLcIntl({ close: 'Cerrar', ... })`.
 */
@Injectable({ providedIn: 'root' })
export class LcIntl {
  close = 'Close';
  dismiss = 'Dismiss';
  copy = 'Copy';
  copied = 'Copied';
  showPassword = 'Show password';
  hidePassword = 'Hide password';
  removeChip = 'Remove';
  required = 'required';
  optional = 'Optional';
  loading = 'Loading';
  otpDigitLabel = (index: number, length: number) => `Digit ${index + 1} of ${length}`;

  // Transfers and files
  removeTag = 'Remove tag';
  partsLabel = (done: number, total: number) => `${done} of ${total} parts`;

  // Paginator
  itemsPerPage = 'Items per page';
  firstPage = 'First page';
  previousPage = 'Previous page';
  nextPage = 'Next page';
  lastPage = 'Last page';
  rangeLabel = (page: number, pageSize: number, length: number): string => {
    if (length === 0 || pageSize === 0) return `0 / ${length}`;
    const start = page * pageSize;
    const end = Math.min(start + pageSize, length);
    return `${start + 1}–${end} / ${length}`;
  };

  // Sort
  sortAscending = 'Sorted ascending';
  sortDescending = 'Sorted descending';

  // Datepicker
  openCalendar = 'Open calendar';
  calendarLabel = 'Calendar';
  previousMonth = 'Previous month';
  nextMonth = 'Next month';
  previousYear = 'Previous year';
  nextYear = 'Next year';
  previousYears = 'Previous 24 years';
  nextYears = 'Next 24 years';
  switchToMonthView = 'Choose date';
  switchToYearView = 'Choose month and year';
  today = 'Today';

  // Stepper
  stepOptional = 'Optional';
  stepCompleted = 'Completed';
  stepError = 'Error';
  stepPosition = (index: number, length: number) => `Step ${index + 1} of ${length}`;
}

/** Overrides some or all of the default strings. */
export function provideLcIntl(strings: Partial<LcIntl>): Provider {
  return { provide: LcIntl, useFactory: () => Object.assign(new LcIntl(), strings) };
}
