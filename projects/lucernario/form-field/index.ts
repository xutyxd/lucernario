export * from './form-field-control';
export * from './form-field';

import { LcError, LcFormField, LcHint, LcLabel } from './form-field';
export const LC_FORM_FIELD_DIRECTIVES = [LcFormField, LcLabel, LcHint, LcError] as const;
