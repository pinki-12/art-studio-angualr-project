import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import { Category } from '../../models/category/category.model';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { Painting } from '../../models/painting/painting.model';
import { CategoryService } from '../../shared/category/category.service';
import { PaintingService } from '../../shared/painting/painting.service';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-update-painting',
  standalone: true,
  imports: [FormsModule, NgSelectModule],
  templateUrl: './update-painting.component.html',
  styleUrl: './update-painting.component.css'
})
export class UpdatePaintingComponent {

  selectedFiles?: FileList;
  currentFileUpload?: FileUpload;

  paintingObj: Painting = {}

  constructor(private paintingService: PaintingService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private categoryService: CategoryService, private activatedRoute: ActivatedRoute) { }

  login: boolean = false

  paintingId: any
  ngOnInit(): void {
    this.getAllCategories()
    this.paintingId = this.activatedRoute.snapshot.paramMap.get("id");
    this.getSinglePainting(this.paintingId)
  }


  categories: any


  getAllCategories() {
    this.spinner.show()
    this.categoryService.getAll().snapshotChanges().pipe(
      map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() as Category })))
    ).subscribe(
      (res) => {
        this.spinner.hide()
        this.categories = res
        console.log("categories", res);

      },
      (err) => {
        console.log("Error in getting categories", err);
        this.toastr.error("Something Went Wrong")

      }
    )
  }


  getSinglePainting(id: any) {
    this.spinner.show()
    this.paintingService.getSingle(id).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.paintingObj = res
        this.paintingObj.id = this.paintingId
      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error in Single Job", err);
      }
    )
  }



  imgUpload(e: any) {
    this.selectedFiles = e.target.files
  }


  selectCat(event: any) {
    let id = event
    let name = this.categories.filter((x: any) => { return x.id == id })[0].name
    this.paintingObj.categoryName = name
  }



  submit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0)
      this.selectedFiles = undefined

      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file)
        this.spinner.show()
        this.paintingService.uploadFile(this.currentFileUpload, this.paintingObj, "update").subscribe((percentage) => {
        },
          (err) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong")
            console.log("Error in upload  image", err);
          })
      }

    }
    else {
      delete this.paintingObj.imageUrl
      this.paintingService.updateData(this.paintingId, this.paintingObj)
    }
  }





  
}
