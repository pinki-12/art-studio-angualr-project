import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Category } from '../../../models/category/category.model';
import { CategoryService } from '../../../shared/category/category.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { FileUpload } from '../../../models/file-upload/file-upload.model';


@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {


  
  constructor(private router: Router, private toastr: ToastrService, private spinner: NgxSpinnerService,  private categoryService: CategoryService) { }

  categoryObj: Category = { }

  categories: Category[] = []

  selectedFiles?: FileList;
  currentFileUpload?: FileUpload;

  ngOnInit(): void {
    this.getAllCategories()
  }

  getAllCategories() {
    this.categoryService.getAll().snapshotChanges().pipe(
      map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() as Category })))
    ).subscribe(
      (res) => {
        this.categories = res
      },
      (err) => {
        console.log("Error in getting Categories", err);
        this.toastr.error("Something Went Wrong")
      }
    )
  }



  selectImage(event: any) {
    this.selectedFiles = event.target.files;
  }


  submit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0)
      this.selectedFiles = undefined

      if (file) {
        this.currentFileUpload = new FileUpload(file.name, file)
        this.spinner.show()
        this.categoryService.uploadFile(this.currentFileUpload, this.categoryObj,"add").subscribe((percentage) => {
        },
          (err:any) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong")
            console.log("Error in upload  image", err);
          })
      }
    }
  }


  
}
