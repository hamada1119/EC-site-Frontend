// components/login/login.ts
import { Component, inject } from '@angular/core';
import { Router,RouterLink } from '@angular/router';  
import { FormsModule } from '@angular/forms';  
import { AuthService } from '../../services/auth/auth'; 

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],  
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  
  private authService = inject(AuthService);
  private router = inject(Router);
  
  login() {
    this.authService.login(this.email, this.password)
      .subscribe({
        next: () => {
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.error('Login failed:', error);
        }
      });
  }
}