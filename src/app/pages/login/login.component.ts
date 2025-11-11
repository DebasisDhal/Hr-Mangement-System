import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username = "";
  password = "";
  errorMsg ="";

  constructor(private auth:AuthService, private route: Router){}

  onLogin(){
    if(this.auth.login(this.username,this.password)){
      const role = this.auth.getRole();
      
      if(role){
              if (role === 'SuperAdmin') this.route.navigate(['/dashboard']);
      else if (role === 'HR') this.route.navigate(['/employees']);
       } else {
      this.errorMsg = 'Invalid credentials!';
    }
    }
  }

}
