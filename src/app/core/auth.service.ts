import { Injectable } from '@angular/core';
import { Router } from '@angular/router'

import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/firestore';

import { Observable, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

import { MessagingService } from 'src/app/core/services/messaging.service'


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user: Observable<any>;

  constructor(
    private afAuth: AngularFireAuth,
    private afs: AngularFirestore,
    private router: Router,
    private message: MessagingService,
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
    this.afAuth.signOut().then(() => {
        this.router.navigate(['/login']);
    });
  }


}
