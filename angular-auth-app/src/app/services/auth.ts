import { Injectable } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  register(user: User): boolean {
    const existing = localStorage.getItem(user.email);
    if (existing) return false;
    localStorage.setItem(user.email, JSON.stringify(user));
    return true;
  }

  login(email: string, password: string): User | null {
    const data = localStorage.getItem(email);
    if (!data) return null;
    const user: User = JSON.parse(data);
    if (user.password !== password) return null;
    localStorage.setItem('loggedInUser', email);
    return user;
  }

  getLoggedInUser(): User | null {
    const email = localStorage.getItem('loggedInUser');
    if (!email) return null;
    const data = localStorage.getItem(email);
    return data ? JSON.parse(data) : null;
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('loggedInUser');
  }
}