import { Component, OnInit } from '@angular/core';
import { Employee } from './employee';
import { EmployeeService } from './employee.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  public employees: Employee[] = [];
  public editEmployee: Employee | null = null;
  public deleteEmployee: Employee | null = null;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.getEmployees();
  }
  
  public getEmployees(): void {
  this.employeeService.getEmployees().subscribe({
    next: (response: Employee[]) => {
      this.employees = response;
      console.log("✅ Employees array now:", this.employees);
    },
    error: (error: HttpErrorResponse) => alert(error.message)
  });
}



  

  public onAddEmployee(addForm: NgForm): void {
    document.getElementById('add-employee-form')?.click();
    this.employeeService.addEmployee(addForm.value).subscribe({
      next: (response: Employee) => {
        console.log('Added:', response);
        this.getEmployees();
        addForm.reset();
      },
      error: (error: HttpErrorResponse) => {
        alert(error.message);
        addForm.reset();
      }
    });
  }

  public onUpdateEmployee(employee: Employee): void {
    this.employeeService.updateEmployee(employee).subscribe({
      next: (response: Employee) => {
        console.log('Updated:', response);
        this.getEmployees();
      },
      error: (error: HttpErrorResponse) => alert(error.message)
    });
  }

  onDeleteEmployee(employeeId: number): void {
  this.employeeService.deleteEmployee(employeeId).subscribe({
    next: () => {
      console.log("Employee deleted successfully");
      this.getEmployees(); 
    },
    error: (error) => {
      alert(error.message); 
    },
  });
}


  public searchEmployees(key: string): void {
    const results = this.employees.filter(emp =>
      emp.name.toLowerCase().includes(key.toLowerCase()) ||
      emp.email.toLowerCase().includes(key.toLowerCase()) ||
      emp.phone.toLowerCase().includes(key.toLowerCase()) ||
      emp.jobTitle.toLowerCase().includes(key.toLowerCase())
    );
    this.employees = results.length ? results : this.employees;
    if (!key) this.getEmployees();
  }

  public onOpenModal(employee: Employee | null, mode: string): void {
    const container = document.getElementById('main-container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-bs-toggle', 'modal');

    if (mode === 'add') {
      button.setAttribute('data-bs-target', '#addEmployeeModal');
    } else if (mode === 'edit') {
      this.editEmployee = employee;
      button.setAttribute('data-bs-target', '#updateEmployeeModal');
    } else if (mode === 'delete') {
      this.deleteEmployee = employee;
      button.setAttribute('data-bs-target', '#deleteEmployeeModal');
    }

    container?.appendChild(button);
    button.click();
  }
}
