import { Component, OnInit } from '@angular/core';

interface DashboardMetrics {
  totalEmployees: number;
  totalApplicants: number;
  departmentCount: number;
  activeJobRoles: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{

  metrics: DashboardMetrics = {
    totalEmployees: 0,
    totalApplicants: 0,
    departmentCount: 0,
    activeJobRoles: 0
  };

  // Simulated JSON data (you can replace with API calls)
  private mockData = {
    employees: [
      { id: 1, name: 'Amit', role: 'Frontend Developer', department: 'Engineering', status: 'Active' },
      { id: 2, name: 'Priya', role: 'Backend Developer', department: 'Engineering', status: 'Active' },
      { id: 3, name: 'Kiran', role: 'HR Executive', department: 'Human Resources', status: 'Active' }
    ],
    applicants: [
      { id: 1, name: 'Rahul', appliedRole: 'Frontend Developer', status: 'New' },
      { id: 2, name: 'Sneha', appliedRole: 'Tester', status: 'Shortlisted' }
    ],
    departments: [
      { id: 1, name: 'Engineering' },
      { id: 2, name: 'Human Resources' },
      { id: 3, name: 'Marketing' }
    ]
  };

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics() {
    const { employees, applicants, departments } = this.mockData;

    const uniqueRoles = [...new Set(employees.map(e => e.role))];

    this.metrics = {
      totalEmployees: employees.length,
      totalApplicants: applicants.length,
      departmentCount: departments.length,
      activeJobRoles: uniqueRoles.length
    };
  }

  // Example of refresh or dynamic update (future API integration)
  refreshDashboard() {
    this.loadMetrics();
  }
  today = new Date();

}

