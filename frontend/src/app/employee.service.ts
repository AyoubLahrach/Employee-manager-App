import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import { Employee } from "./employee";

@Injectable({
  providedIn: "root",
})
export class EmployeeService {
  private apiServerUrl = "http://localhost:8080";

  constructor(private http: HttpClient) {}

  // ✅ Get all employees
  public getEmployees(): Observable<Employee[]> {
    return this.http
      .get<Employee[]>(`${this.apiServerUrl}/employees/all`)
      .pipe(catchError(this.handleError));
  }

  // ✅ Add new employee
  public addEmployee(employee: Employee): Observable<Employee> {
    return this.http
      .post<Employee>(`${this.apiServerUrl}/employees/add`, employee)
      .pipe(catchError(this.handleError));
  }

  // ✅ Update employee
  public updateEmployee(employee: Employee): Observable<Employee> {
    return this.http
      .put<Employee>(`${this.apiServerUrl}/employees/update`, employee)
      .pipe(catchError(this.handleError));
  }

  // ✅ Delete employee
  public deleteEmployee(employeeId: number): Observable<void> {
    return this.http
      .delete<void>(`${this.apiServerUrl}/employees/delete/${employeeId}`)
      .pipe(catchError(this.handleError));
  }

  // 🔥 Global error handler
  private handleError(error: HttpErrorResponse) {
    let errorMessage = "An unknown error occurred!";

    if (error.error instanceof ErrorEvent) {
      // ⚠️  Client Error (Angular)
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server Error (Spring Boot)
      switch (error.status) {
        case 400:
          errorMessage = "Invalid or duplicate data. Please check your input.";
          break;
        case 404:
          errorMessage = "Employee not found.";
          break;
        case 409:
          errorMessage =
            "Cannot delete employee because of related data (foreign key constraint).";
          break;
        case 500:
          errorMessage = "Server error. Please try again later.";
          break;
        default:
          errorMessage = `Unexpected error: ${error.statusText} (${error.status})`;
      }
    }

    console.error("HTTP Error:", error);
    return throwError(() => new Error(errorMessage));
  }
}
