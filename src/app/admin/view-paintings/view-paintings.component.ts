import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { PaintingService } from '../../shared/painting/painting.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-view-paintings',
  standalone: true,
  imports: [RouterLink,DatePipe],
  templateUrl: './view-paintings.component.html',
  styleUrl: './view-paintings.component.css'
})
export class ViewPaintingsComponent {

  

  paintings: any;

  constructor(private spinner: NgxSpinnerService, private toastr: ToastrService, private paintingService: PaintingService, private router: Router) {

  }
  ngOnInit(): void {
    this.allPaintings()
  }



  allPaintings() {
    this.spinner.show()

    this.paintingService.adminAllPaintings().snapshotChanges().pipe(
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


}
