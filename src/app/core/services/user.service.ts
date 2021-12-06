import { Injectable } from '@angular/core';
import { Firestore, doc, updateDoc, docData } from '@angular/fire/firestore/lite'

import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Observable, BehaviorSubject, Subscription, from } from 'rxjs';
import { map, mergeMap, finalize, switchMap } from 'rxjs/operators';

import { User } from '../models/user.model'

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private _user = new BehaviorSubject(undefined)

  userSubscription: Subscription
  snapshotSubscription: Subscription
  urlSubscription: Subscription

  constructor(private afs: Firestore,
              private storage: Storage) { }

  setUser(user: User) {
    this._user.next(user)
  }

  get user(): User {
    return this._user.value
  }

  get user$(): BehaviorSubject<User> {
    return this._user
  }

  initializeUser(uid: string){
    this.userSubscription = this.getUserByUid(uid).subscribe(user => this._user.next(user))
  }

  getUserByUid(uid: string): Observable<User>{
    return docData(doc(this.afs, `users/${uid}`)).pipe(
        mergeMap((curUser: User) => {
          let updatedUser: User = {uid: uid, ...curUser}
          return this.getProfilePictureURL(updatedUser).pipe(
            map(url => {return <User>{...updatedUser,  photoURL: url}})
          )
        })
    )
  }

  async updateUser(user: User): Promise<User>{
    this.setUser(user)
    await updateDoc(doc(this.afs, `users/${user.uid}`), {user})
    return user
  }

  updateProfilePicture(user:User, picture: Blob): Observable<any>{
    const storageRef = ref(this.storage,`users/${user.uid}/profile.jpg`)

    return from(uploadBytes(storageRef, picture)).pipe(
      finalize(() => {}),
      switchMap(() => getDownloadURL(storageRef)),
      switchMap((url: string) => from( this.updateUser({...user, photoURL: url})))
      )
  }

  getProfilePictureURL(user: User): Observable<string>{
    const storageRef = ref(this.storage,`users/${user.uid}/profile.jpg`)
    return from(getDownloadURL(storageRef))
  }

  clearSubscriptions(){
    this.userSubscription?.unsubscribe()
    this.snapshotSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
  }


}
