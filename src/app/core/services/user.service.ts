import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';

import { AngularFireStorage } from '@angular/fire/compat/storage';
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

  constructor(private afs: AngularFirestore,
              private storage: AngularFireStorage) { }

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
    return this.afs.doc<User>(`users/${uid}`).valueChanges().pipe(
      mergeMap((curUser: User) => {
        let updatedUser: User = {uid: uid, ...curUser}
        return this.getProfilePictureURL(updatedUser).pipe(
          map(url => {return<User>{...updatedUser,  photoURL: url}})
        )

      })
    )
  }

  async updateUser(user: User): Promise<User>{
    this.setUser(user)
    await this.afs.doc<User>(`users/${user.uid}`).update(user)
    return user
  }

  updateProfilePicture(user:User, picture: Blob): Observable<any>{
    const ref = this.storage.ref(`users/${user.uid}/profile.jpg`)

    return ref.put(picture).snapshotChanges().pipe(
      finalize(() => {}),
      switchMap(snapshot => ref.getDownloadURL()),
      switchMap(url => from( this.updateUser({...user, photoURL: url})))
      )
  }

  getProfilePictureURL(user: User): Observable<string>{
    const ref = this.storage.ref(`users/${user.uid}/profile.jpg`)
    return ref.getDownloadURL()
  }

  clearSubscriptions(){
    this.userSubscription?.unsubscribe()
    this.snapshotSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
  }


}
