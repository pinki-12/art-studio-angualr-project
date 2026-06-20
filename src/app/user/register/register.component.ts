import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { User } from '../../models/user/user.model';

import { UserService } from '../../shared/user/user.service';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  selectedFiles?: FileList;
  currentFileUpload?:FileUpload;

  userObj: User = {}

  constructor(private userService: UserService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router) { }

  login: boolean = false

  ngOnInit(): void {
  
  }

  imgUpload(e: any) {
    this.selectedFiles = e.target.files
  }


  register() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0);
      this.selectedFiles = undefined;
  
      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file);
        this.spinner.show();
        this.userService.uploadFile(this.currentFileUpload, this.userObj, "add").subscribe(
          (percentage) => {
         
          },
          (err) => {
            this.spinner.hide();
            this.toastr.error("Error uploading file", "Error");
            console.error("File upload error:", err);
          }
        );
      } else {
        this.toastr.error("File selection error", "Error");
      }
    } else {
      this.toastr.error("No file selected", "Error");
    }
  }
  
}
