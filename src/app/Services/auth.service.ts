import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7174/api/Nlayer'; 

  constructor(private http: HttpClient, private router: Router) {}

  // Register
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  // Login
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Token Save
  saveToken(token: string) {
    localStorage.setItem('jwtToken', token);
  }

  // Token Get
  getToken() {
    return localStorage.getItem('jwtToken');
  }

  // Logout
  logout() {
    localStorage.removeItem('jwtToken');
    this.router.navigate(['/login']);  
  }

  // Check Login
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUserId(): number | null {
  const token = this.getToken();
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const id = payload['nameid'] 
              || payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier']
              || payload['sub'] 
              || payload['userId'] 
              || payload['id'];
      return id ? +id : null;
    } catch {
      return null;      
    }
  }
  const stored = localStorage.getItem('userId');
  return stored ? +stored : null;
}
}   
