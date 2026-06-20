import { Component, OnInit } from '@angular/core';
import { Router, RouterLink,RouterLinkActive } from '@angular/router';

import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../shared/auth/auth.service';

@Component({
  selector: 'app-user-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './user-header.component.html',
  styleUrl: './user-header.component.css'
})
export class UserHeaderComponent implements OnInit{
  isLoggedIn:boolean = false

  constructor(private router:Router,private auth:AuthService, private toastr:ToastrService){}

  ngOnInit(): void {
    this.checkLogin()
  }

  checkLogin(){
    if(this.auth.getLogin() == 'true'){
      this.isLoggedIn = true
    }
    else{
      this.isLoggedIn = false
    }
  }

  logout(){
    this.auth.removeData()
    this.router.navigateByUrl('/login')
    this.toastr.success("Logout Successfull")
  }

}
