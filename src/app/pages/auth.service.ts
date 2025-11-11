import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  private loginUser:any = null;

  login(userName:any,password: string){
    if(userName === 'admin' && password ==="admin12"){
      this.loginUser = {userName, role: 'SuperAdmin'};
     } else if (userName === 'hr' && password === 'hr123') {
      this.loginUser = { userName, role: 'HR' };
    } else {
      alert('Your not authorise')
      return false;
    }
    localStorage.setItem('user', JSON.stringify(this.loginUser));
    return true;
  }


  logout(): void {
    this.loginUser = null;
    localStorage.removeItem('user');
  }

  getUser(): any {
    return this.loginUser || JSON.parse(localStorage.getItem('user') || 'null');
  }

  getRole(): string {
    return this.getUser()?.role || '';
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}
