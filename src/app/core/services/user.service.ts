import { HttpClient } from '@angular/common/http';
import { Injectable, Injector, runInInjectionContext } from '@angular/core';
import { Firestore, doc, updateDoc, docData, collection, query, where, getDocs, addDoc, setDoc, getDoc } from '@angular/fire/firestore'

import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Observable, BehaviorSubject, Subscription, from, of } from 'rxjs';
import { map, mergeMap, finalize, switchMap, catchError } from 'rxjs/operators';
import { API_URI } from 'src/environments/environment';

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
    private injector: Injector,
    private storage: Storage,
    private http: HttpClient) { }

  setUser(user: User) {
    this._user.next(user)
  }

  async createUser(uid: string, user: Partial<User>): Promise<void> {
    await runInInjectionContext(this.injector, () => setDoc(doc(this.afs, `users/${uid}`), user));
    console.log('User created with UID:', user);
  }

  get user(): User {
    return this._user.value
  }

  get user$(): BehaviorSubject<User> {
    return this._user
  }

  initializeUser(uid: string) {
    this.userSubscription = this.getUserByUid(uid).subscribe(user => {
      this._user.next(user)
    })
  }

  getUserByUid(uid: string): Observable<User> {
    // Ensure AngularFire APIs run inside Angular's injection context
    const ref = doc(this.afs, `users/${uid}`);
    const live$ = runInInjectionContext(this.injector, () => docData(ref));
    const source$ = live$.pipe(
      // Fallback: if runtime complains about Query vs DocumentReference, use one-shot getDoc
      catchError(err => {
        console.warn('[UserService.getUserByUid] Falling back to getDoc for uid', uid, err);
        return runInInjectionContext(this.injector, () => 
          from(getDoc(ref)).pipe(map(snap => (snap.data() as any)))
        );
      })
    );
    return source$.pipe(
      mergeMap((curUser: User) => {
        let updatedUser: User = { uid: uid, ...curUser }
        return this.getProfilePictureURL(updatedUser).pipe(
          map(url => { return <User>{ ...updatedUser, photoURL: url } })
        )
      })
      // Help diagnose "Expected Query but got DocumentReference" issues by logging the failure site
      ,
      catchError(err => {
        console.error('[UserService.getUserByUid] Firestore stream error for uid', uid, err);
        throw err;
      })
    )
  }

  async updateUser(user: User): Promise<User> {
    this.setUser(user)
    await runInInjectionContext(this.injector, () => updateDoc(doc(this.afs, `users/${user.uid}`), { user }))
    return user
  }

  updateProfilePicture(user: User, picture: Blob): Observable<any> {
    const storageRef = ref(this.storage, `users/${user.uid}/profile.jpg`)

    return from(uploadBytes(storageRef, picture)).pipe(
      finalize(() => { }),
      switchMap(() => runInInjectionContext(this.injector, () => getDownloadURL(storageRef))),
      switchMap((url: string) => from(this.updateUser({ ...user, photoURL: url })))
    )
  }

  getProfilePictureURL(user: User): Observable<string> {
    const storageRef = ref(this.storage, `users/${user.uid}/profile.jpg`)
    return runInInjectionContext(this.injector, () => 
      from(getDownloadURL(storageRef)).pipe(
        // If the file does not exist or other errors occur, fall back to empty string
        // so UI can use its own default image without throwing
        catchError(_ => of(''))
      )
    )
  }

  clearSubscriptions() {
    this.userSubscription?.unsubscribe()
    this.snapshotSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
  }

  async updateNotificationList(sub: PushSubscription, curUser: User) {


    const subJson = sub.toJSON()
    //console.log(subJson)

    const timestamp = Date.now()

    const notificationsRef = collection(this.afs, 'notifications')
    const q = query(notificationsRef, where('endpoint', '==', subJson.endpoint))
    const querySnapshot = await runInInjectionContext(this.injector, () => getDocs(q))

    if (querySnapshot.empty) {
      const docRef = await runInInjectionContext(this.injector, () => addDoc(notificationsRef, { ...subJson, timestamp, user: curUser.uid }))
    } else {
      querySnapshot.forEach((doc) => {
        runInInjectionContext(this.injector, () => updateDoc(doc.ref, { ...doc.data(), timestamp, user: curUser.uid }))
      })
    }

  }




}
