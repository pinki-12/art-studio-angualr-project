import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  setData(data:any){
    sessionStorage.setItem('isLogin', 'true')
    sessionStorage.setItem('id', data.id)
    sessionStorage.setItem('data', JSON.stringify(data))

  }

  getLogin(){
    return sessionStorage.getItem('isLogin')

  }

  getData(){
    return JSON.parse(sessionStorage.getItem('data') ?? '')
  }

  getId(){
    return sessionStorage.getItem('id')
  }

  removeData(){
    sessionStorage.clear()
  }

}
