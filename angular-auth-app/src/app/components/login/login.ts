import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  email = ''; password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    const user = this.auth.login(this.email, this.password);
    if (user) this.router.navigate(['/profile']);
    else this.message = 'Invalid email or password.';
  }
}