import { Component } from '@angular/core';
import { ApiCommonService } from '../../services/api-common-service';

interface Employee {
  id?: number,
  name?: string,
  department?: string,
  salary?: number,
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {

  clientSidePagination = false
  employees: Employee[] = [];
  displayEmployees: Employee[] = [];
  currentPage = 1;
  pageSize = 10;
  totalRecords = 0;
  totalPages = 0;

  constructor(private apiService: ApiCommonService) { }

  ngOnInit() {
    if (this.clientSidePagination) {
      for (let i = 1; i <= 100; i++) {
        this.employees.push({
          id: i,
          name: `Employee ${i}`,
          department: ['IT', 'Finance', 'HR', 'Admin'][i % 4],
          salary: 30000 + (i * 5)
        })
      }
      this.totalRecords = this.employees.length;
      this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
    }
    this.loadEmployees();
  }

  loadEmployees() {
    if (this.clientSidePagination) {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.displayEmployees = this.employees.slice(startIndex, endIndex);
    } else {
      const skip = (this.currentPage - 1) * this.pageSize;
      this.apiService.getEmployees(skip, this.pageSize).subscribe({
        next: (response) => {
          this.employees = response.users;
          this.totalRecords = response.total;
          this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        },
        error: (err) => {
          console.error(err);
        }
      })
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadEmployees();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadEmployees();
    }
  }

  get pages() {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.loadEmployees();
  }
}
