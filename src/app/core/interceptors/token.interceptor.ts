import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { AuthService } from '../auth.service'

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    const userToken = this.authService.token
    if(!userToken){
      return next.handle(req.clone());
    }

    // if the endpoint is registered then acquire and inject token
    let headers = req.headers || new HttpHeaders();
    return this.authService.token.pipe(
        mergeMap((token: string) => {
            // if the user is not authenticated then drop the request
            if (!this.authService.user) {
                throw new Error('Cannot send request to registered endpoint if the user is not authenticated.');
            }
            console.log(token)
            // inject the header
            headers = headers.append('Authorization', `Bearer ${token}`);
            return next.handle(req.clone({ headers: headers }));
        }
      )
    );


    // //console.log(userToken)
    // const modifiedReq = req.clone({
    //   headers: req.headers.set('Authorization', `Bearer ${userToken}`),
    // });
    // return next.handle(modifiedReq);
  }
}
