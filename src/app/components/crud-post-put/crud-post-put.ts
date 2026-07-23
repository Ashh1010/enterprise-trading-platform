import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiCommonService } from '../../services/api-common-service';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-crud-post-put',
  imports: [ReactiveFormsModule],
  templateUrl: './crud-post-put.html',
  styleUrl: './crud-post-put.scss',
})
export class CrudPostPut {
  
  constructor(private route: ActivatedRoute, private apiService: ApiCommonService, private router: Router) {}
  fb = inject(NonNullableFormBuilder);
  userForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    age: ['', [Validators.required, Validators.min(18), Validators.max(70)]]
  })
  

  ngOnInit() {
    let id = this.route.snapshot.paramMap.get('id');
    if(id) {
      this.apiService.getUserData(id).subscribe(data => {
        console.log(data)
      })
    }
  }

  onUserFormSubmit() {
    if(this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    let email = this.userForm.value.email;
    let age = this.userForm.value.age;
    let id = this.route.snapshot.paramMap.get('id');
    if(email && age && id) {
      let obj = {
        age: age,
        email: email
      }
      this.apiService.updateUserdata(obj, id).subscribe(data => {
        if(data) this.router.navigate(['/home/crudOperations']);
      })
    }
  }

  get email() {
    return this.userForm.controls.email;
  }

  get age() {
    return this.userForm.controls.age;
  }

}
