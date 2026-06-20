import { Component } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import Swal from 'sweetalert2';
import { PaintingService } from '../../shared/painting/painting.service';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-painting',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './manage-painting.component.html',
  styleUrl: './manage-painting.component.css'
})
export class ManagePaintingComponent {


  paintings: any;

  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private paintingService: PaintingService, private router: Router) {

  }
  ngOnInit(): void {
    this.allPaintings()
  }



  allPaintings() {
    this.spinner.show()

    this.paintingService.allPaintings().snapshotChanges().pipe(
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





  checkDeal(id: any, deal: any) {
    if (deal == true) {
      this.toastr.info("Deal is not available for this painting", "Deal Closed")

    }
    else if (sessionStorage.getItem("isLogin") != 'true') {
      this.toastr.error("Please Login First", "Login Required")

    }
    else {
      this.router.navigate(['/user/add-bid', id]);

    }

  }


  
}
