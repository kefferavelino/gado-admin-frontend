import { Injectable } from '@angular/core';
import { Router } from '@angular/router'

import { Auth, signInWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';

import { Observable } from 'rxjs';
import { switchMap,  } from 'rxjs/operators';

import { MessagingService } from 'src/app/core/services/messaging.service'
import { UserService } from 'src/app/core/services/user.service';

import { User } from 'firebase/auth';

import { API_URI } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user: Observable<User>;

  constructor(
    private afAuth: Auth,
    private router: Router,
    private message: MessagingService,
    private userService: UserService,
    private http: HttpClient,
  ) {
      this.user = authState(this.afAuth)
    }


  login(email: string, password: string) {
    signInWithEmailAndPassword(this.afAuth, email, password)
    .then(value => {
      this.notifyLogin(value.user.uid);
      this.router.navigate(['/']);
      
    })
    .catch(err => {
      console.log('Something went wrong:',err.message);
      this.message.error(`Erro: ${err.message}`,'Não deu certo')
    });
  }

  logout(){
    this.userService.clearSubscriptions()
    signOut(this.afAuth).then(() => {
        this.router.navigate(['/login']);
    });
  }

  get token():Observable<any>{
    return this.user.pipe(
      switchMap((user: User) => user?.getIdToken())
    )
  }

  notifyLogin(uid: string) {
    console.log(`${API_URI}notify/${uid}`)
    this.http.post(`${API_URI}notify/${uid}`,
      {
        title: "GadoAdmin - Notificação de Login",
        body: `Login realizado em ${new Date()}`
      }).subscribe(_ => console.log(_))
  }
}
