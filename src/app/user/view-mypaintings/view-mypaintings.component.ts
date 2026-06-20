import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { UserService } from '../../shared/user/user.service';
import { PaintingService } from '../../shared/painting/painting.service';
import { DatePipe } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-mypaintings',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './view-mypaintings.component.html',
  styleUrl: './view-mypaintings.component.css'
})
export class ViewMypaintingsComponent {



  paintings: any;

  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private paintingService: PaintingService) {

  }
  ngOnInit(): void {
    this.allPaintings()
  }



  allPaintings() {
    this.spinner.show()

    this.paintingService.myPaintings().snapshotChanges().pipe(
      map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() })))
    ).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.paintings = res
        console.log("result", this.paintings);
      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error In getting paintings", err);

      }
    )
  }


  delete(id: any, status: any) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.spinner.show()
        this.paintingService.deletePainting(id, { status: status }).then(
          () => {
            this.spinner.hide()

            Swal.fire({
              title: "Deleted!",
              text: "Job has been deleted.",
              icon: "success"
            });

          },
          (err) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong")
            console.log("Error in Deleting painting");

          }
        )
      }
    });
  }


}
