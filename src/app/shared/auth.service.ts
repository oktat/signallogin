import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly _isLoggedIn = signal(false);
  readonly isLoggedIn = this._isLoggedIn.asReadonly();

  constructor(private router: Router) { }

  loginSuccess() {
    this._isLoggedIn.set(true);
  }

  logout() {
    this._isLoggedIn.set(false);
    this.router.navigate(['login']);
  }
}
