import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Category } from '../../../models/category/category.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../../shared/category/category.service';
import { FileUpload } from '../../../models/file-upload/file-upload.model';


@Component({
  selector: 'app-update-category',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './update-category.component.html',
  styleUrl: './update-category.component.css'
})
export class UpdateCategoryComponent implements OnInit {

  categoryId: any
  selectedFiles?: FileList;
  currentFileUpload?: FileUpload;
  categoryObj: Category = {}

  constructor(private categoryService: CategoryService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.categoryId = this.activatedRoute.snapshot.paramMap.get('id')
    this.getCategory(this.categoryId)
  }


  
  getCategory(id: any) {
    this.spinner.show()
    this.categoryService.getSingle(id).subscribe(
      (res: any) => {
        this.spinner.hide()
        this.categoryObj = res
        this.categoryObj.id = this.categoryId

      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in getting city", err);
      }
    )
  }




  imgUpload(e: any) {
    this.selectedFiles = e.target.files
  }

  

  submit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0)
      this.selectedFiles = undefined

      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file)
        this.spinner.show()
        this.categoryService.uploadFile(this.currentFileUpload, this.categoryObj, "update").subscribe((percentage) => {
        },
          (err) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong")
            console.log("Error in upload cartype image", err);
          })
      }

      
    }
    else {
        delete this.categoryObj.imageUrl
        this.categoryService.updateData(this.categoryObj.id, this.categoryObj)
      }
  }


}
