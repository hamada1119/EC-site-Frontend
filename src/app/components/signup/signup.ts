// components/signup/signup.ts
import { Component, inject } from '@angular/core';
import { Router,RouterLink } from '@angular/router';  
import { FormsModule } from '@angular/forms';  
import { AuthService } from '../../services/auth/auth'; 

@Component({
  selector: 'app-signup',
  imports: [FormsModule,RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  email = '';
  password = '';
  
  private authService = inject(AuthService);
  private router = inject(Router);
  
  signup() {
    this.authService.signup(this.email, this.password)
      .subscribe({
        next: () => {
          alert('Account created! Please login.');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Signup failed:', error);
          alert('Signup failed');
        }
      });
  }
}