import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { UntypedFormGroup } from '@angular/forms';

import { Subscription, Observable } from 'rxjs';

import { Animal, Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { CattleService } from '../../cattle.service'
import { GlobalService } from 'src/app/core/services/global.service';

import * as dayjs from 'dayjs';

import { FbImage } from 'src/app/core/services/fb-storage.service'

@Component({
    selector: 'gadm-animal-main',
    templateUrl: './animal-main.component.html',
    styleUrls: ['./animal-main.component.scss'],
    standalone: false
})
export class AnimalMainComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalForm: UntypedFormGroup

  animalImages: FbImage[]
  animalImagesURL: string[]

  breedOptions = this.global.breedOptions
  eventTypes = this.global.eventTypes
  filteredDamOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;

  private imagesSubscription: Subscription
  private updloadSubscription: Subscription
  private deleteSubscription: Subscription

  constructor(private global: GlobalService,
              public router: Router,
              private route: ActivatedRoute,
              private cattle: CattleService) { }

  ngOnInit() {

  }

  ngOnChanges() {
    //redefine images based on firebase storage content
    if(this.imagesSubscription) this.imagesSubscription.unsubscribe()
    this.imagesSubscription = this.cattle.getAnimalImages(this.curAnimal._id).subscribe(
      (images: FbImage[]) => {
        this.animalImages = images
        images
          ? this.animalImagesURL = this.animalImages.map(image => image.imageURL)
          : this.animalImagesURL = [this.defineImg(this.curAnimal.breed)]
      }
    )
  }

  ngOnDestroy(){
    this.imagesSubscription?.unsubscribe()
    this.updloadSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()
  }

  displayEventDate(event?: BasicEvent): string | undefined {
    return event ? `${dayjs(event.date).format('DD/MM/YYYY')}` : undefined;
  }

  displayFnSelect(opt: any): string {
    return opt.value
  }

  displayEventType = (eventType?: string) => {
    return eventType ? this.eventTypes.filter(event => event.value === eventType)[0].display : undefined
  }

  defineImg(breed: string): string{
    let imagePath = this.breedOptions.filter(breedOpt => breedOpt.value === breed)[0].img
    return `/assets/img/${ imagePath||'nelore.png' }`
  }

  navToEvent(event: BasicEvent, eventType: string, entry?: boolean){
    let path: string = eventType ? this.eventTypes.filter(event => event.value === eventType)[0].path : '/'
    path =  entry ? path.replace('selling', 'buying') : path
    let nav: any = !event ? ['.'] : [path, event._id]
    this.router.navigate(nav, { relativeTo: this.route })
  }

  logE(e: any){
    console.log(e)
  }

  uploadImage(file: File){
    this.updloadSubscription = this.cattle.uploadAnimalImage(this.curAnimal._id, file).subscribe({
      next: () => this.ngOnChanges()
    })
  }

  deleteImage(imageURL: string){
    if(this.animalImages){
      let image = this.animalImages.filter(image => image.imageURL === imageURL)[0]
      this.deleteSubscription = this.cattle.deleteAnimalImage(image.imageRef.fullPath).subscribe({
        next: () => this.ngOnChanges()
      })
    } else {
      console.log('no file to delete')
    }
  }

  addWeight(){
    console.log('TODO - add weight')
  }
}
