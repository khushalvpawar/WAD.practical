import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
 templateUrl: './register.html'
})
export class RegisterComponent {
  name = ''; email = ''; password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password) {
      this.message = 'All fields are required.'; return;
    }
    const ok = this.auth.register({ name: this.name,
      email: this.email,
      password: this.password });
    if (ok) this.router.navigate(['/login']);
    else this.message = 'Email already registered.';
  }
}