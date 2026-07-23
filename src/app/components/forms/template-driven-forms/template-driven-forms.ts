import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-template-driven-forms',
  imports: [FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatIconModule
  ],
  templateUrl: './template-driven-forms.html',
  styleUrl: './template-driven-forms.scss',
})
export class TemplateDrivenForms {
  countries = ['India', 'Maldives', 'Cuba', 'Istanbul', 'Jordan'];
  contact = {
    name: '',
    email: '',
    phone: '',
    country: '',
    department: '',
    gender: '',
    message: '',
    acceptTerms: false,
    assisted: 'Yes'
  }
  departments = ['Hr', 'IT', 'Finance', 'Research'];
  genders = ['Male', 'Female', 'Others']

  onContactSubmit(form: NgForm) {
    console.log(form.value);
    console.log(this.contact)
  }

  onResetForm(form: NgForm) {
    form.resetForm();
  }
}
