import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';
import { Observable, from, of, combineLatest } from 'rxjs'
import { map, mergeMap } from 'rxjs/operators'

import { StorageReference, UploadResult, ref, uploadBytes, deleteObject, getDownloadURL, listAll } from 'firebase/storage'
import { Storage } from '@angular/fire/storage';


export interface FbImage {
  imageRef: StorageReference,
  imageURL: string
}

@Injectable({
  providedIn: 'root'
})
export class FbStorageService {

  private injector = inject(Injector);

  constructor(private storage: Storage) { }

  getAllFiles(path: string): Observable<any>{
    const storageRef = ref(this.storage, path)

    return runInInjectionContext(this.injector, () =>
      from(listAll(storageRef)).pipe(
        map(result => result.items.map(ref => this._addDownloadUrl(ref))),
        mergeMap(result => {
          return (!!result.length ? combineLatest(result) : of(null))
        }),
      )
    )
  }

  uploadFile(path: string, file: File): Observable<UploadResult>{
    const storageRef = ref(this.storage, path)
    return runInInjectionContext(this.injector, () => from(uploadBytes(storageRef, file)))
  }

  deleteFile(path: string): Observable<any>{
    const storageRef = ref(this.storage, path)
    return runInInjectionContext(this.injector, () => from(deleteObject(storageRef)))
  }

  private _addDownloadUrl(ref: StorageReference): Observable<FbImage>{
    return runInInjectionContext(this.injector, () =>
      from(getDownloadURL(ref)).pipe(
        map(result => {
          return {imageRef: ref, imageURL: result}
        })
      )
    )
  }

}
