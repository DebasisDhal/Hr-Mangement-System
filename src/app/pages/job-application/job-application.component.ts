import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-job-application',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './job-application.component.html',
  styleUrl: './job-application.component.css'
})
export class JobApplicationComponent implements OnInit{
 applicants: any[] = [];
  roles: string[] = [];
  statuses = ['New', 'Shortlisted', 'Rejected'];

  selectedRole = '';
  selectedStatus = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.getApplicants();
  }

  // ✅ Fetch data from API/service
  getApplicants(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data: any) => {
        // Adjust based on your actual API response shape
        this.applicants = data.applicants || data; 
        this.roles = [...new Set(this.applicants.map(a => a.appliedRole))];
      },
      error: (err) => {
        console.error('Error fetching applicants', err);
      }
    });
  }

  // ✅ Filtered list for dropdowns
  filteredApplicants() {
    return this.applicants.filter(a =>
      (!this.selectedRole || a.appliedRole === this.selectedRole) &&
      (!this.selectedStatus || a.status === this.selectedStatus)
    );
  }
  
}
