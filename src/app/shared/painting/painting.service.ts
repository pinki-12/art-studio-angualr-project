import { Injectable } from '@angular/core';
import { AngularFirestoreCollection, AngularFirestore } from '@angular/fire/compat/firestore';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { Painting } from '../../models/painting/painting.model';

@Injectable({
  providedIn: 'root'
})
export class PaintingService {

  dbPath: string = "/Paintings"

  paintingRef: AngularFirestoreCollection<Painting>
  constructor(private db: AngularFirestore, private cloudinary: CloudinaryService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router) {
    this.paintingRef = db.collection(this.dbPath)
  }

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
    data.userId = sessionStorage.getItem('id')
    var userData = sessionStorage.getItem('data');
    if (userData) {
      var parsedData = JSON.parse(userData);
      var userName = parsedData.name;
      var userContact = parsedData.contact;
    }
    data.userName = userName
    data.userContact = userContact
    data.status = true
    data.isDealClosed = false
    data.createdAt = Date.now()
    this.paintingRef.add({ ...data }).then(() => {
      this.spinner.hide()
      this.toastr.success("Painting Added Successfully ")
      this.router.navigateByUrl('/user/view-mypaintings')
    },
      (err) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in upload  image", err);
      });
  }

  updateData(id: any, data: any) {
    this.paintingRef.doc(id).update(data).then(() => {
      this.spinner.hide()
      this.toastr.success("Painting Updated")
      this.router.navigateByUrl('/user/view-mypaintings')
    },
      (err: any) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in update  image", err);
      });
  }

  myPaintings(): AngularFirestoreCollection<Painting> {
    const userId = sessionStorage.getItem('id');
    return this.db.collection(this.dbPath, (ref) =>
      ref.where("userId", '==', userId).where("status", '==', true)
    );
  }




  allPaintings(): AngularFirestoreCollection<Painting> {
    let userId = sessionStorage.getItem('id');
    return this.db.collection(this.dbPath, ref =>
      ref.where("status", '==', true)
        .where("userId", '!=', userId)
        .orderBy("isDealClosed", "asc")
    );
  }

  
  allPaintingsByCategory(categoryId: any): AngularFirestoreCollection<Painting> {
    let userId = sessionStorage.getItem('id');
    return this.db.collection(this.dbPath, ref =>
      ref.where("status", '==', true).where("categoryId", '==', categoryId)
        .where("userId", '!=', userId)
        .orderBy("isDealClosed", "asc")
    );
  }


  adminAllPaintings(): AngularFirestoreCollection<Painting> {
    let userId = sessionStorage.getItem('id');
    return this.db.collection(this.dbPath, ref => ref.where("status", '==', true).orderBy("isDealClosed", "asc")
    );
  }





  getSingle(id: any) {
    return this.paintingRef.doc(id).valueChanges()
  }



  deletePainting(id: any, data: any) {
    return this.paintingRef.doc(id).update(data)
  }
}
