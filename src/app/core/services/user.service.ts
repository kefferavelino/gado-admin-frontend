import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';

import { AngularFireStorage } from '@angular/fire/storage';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';
import { map, finalize } from 'rxjs/operators';

import { User } from '../models/user.model'

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private _user = new BehaviorSubject(undefined)

  userSubscription: Subscription
  snapshotSubscription: Subscription
  urlSubscription: Subscription

  constructor(private afs: AngularFirestore,
              private storage: AngularFireStorage) { }

  setUser(user: User) {
    this._user.next(user)
  }

  get user(): User {
    return this._user.value
  }

  initializeUser(uid: string){
    this.userSubscription = this.getUserByUid(uid).subscribe(user => this._user.next(user))
  }

  getUserByUid(uid: string): Observable<User>{
    return this.afs.doc<User>(`users/${uid}`).valueChanges().pipe(
      map(curUser => {return {uid: uid, ...curUser}})
    )
  }

  updateUser(user: User): Promise<void>{
    return this.afs.doc<User>(`users/${user.uid}`).update(user)
  }

  updateProfilePicture(user:User, picture: Blob){
    const ref = this.storage.ref(`users/${user.uid}/profile.jpg`)
    let url: Observable<string>

    this.snapshotSubscription = ref.put(picture).snapshotChanges().pipe(
      finalize(() => {
        url = ref.getDownloadURL()
        this.urlSubscription = url.subscribe(url =>{
          let updatedUser = {...user, photoURL: url}
          console.log(updatedUser)
          this.updateUser(updatedUser)
        })
      })
    ).subscribe()
  }

  getAllPictures(uid: string){
  }

  clearSubscriptions(){
    this.userSubscription?.unsubscribe()
    this.snapshotSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
  }


}
