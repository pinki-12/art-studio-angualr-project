import { Component, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../shared/category/category.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { DatePipe } from '@angular/common';
import { Category } from '../../models/category/category.model';
import { map } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-category',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './manage-category.component.html',
  styleUrl: './manage-category.component.css'
})
export class ManageCategoryComponent implements OnInit{

  
  categories:Category[]=[]

  constructor(private categoryS:CategoryService, private toastr:ToastrService, private spinner:NgxSpinnerService){}

  ngOnInit(): void {
    this.getAllCategories()
  }

  getAllCategories(){
    this.spinner.show()
    this.categoryS.getAll().snapshotChanges().pipe(
      map(changes=> changes.map(c=> ({ id:c.payload.doc.id, ...c.payload.doc.data() as Category}) ))
    ).subscribe(
      (res)=>{
        this.spinner.hide()
        this.categories = res
        console.log(res);
        
      },
      (err)=>{
        console.log("Error in getting categories",err);
        this.toastr.error("Something Went Wrong")
        
      }
    )
  }

  delete(id: any, status: any) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.spinner.show()
        this.categoryS.deleteData(id, { status: status }).then(
          () => {
            this.spinner.hide()
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success"
            });
            this.getAllCategories()
          },
          (err) => {
            this.spinner.hide()
            this.toastr.error("Something Went Wrong", "Try Again")
            console.log("Error In deleting Category", err);
          }
        )
      }
    });
  }

}
