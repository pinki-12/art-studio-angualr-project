import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Category } from '../../models/category/category.model';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  dbPath:string = "/category"

  categoryRef:AngularFirestoreCollection<Category>


  constructor(private db:AngularFirestore, private cloudinary: CloudinaryService,private toastr:ToastrService,private spinner : NgxSpinnerService,private router : Router) {this.categoryRef = db.collection(this.dbPath)}
  

  uploadFile(fileUpload: FileUpload, data: any, type: any): Observable<number> {
    return new Observable<number>((observer) => {
      this.cloudinary.upload(fileUpload.file!).subscribe({
        next: (res) => {
          observer.next(res.percentage);
          if (res.url) {
            data.imageUrl = res.url;
            if (type == 'add') { this.addData(data) }
            else { this.updateData(data.id, data) }
            observer.complete();
          }
        },
        error: (err) => observer.error(err)
      });
    });
  }


  addData(data: any) {
    this.spinner.show()
    data.createdAt = Date.now()
    data.status = true
    this.categoryRef.add({ ...data }).then(
      () => {
        this.spinner.hide()
        this.toastr.success("New Category Added", "Success")
        this.router.navigateByUrl('/admin/manage-category')
      },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong", "Try Again")
        console.log("Error in add category", err);

      }
    )
  }

  updateData(id: any, data: any) {
    this.categoryRef.doc(id).update(data).then(() => {
      this.spinner.hide()
      this.toastr.success("Data Updated")
      this.router.navigateByUrl('/admin/manage-category')
    },
      (err: any) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in update image", err);
      });
  }

    getAll(){
      // return this.categoryRef;
      return this.db.collection(this.dbPath, (ref)=>(ref.where("status","==",true)))
    }

    getSingle(id:any){
      return this.categoryRef.doc(id).valueChanges()
    }

    deleteData(id:any, data:any){
      return this.categoryRef.doc(id).update(data);
    }

    // deleteData(id:any){
    //   return this.categoryRef.doc(id).delete()
    // }
}
