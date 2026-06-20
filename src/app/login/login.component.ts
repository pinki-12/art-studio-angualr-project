import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';

import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserService } from '../shared/user/user.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = ''
  password: string = ''


  constructor(private userService: UserService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router) {
  }

  


  submit() {
    this.spinner.show()
    this.userService.login(this.email, this.password)
  }



}
