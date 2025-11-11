import { Component, OnInit } from '@angular/core';
import { Employee, EmployeeService } from '../employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  newEmployee: Employee = { name: '', role: '', department: '', status: '' };
  editMode: boolean = false;
  selectedEmployeeId?: number;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  addEmployee(): void {
    if (this.editMode && this.selectedEmployeeId) {
      const updatedEmployee: Employee = { ...this.newEmployee, id: this.selectedEmployeeId };
      this.employeeService.updateEmployee(updatedEmployee).subscribe(() => {
        this.loadEmployees();
        this.cancelEdit();
      });
    } else {
      this.employeeService.addEmployee(this.newEmployee).subscribe(() => {
        this.loadEmployees();
        this.resetForm();
      });
    }
  }

  editEmployee(emp: Employee): void {
    this.newEmployee = { ...emp };
    this.editMode = true;
    this.selectedEmployeeId = emp.id;
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  cancelEdit(): void {
    this.resetForm();
    this.editMode = false;
    this.selectedEmployeeId = undefined;
  }

  resetForm(): void {
    this.newEmployee = { name: '', role: '', department: '', status: '' };
  }
}

