import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface User {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'vetty_auth_token';
  private readonly USERS_STORAGE_KEY = 'vetty_users';
  private readonly VALID_EMAIL = 'admin@test.com';
  private readonly VALID_PASSWORD = 'admin123';

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.checkAuthStatus());
  public isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.initializeDefaultUser();
  }

  private initializeDefaultUser(): void {
    const users = this.getStoredUsers();
    const defaultUserExists = users.some(u => u.email === this.VALID_EMAIL);
    if (!defaultUserExists) {
      users.push({ email: this.VALID_EMAIL, password: this.VALID_PASSWORD });
      this.saveUsers(users);
    }
  }

  signup(email: string, password: string): { success: boolean; message: string } {
    if (!email || !password) {
      return { success: false, message: 'Email and password are required' };
    }

    if (!this.isValidEmail(email)) {
      return { success: false, message: 'Please enter a valid email address' };
    }

    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' };
    }

    const users = this.getStoredUsers();
    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (userExists) {
      return { success: false, message: 'An account with this email already exists' };
    }

    users.push({ email: email.toLowerCase(), password });
    this.saveUsers(users);
    return { success: true, message: 'Account created successfully! You can now log in.' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    if (!email || !password) {
      return { success: false, message: 'Please enter both email and password' };
    }

    const users = this.getStoredUsers();
    const user = users.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (user) {
      localStorage.setItem(this.STORAGE_KEY, 'authenticated');
      localStorage.setItem('vetty_current_user', user.email);
      this.isAuthenticatedSubject.next(true);
      return { success: true, message: 'Login successful' };
    }

    return { success: false, message: 'Invalid email or password' };
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem('vetty_current_user');
    this.isAuthenticatedSubject.next(false);
  }

  isAuthenticated(): boolean {
    return this.checkAuthStatus();
  }

  private checkAuthStatus(): boolean {
    return localStorage.getItem(this.STORAGE_KEY) === 'authenticated';
  }

  private getStoredUsers(): User[] {
    try {
      const stored = localStorage.getItem(this.USERS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(users));
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}


