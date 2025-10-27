import { Component } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: any;

  constructor(
    private authService: AuthService,
    private builder: FormBuilder,
    private router: Router
  ) { }

  ngOnInit() {
    this.loginForm = this.builder.group({
      username: ['admin'],
      password: ['titok']
    })
  }

  login() {
    console.log(this.loginForm.value);
    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;
    if(username === 'admin' && password === 'titok') {
      this.authService.loginSuccess();
      this.router.navigate(['employee']);
    }else {
      console.log('Sikeretellen bejelentkezés');
    }

  }

}
