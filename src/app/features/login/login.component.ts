import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  isSignupMode: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  toggleMode(): void {
    this.isSignupMode = !this.isSignupMode;
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.errorMessage = '';
    this.successMessage = '';
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isSignupMode) {
      this.handleSignup();
    } else {
      this.handleLogin();
    }
  }

  private handleLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password';
      return;
    }

    this.isLoading = true;
    
    setTimeout(() => {
      const result = this.authService.login(this.email, this.password);
      this.isLoading = false;
      
      if (result.success) {
        this.router.navigate(['/board']);
      } else {
        this.errorMessage = result.message;
      }
    }, 300);
  }

  private handleSignup(): void {
    if (!this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    
    setTimeout(() => {
      const result = this.authService.signup(this.email, this.password);
      this.isLoading = false;
      
      if (result.success) {
        this.successMessage = result.message;
        setTimeout(() => {
          this.toggleMode();
        }, 2000);
      } else {
        this.errorMessage = result.message;
      }
    }, 300);
  }
}


