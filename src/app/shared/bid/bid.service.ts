import { Injectable } from '@angular/core';
import { AngularFirestoreCollection, AngularFirestore } from '@angular/fire/compat/firestore';
import { Bid } from '../../models/bid/bid.model';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class BidService {


  dbPath: string = "/Bids"
  bidsRef: AngularFirestoreCollection<Bid>

  constructor(private db: AngularFirestore,private toastr : ToastrService) {
    this.bidsRef = db.collection(this.dbPath)
  }

  addData(data: any) {
    data.status = "pending"
    data.createdAt = Date.now()
    return this.bidsRef.add({ ...data });
  }


  getAll(id: any): AngularFirestoreCollection<Bid> {
    return this.db.collection(this.dbPath, (ref) =>
      ref.where("paintingId", "==", id)
        .orderBy("price", "desc")
    );
  }


  getSingle(id: any) {
    return this.bidsRef.doc(id).valueChanges()
  }



  approveBid(id: any, paintingId: any) {
    return this.bidsRef.doc(id).update({
      status: 'accepted'
    }).then(() => {
      return this.bidsRef.ref.where('paintingId', '==', paintingId).get();
    }).then((querySnapshot) => {
      const updatePromises: any[] = [];
      querySnapshot.forEach((doc) => {
        if (doc.id !== id) {
          updatePromises.push(this.bidsRef.doc(doc.id).update({ status: 'rejected' }));
          this.toastr.success("Success")
          
        
        }
      });
      return Promise.all(updatePromises);
    }).catch((error) => {
      console.error('Error updating bids: ', error);
    });
  }



  deleteData(id: any) {
    return this.bidsRef.doc(id).delete()
  }
}
