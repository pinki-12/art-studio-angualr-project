import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { Category } from '../../models/category/category.model';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { Painting } from '../../models/painting/painting.model';
import { CategoryService } from '../../shared/category/category.service';
import { PaintingService } from '../../shared/painting/painting.service';
import { Bid } from '../../models/bid/bid.model';
import { BidService } from '../../shared/bid/bid.service';

@Component({
  selector: 'app-add-bid',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './add-bid.component.html',
  styleUrl: './add-bid.component.css'
})
export class AddBidComponent implements OnInit {


  bidObj: Bid = {}

  constructor(private bidService: BidService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private activatedRoute: ActivatedRoute, private paintingService: PaintingService) { }


  pinitingId: any;

  ngOnInit(): void {
    this.pinitingId = this.activatedRoute.snapshot.paramMap.get("id")
    this.getSinglePainting(this.pinitingId)
  }


  paintingData: any;

  getSinglePainting(id: any) {
    this.spinner.show()

    this.paintingService.getSingle(id).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.paintingData = res
        this.bidObj.paintingName = res.name

      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error in Single Job", err);
      }
    )
  }



  submit() {
    
    this.spinner.show()
    this.bidObj.paintingId = this.pinitingId
    this.bidObj.paintingName = this.paintingData.name
    this.bidObj.userId = sessionStorage.getItem("id") ?? undefined;
    var userData = sessionStorage.getItem('data');
    if (userData) {
      var parsedData = JSON.parse(userData);
      var userName = parsedData.name;
      var userImage = parsedData.idProof;
    }
    this.bidObj.userName = userName
    this.bidObj.userImage = userImage
    this.bidService.addData(this.bidObj).then(
      () => {
        this.spinner.hide()
        this.toastr.success("Success")
        this.router.navigate(['/user/viewuser-bids', this.pinitingId]);


      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in Send bid", err);

      })
  }

}
