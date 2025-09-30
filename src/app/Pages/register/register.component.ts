import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';


@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

 user = {
    name: '',
    email: '',
    password: '',
    isActive: true
  };

  constructor(private authService: AuthService) {}

  register() {
    this.authService.register(this.user).subscribe({
      next: (res) => {
        alert('Registration successful!');
      },
      error: (err) => {
        console.error(err);
        alert('Something went wrong');
      }
    });
  }
  
}
