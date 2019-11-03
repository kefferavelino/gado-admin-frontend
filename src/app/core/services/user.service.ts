import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/firestore';

import { AngularFireStorage } from '@angular/fire/storage';
import { Observable, combineLatest, of } from 'rxjs';
import { map, mergeMap } from 'rxjs/operators';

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
      map(curUser => {return {uid: uid, ...curUser}})
    )
  }

  updateUser(user: User){
    return this.afs.doc<User>(`users/${user.uid}`).update(user)
  }

  //uploadPhoto(user: User, )



  // getProfileUrl(uid: string): Observable<string>{
  //   const ref = this.storage.ref(`users/${uid}/profile.jpg`);
  //   return ref.getDownloadURL();
  // }

}
