import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { FarmService } from 'src/app/core/services/farm.service';

import { Farm } from '../models/farm.model'

@Injectable()
export class FarmsInterceptor implements HttpInterceptor {

  constructor(private farmsService: FarmService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    const activeFarm: Farm = this.farmsService.activeFarm
    const visibleFarms: string[] = this.farmsService.visibleFarms
    let newReq: HttpRequest<unknown> = req.clone()

    if (req.method === 'GET' || req.method === 'DELETE'){
      newReq = req.clone({
        setParams: {properties: visibleFarms.join(',')}
      })
    }
    else{
      if(!req.body?.property) newReq = req.clone( {body: {...req.body, property: activeFarm.uid}} )
    }

    return next.handle(newReq);
  }
}
