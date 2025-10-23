import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { FieldSchema, FormValues } from './dynamic-form.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'dynamic-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.scss'
})

export class DynamicForm implements OnChanges {
  @Input() schema: { title?: string; fields: FieldSchema[] } | null = null;
  @Output() submitted = new EventEmitter<FormValues>();


  form: FormGroup;
  built = false;


  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {
    const group: any = {};
    this.schema?.fields.forEach(f => {
      group[f.name] = f.required ? new FormControl('', Validators.required) : new FormControl('');
    });
    this.form = new FormGroup(group);
  }


  ngOnChanges(changes: SimpleChanges) {
    if (changes['schema']) {
      this.buildForm();
    }
  }


  buildForm() {
    this.form = this.fb.group({});
    if (!this.schema) return;


    for (const f of this.schema.fields) {
      if (f.hidden) continue;
      const validators = [];
      if (f.required) validators.push(Validators.required);
      if (f.validation?.pattern) validators.push(Validators.pattern(f.validation.pattern));


      let defaultValue: any = null;
      if (f.type === 'checkbox') defaultValue = false;
      if (f.type === 'multiselect') defaultValue = [];


      const control = new FormControl({ value: defaultValue, disabled: !!f.disabled }, validators);
      this.form.addControl(f.name, control);
    }
    this.built = true;
  }


  getControl(name: string): FormControl {
    return this.form.get(name) as FormControl;
  }


  showError(field: FieldSchema): string | null {
    const ctrl = this.getControl(field.name);
    if (!ctrl || !ctrl.touched) return null;


    if (ctrl.hasError('required')) return 'This field is required.';
    if (ctrl.hasError('pattern')) return field.validation?.message || 'Invalid format.';
    return null;
  }


  onSubmit() {
    if (!this.form) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitted.emit(this.form.getRawValue());

    this.showSuccessMessage();

    this.form.reset();
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  showSuccessMessage() {
    this.snackBar.open('✅ Form submitted successfully!', 'Close', {
      duration: 3000, // 3 seconds
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['success-snackbar']
    });
  }
}