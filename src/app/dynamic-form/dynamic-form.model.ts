export interface FieldSchema {
  label: string;
  name: string;
  type: string; // text | textarea | date | dropdown | multiselect | checkbox
  required?: boolean;
  validation?: { pattern?: string; message?: string };
  options?: string[];
  readonly?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  placeholder?: string;
}

export type FormValues = Record<string, string | number | boolean | Date>;