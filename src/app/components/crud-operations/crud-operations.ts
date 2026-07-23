import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ApiCommonService } from '../../services/api-common-service';
import { UserData } from '../../features/authentication/interfaces/userData.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crud-operations',
  imports: [],
  templateUrl: './crud-operations.html',
  styleUrl: './crud-operations.scss',
})
export class CrudOperations {
  users = signal<UserData[]>([])
  apiService = inject(ApiCommonService)
  router = inject(Router)

  ngOnInit() {
    this.getUsersData();
  }

  getUsersData() {
    this.apiService.getData().subscribe(data => {
      console.log(data);
      this.users.set(data);
    })
  }

  deleteUserData(id:number) {
    if(id)
    this.apiService.deleteData(id).subscribe(data => {
      console.log(data)
      if(data) this.getUsersData();
    })
  }

  onClickEdit(id:number) {
    this.router.navigate([`/home/crudPostPut/${id}`])
  }

}
