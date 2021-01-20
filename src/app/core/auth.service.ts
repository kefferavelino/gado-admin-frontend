import { Injectable } from '@angular/core';
import { Router } from '@angular/router'

import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFirestore } from '@angular/fire/firestore';

import { Observable, from } from 'rxjs';
import { switchMap,  } from 'rxjs/operators';

import { MessagingService } from 'src/app/core/services/messaging.service'
import { UserService } from 'src/app/core/services/user.service';

import firebase from 'firebase/app';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user: Observable<firebase.User>;

  constructor(
    private afAuth: AngularFireAuth,
    private afs: AngularFirestore,
    private router: Router,
    private message: MessagingService,
    private userService: UserService
  ) {
      this.user = this.afAuth.authState
    }


  login(email: string, password: string) {
    this.afAuth
    .signInWithEmailAndPassword(email, password)
    .then(value => {
      console.log('Nice, it worked!');
      this.router.navigate(['/']);
    })
    .catch(err => {
      console.log('Something went wrong:',err.message);
      this.message.error(`Erro: ${err.message}`,'Não deu certo')
    });
  }

  logout(){
    this.userService.clearSubscriptions()
    this.afAuth.signOut().then(() => {
        this.router.navigate(['/login']);
    });
  }

  get token():Observable<any>{
    return this.user.pipe(
      switchMap((user: firebase.User) => user.getIdToken())
    )
  }





}
