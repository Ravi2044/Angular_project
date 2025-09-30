import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  }; 



  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {

        this.authService.saveToken(res.token);
           alert('Login Successful! 🎉');
        this.router.navigate(['/']); 
      },
      error: (err) => {
        console.error('Login failed:', err);
        alert('Invalid email or password!');
      } 
    });
  }
}   


