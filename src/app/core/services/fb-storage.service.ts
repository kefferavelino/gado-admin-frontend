import { Injectable } from '@angular/core';
import { Observable, from, of, combineLatest, zip } from 'rxjs'
import { map, mergeMap, startWith, tap } from 'rxjs/operators'

import firebase from 'firebase/compat/app'
import 'firebase/storage'

export interface FbImage {
  imageRef: firebase.storage.Reference,
  imageURL: string
}

@Injectable({
  providedIn: 'root'
})
export class FbStorageService {

  constructor() { }

  getAllFiles(path: string): Observable<any>{
    const storageRef = firebase.storage().ref(path)

    return from(storageRef.listAll()).pipe(
      map(result => result.items.map(ref => this._addDownloadUrl(ref))),
      mergeMap(result => {
        return (!!result.length ? combineLatest(result) : of(null))
      }),
    )
  }

  uploadFile(path: string, file: File): Observable<firebase.storage.UploadTaskSnapshot>{
    const storageRef = firebase.storage().ref(path)
    return from(storageRef.put(file))
  }

  deleteFile(path: string): Observable<any>{
    const storageRef = firebase.storage().ref(path)
    return from(storageRef.delete())
  }

  private _addDownloadUrl(ref: firebase.storage.Reference): Observable<FbImage>{
    return from(ref.getDownloadURL()).pipe(
      map(result => {
        return {imageRef: ref, imageURL: result}
      })
    )
  }

}
