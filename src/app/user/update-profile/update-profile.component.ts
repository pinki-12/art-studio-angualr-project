import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { User } from '../../models/user/user.model';
import { UserService } from '../../shared/user/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-profile',
  standalone: true,
  imports: [RouterLink,FormsModule],
  templateUrl: './update-profile.component.html',
  styleUrl: './update-profile.component.css'
})
export class UpdateProfileComponent {
  
  constructor(private userService: UserService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private activatedRoute: ActivatedRoute) {
  }
  customerObj: User = {}
  customerId: any
  selectedFiles?: FileList;
  currentFileUpload?: FileUpload;

  ngOnInit(): void {
    this.customerId = sessionStorage.getItem('id')
    this.getCustomerData(this.customerId)
  }

  getCustomerData(id: any) {
    this.spinner.show()
    this.userService.getSingle(id).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.customerObj = res
        this.customerObj.id = this.customerId

      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in getting city", err);
      }
    )
  }

  imgUpload(e: any) {
    this.selectedFiles = e.target.files
  }

  submit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0)
      this.selectedFiles = undefined

      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file)
        this.spinner.show()
        this.userService.uploadFile(this.currentFileUpload, this.customerObj, "update").subscribe((percentage) => {
        },
          (err) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong")
            console.log("Error in upload cartype image", err);
          })
      }
    }
    else {
      this.spinner.show()
      delete this.customerObj.idProof
      this.userService.update(this.customerObj.id, this.customerObj).then(() => {
        this.toastr.success("Profile Updated Successfully")
        this.spinner.hide()
      })
    }
  }


}
