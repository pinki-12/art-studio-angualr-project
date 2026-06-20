import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { UserService } from '../../shared/user/user.service';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class ManageUsersComponent {

  
  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private userService: UserService) {

  }
  ngOnInit(): void {
    this.allCustomers()
  }

  bookings: any;

  allCustomers() {
    this.spinner.show()
    this.userService.getAllCustomers().snapshotChanges().pipe(
      map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() })))
    ).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.bookings = res
        console.log("result", this.bookings);
      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error In getting bookings", err);

      }
    )
  }



  delete(id: any, status: any) {
    this.spinner.show()
    this.userService.update(id, { status: status }).then(
      () => {
        this.spinner.hide()
        this.toastr.success("Status Updated", "Success")
        this.allCustomers()
      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error In deleting city", err);
      }
    )
  }
}
