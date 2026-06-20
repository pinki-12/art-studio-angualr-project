import { Component } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';
import Swal from 'sweetalert2';
import { Category } from '../../models/category/category.model';
import { CategoryService } from '../../shared/category/category.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-categories',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './view-categories.component.html',
  styleUrl: './view-categories.component.css'
})
export class ViewCategoriesComponent {

  
  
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

 

}
