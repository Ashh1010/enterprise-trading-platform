import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Employee_Resp } from '../core/models/employee.resp.model';

@Injectable({
  providedIn: 'root',
})
export class ApiCommonService {
  constructor(private http: HttpClient) {}

  api1() {
    return this.http.get('https://dummyjson.com/products').pipe(map((response: any) => {
      return response.products;
    }));
  }

  api2() {
    return this.http.get('https://dummyjson.com/users').pipe(map((response: any) => {
      return response.users;
    }))
  }

  api3() {
    return this.http.get('https://dummyjson.com/carts').pipe(map((response: any) => {
      return response.carts;
    }));
  }

  api4() {
    return this.http.get('https://dummyjson.com/posts').pipe(map((response: any) => {
      return response.posts;
    }))
  }

  errorApi() {
    return this.http.get('https://dummyjson.com/products').pipe(
      map(() => {
        throw new Error('Custom Error');
      })
    )
  }

  //Pagination
  getEmployees(skip: number, limit: number): Observable<Employee_Resp> {
    return this.http.get<Employee_Resp>(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
  }

  //CRUD Ops
  getData() {
    return this.http.get('http://localhost:3000/users').pipe(map((response:any) => {
      return response;
    }))
  }

  deleteData(id:number) {
    return this.http.delete( `${'http://localhost:3000/users'}/${id}`)
  }

  getUserData(id:any) {
    return this.http.get(`http://localhost:3000/users/${id}`);
  }

  updateUserdata(data: any, id:any) {
    return this.http.put(`http://localhost:3000/users/${id}`, data)
  }
  
}
