import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.scss',
})
export class ReactiveForms {
  private fb = inject(NonNullableFormBuilder);

  departments= ['Hr', 'IT', 'Finance', 'Research']
  designations = ['Developer', 'Analyst', 'Scientist']

  employeeForm = this.fb.group({
    firstname: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(12)]],
    lastname: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(12)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    age: [18, [Validators.required, Validators.min(18), Validators.max(60)]],
    department: ['',Validators.required],
    designation: ['', Validators.required],
    active: [true]
  })

  onEmployeeSubmit() {
    if(this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return
    }
    console.log(this.employeeForm.value);
  }

  onReset() {
    this.employeeForm.reset({
      age: 18,
      active: true
    })
  }

  get firstname() {
    return this.employeeForm.controls.firstname;
  }

  get lastname() {
    return this.employeeForm.controls.lastname;
  }

  get phone() {
    return this.employeeForm.controls.phone;
  }

  get email() {
    return this.employeeForm.controls.email;
  }

  get age() {
    return this.employeeForm.controls.age;
  }

}
