import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { FileUpload } from '../../../models/file-upload/file-upload.model';
import { FormsModule } from '@angular/forms';
import { Painting } from '../../../models/painting/painting.model';
import { PaintingService } from '../../../shared/painting/painting.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { CategoryService } from '../../../shared/category/category.service';
import { map } from 'rxjs';
import { Category } from '../../../models/category/category.model';

@Component({
  selector: 'app-add-painting',
  standalone: true,
  imports: [FormsModule, NgSelectModule],
  templateUrl: './add-painting.component.html',
  styleUrl: './add-painting.component.css'
})
export class AddPaintingComponent {


  selectedFiles?: FileList;
  currentFileUpload?: FileUpload;

  paintingObj: Painting = {}

  constructor(private paintingService: PaintingService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private categoryService: CategoryService) { }

  login: boolean = false

  ngOnInit(): void {
    this.getAllCategories()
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


  imgUpload(e: any) {
    this.selectedFiles = e.target.files
  }


  selectCat(event: any) {
    let id = event
    let name = this.categories.filter((x:any) => { return x.id == id })[0].name
    this.paintingObj.categoryName = name
  }



  submit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0);
      this.selectedFiles = undefined;
      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file);
        this.spinner.show();
        this.paintingService.uploadFile(this.currentFileUpload, this.paintingObj, "add").subscribe(
          (percentage) => {
          },
          (err) => {
            this.spinner.hide();
            this.toastr.error("Error uploading file", "Error");
            console.error("File upload error:", err);
          }
        );
      } else {
        this.toastr.error("File selection error", "Error");
      }
    } else {
      this.toastr.error("No file selected", "Error");
    }
  }

}
