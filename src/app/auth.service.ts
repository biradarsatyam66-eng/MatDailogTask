import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private _http:HttpClient
  ) { }

  savetoken(token:string) {
    localStorage.setItem('token',token)
  };

  saveUserRole(userRole:string) {
    localStorage.setItem('userRole',userRole)
  };

  gettoken(){
    return localStorage.getItem('token')
  };

  getuserRole() {
    return localStorage.getItem('userRole')
  };

}
