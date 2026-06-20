import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { BidService } from '../../shared/bid/bid.service';
import { CurrencyPipe } from '@angular/common';
import { PaintingService } from '../../shared/painting/painting.service';

@Component({
  selector: 'app-view-bids-inmypaintings',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './view-bids-inmypaintings.component.html',
  styleUrl: './view-bids-inmypaintings.component.css'
})
export class ViewBidsInmypaintingsComponent {


  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private bidService: BidService, private activatedRoute: ActivatedRoute, private paintingService: PaintingService) {


  }

  paintingId: any
  ngOnInit(): void {
    this.paintingId = this.activatedRoute.snapshot.paramMap.get("id")
    this.viewBids()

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

  approve(id: any) {
    this.bidService.approveBid(id, this.paintingId)
    this.paintingService.deletePainting(this.paintingId, { isDealClosed: true }).then(()=>{
      this.toastr.success("Deal Closed Successfully", "Success")
    })
  }



}
