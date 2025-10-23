import { Component, signal } from '@angular/core';
import { DynamicForm } from './dynamic-form/dynamic-form';
import { FormValues } from './dynamic-form/dynamic-form.model';
import { environment } from '../environments/environment';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule, 
    DynamicForm
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  schema = environment.formSchema;

  formValues: FormValues | null = null;

  handleFormSubmit(formValues: FormValues) {
    this.formValues = formValues;
  }

  resetForm() {
    this.formValues = null;
  }
}
