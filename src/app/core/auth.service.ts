import { Injectable, Injector, runInInjectionContext } from '@angular/core';
import { Router } from '@angular/router'

import { Auth, signInWithEmailAndPassword, signOut, authState, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { updateProfile } from 'firebase/auth';

import { Observable } from 'rxjs';
import { switchMap,  } from 'rxjs/operators';

import { MessagingService } from 'src/app/core/services/messaging.service'
import { UserService } from 'src/app/core/services/user.service';

import { User } from 'firebase/auth';

import { API_URI } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http';
import { FarmService } from 'src/app/core/services/farm.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user: Observable<User>;

  constructor(
    private afAuth: Auth,
    private injector: Injector,
    private router: Router,
    private message: MessagingService,
    private userService: UserService,
    private http: HttpClient,
    private farmService: FarmService,
  ) {
      // Ensure AngularFire auth observable is created within injection context
      this.user = runInInjectionContext(this.injector, () => authState(this.afAuth))
    }


  login(email: string, password: string) {
    runInInjectionContext(this.injector, () =>
      signInWithEmailAndPassword(this.afAuth, email, password)
    )
    .then(value => {
      this.notifyLogin(value.user.uid);
      this.router.navigate(['/']);
      
    })
    .catch(err => {
      console.log('Something went wrong:',err.message);
      this.message.error(`Erro: ${err.message}`,'Não deu certo')
    });
  }

  async register(email: string, password: string, displayName?: string, propertyName?: string, propertyBrand?: string) {
    console.log
    try {
      const cred = await runInInjectionContext(this.injector, () => createUserWithEmailAndPassword(this.afAuth, email, password));
      if (displayName) {
        try {
          await runInInjectionContext(this.injector, () => updateProfile(cred.user, { displayName }));
        } catch (e) {
          console.warn('Could not set displayName on profile:', e);
        }
      }
      // Create initial property (farm), then user document with property link
      let propertyUid: string | undefined = undefined;
      if (propertyName) {
        try {
          propertyUid = await this.farmService.createFarm({ name: propertyName, brand: propertyBrand || '', owner: cred.user.uid });
        } catch (e) {
          console.warn('Could not create initial property:', e);
        }
      }
      try {
        await this.userService.createUser(cred.user.uid, {
          uid: cred.user.uid,
          email: cred.user.email,
          displayName: displayName || cred.user.displayName || '',
          properties: propertyUid ? [propertyUid] : []
        });
      } catch (e) {
        console.warn('Could not create initial user document:', e);
      }
      this.notifyLogin(cred.user.uid);
      this.router.navigate(['/']);
    } catch (err: any) {
      console.log('Something went wrong:', err?.message);
      this.message.error(`Erro: ${err?.message}`, 'Não deu certo');
    }
  }

  logout(){
    this.userService.clearSubscriptions()
    runInInjectionContext(this.injector, () => signOut(this.afAuth)).then(() => {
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
