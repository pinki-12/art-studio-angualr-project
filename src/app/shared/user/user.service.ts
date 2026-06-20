import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestoreCollection, AngularFirestore } from '@angular/fire/compat/firestore';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Observable, map } from 'rxjs';
import { User } from '../../models/user/user.model';

import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { FileUpload } from '../../models/file-upload/file-upload.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

 
  dbPath: string = "/users"

  userRef: AngularFirestoreCollection<User>
  constructor(private db: AngularFirestore, private cloudinary: CloudinaryService, private toastr: ToastrService, private spinner: NgxSpinnerService, private router: Router, private auth: AngularFireAuth, private authService: AuthService) {
    this.userRef = db.collection(this.dbPath)
  }

  uploadFile(fileUpload: FileUpload, data: any, type: any): Observable<number> {
    return new Observable<number>((observer) => {
      this.cloudinary.upload(fileUpload.file!).subscribe({
        next: (res) => {
          observer.next(res.percentage);
          if (res.url) {
            data.idProof = res.url;
            if (type == 'add') { this.register(data) }
            else { this.updateProfile(data.id, data) }
            observer.complete();
          }
        },
        error: (err) => observer.error(err)
      });
    });
  }
  register(data: any) {
    data.status = true
    data.createdAt = Date.now()
    data.userType = 2
    this.auth.createUserWithEmailAndPassword(data.email, data.password).then((res: any) => {
      data.uid = res.user.uid
      delete data.password
      return this.userRef.add({ ...data }).then(() => {
        this.spinner.hide()
        this.toastr.success("Registration Successfull !")
        this.router.navigateByUrl("/login")
      },
        (err) => {
          this.spinner.hide()
          this.toastr.error(err, "Error")
          console.log("Error in Register", err);
        }
      )
    },
      (err) => {
        this.spinner.hide()
        this.toastr.error(err, "Error")
        console.log("Error in Add Customer", err);
      })
  }

  updateProfile(id: any, data: any) {
    this.userRef.doc(id).update(data).then(() => {
      this.spinner.hide()
      this.toastr.success("Profile Updated")
      this.router.navigateByUrl('/user/update-profile')
    },
      (err: any) => {
        this.spinner.hide()
        this.toastr.error("Something Went Wrong")
        console.log("Error in update  image", err);
      });
  }

  vendorAllMenu(): AngularFirestoreCollection<User> {
    const vendorId = sessionStorage.getItem('id');
    return this.db.collection(this.dbPath, (ref) =>
      ref.where("vendorId", '==', vendorId).where("status", '==', true)
    );
  }




  getAllCustomers(): AngularFirestoreCollection<User> {
    return this.db.collection(this.dbPath, (ref) => ref.where("userType", '==', 2))
  }

  getSingle(id: any) {
    return this.userRef.doc(id).valueChanges()
  }


  deleteMenu(id: any, data: any) {
    return this.userRef.doc(id).update(data)
  }


  update(id: any, data: any) {
    return this.userRef.doc(id).update(data)
  }



  login(email: any, password: any) {
    this.spinner.show();
    this.auth.signInWithEmailAndPassword(email, password).then((res) => {
      this.db.collection(this.dbPath, (ref) => ref.where('uid', '==', res.user?.uid)).snapshotChanges().pipe(
        map(changes => changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() as User })))
      ).subscribe((user) => {
        if (user[0].status ) {
          if (user[0].userType == 2) {
            this.spinner.hide();
            this.toastr.success("Login Successful");
            this.router.navigateByUrl('/user/home');
            this.authService.setData(user[0]);
          }
          else if (user[0].userType == 1) {
            this.spinner.hide();
            this.authService.setData(user[0]);
            this.toastr.success("Login Successful");
            this.router.navigateByUrl("/admin/dashboard");
          }
          else {
            this.spinner.hide();
            this.toastr.error("Unknown user type");
          }
        } else {
          this.spinner.hide();
            this.toastr.error("Please contact admin","Your account is inactive");
        }
      }, (err) => {
        this.spinner.hide();
        this.toastr.error("Invalid Credentials");
        console.log("Error in login", err);
      });
    }, (err) => {
      this.spinner.hide();
      this.toastr.error("Invalid Credentials");
      console.log("Error in login", err);
    });
  }




}
