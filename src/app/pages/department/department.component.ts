import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent implements OnInit {
  departments: any[] = [];
  employees: any[] = [];

  newDeptName = '';
  editMode: boolean = false;
  editDept: any = null;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadDepartments();
    this.loadEmployees();
  }

  // ✅ Load Departments (from API or mock JSON)
  loadDepartments() {
    this.employeeService.getEmployees().subscribe({
      next: (data: any) => {
        this.departments = data.departments || data;
      },
      error: err => console.error('Error loading departments', err)
    });
  }

  // ✅ Load Employees (for counting per department)
  loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: (data: any) => {
        this.employees = data.employees || data;
      },
      error: err => console.error('Error loading employees', err)
    });
  }

  // ✅ Count employees in a department
  getEmployeeCount(deptId: string): number {
    return this.employees.filter(e => e.departmentId == deptId).length;
  }

  // ✅ Add Department
  addDepartment() {
    if (!this.newDeptName.trim()) return;
    const newDept = {
      id: (this.departments.length + 1).toString(),
      name: this.newDeptName.trim()
    };
    this.departments.push(newDept);
    this.newDeptName = '';
  }

  // ✅ Edit Department
  editDepartment(dept: any) {
    this.editMode = true;
    this.editDept = { ...dept };
  }

  // ✅ Save Edited Department
  saveDepartment() {
    const index = this.departments.findIndex(d => d.id === this.editDept.id);
    if (index > -1) {
      this.departments[index].name = this.editDept.name;
    }
    this.cancelEdit();
  }

  // ✅ Delete Department
  deleteDepartment(id: string) {
    this.departments = this.departments.filter(d => d.id !== id);
  }

  // ✅ Cancel Edit
  cancelEdit() {
    this.editMode = false;
    this.editDept = null;
  }
}
