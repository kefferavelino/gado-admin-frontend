import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/firestore';

import { AngularFireStorage } from '@angular/fire/storage';
import { Observable, combineLatest, of } from 'rxjs';
import { map, mergeMap, finalize } from 'rxjs/operators';

import { AuthService} from '../auth.service'

import { User } from '../models/user.model'

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private auth: AuthService,
              private afs: AngularFirestore,
              private storage: AngularFireStorage) { }

  get user(): Observable<User>{
     let uid = this.auth.user.pipe(map(user => user ? user.uid : null))
     return uid.pipe(
       mergeMap(uid => {
         return this.getUserByUid(uid)
       })
     )
  }

  getUserByUid(uid: string): Observable<User>{
    return this.afs.doc<User>(`users/${uid}`).valueChanges().pipe(
      map(curUser => {console.log(curUser); return {uid: uid, ...curUser}})
    )
  }

  updateUser(user: User){
    return this.afs.doc<User>(`users/${user.uid}`).update(user)
  }

  updateProfilePicture(user:User, picture: Blob){
    const ref = this.storage.ref(`users/${user.uid}/profile.jpg`)
    let url: Observable<string>

    ref.put(picture).snapshotChanges().pipe(
      finalize(() => {
        url = ref.getDownloadURL()
        url.subscribe(url =>{
          let updatedUser = {...user, photoURL: url}
          console.log(updatedUser)
          this.updateUser(updatedUser)
        })
      })
    ).subscribe()
  }

  getAllPictures(uid: string){
  }



  // getProfileUrl(uid: string): Observable<string>{
  //   const ref = this.storage.ref(`users/${uid}/profile.jpg`);
  //   return ref.getDownloadURL();
  // }

}
