import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { BidService } from '../../shared/bid/bid.service';
import { CurrencyPipe } from '@angular/common';
import { PaintingService } from '../../shared/painting/painting.service';

@Component({
  selector: 'app-viewuser-bids',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './viewuser-bids.component.html',
  styleUrl: './viewuser-bids.component.css'
})
export class ViewuserBidsComponent {


  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private bidService: BidService, private activatedRoute: ActivatedRoute, private router: Router, private paintingService: PaintingService) {


  }

  paintingId: any
  ngOnInit(): void {
    this.paintingId = this.activatedRoute.snapshot.paramMap.get("id")
    this.viewBids()
    this.getPaintingDetail()

  }

  bidsData: any;

  viewBids() {
    this.spinner.show()
    this.bidService.getAll(this.paintingId).snapshotChanges().pipe(
      map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() })))
    ).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.bidsData = res
        console.log("res", res);

      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error In getting city", err);

      }
    )
  }
  paintingData: any
  getPaintingDetail() {
    this.paintingService.getSingle(this.paintingId).subscribe((res: any) => {

      this.paintingData = res

    })
  }


  checkDeal() {

    if (this.paintingData.isDealClosed == true) {
      this.toastr.info("Deal is not available for this painting", "Deal Closed")

    }
    else if (sessionStorage.getItem("isLogin") != 'true') {
      this.toastr.error("Please Login First", "Login Required")

    }
    else {
      this.router.navigate(['/user/add-bid', this.paintingId]);

    }

  }
}
