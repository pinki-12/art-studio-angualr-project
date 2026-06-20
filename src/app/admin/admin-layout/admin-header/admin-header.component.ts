import { Component } from '@angular/core';

import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../shared/auth/auth.service';
import {ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-header.component.html',
  styleUrl: './admin-header.component.css'
})
export class AdminHeaderComponent {
  constructor(private auth:AuthService, private router:Router,private toastr : ToastrService){}
logout(){
  this.auth.removeData()
  this.toastr.success("Logout Success")
  this.router.navigateByUrl('/login');
}

}
