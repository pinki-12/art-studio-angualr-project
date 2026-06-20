import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { PaintingService } from '../../shared/painting/painting.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-view-paintings-by-category',
  standalone: true,
  imports: [DatePipe,RouterLink],
  templateUrl: './view-paintings-by-category.component.html',
  styleUrl: './view-paintings-by-category.component.css'
})
export class ViewPaintingsByCategoryComponent {

  

  paintings: any;

  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private paintingService: PaintingService, private router: Router,private activatedRoute : ActivatedRoute) {

  }
  ngOnInit(): void {
    this.allPaintings()
  }



  allPaintings() {
    this.spinner.show()
    let categoryId = this.activatedRoute.snapshot.paramMap.get("id")

    this.paintingService.allPaintingsByCategory(categoryId).snapshotChanges().pipe(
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
