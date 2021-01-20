import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { Subscription, Observable } from 'rxjs';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { AnimalDetailService } from '../../animal-detail/animal-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';

import { FbImage } from 'src/app/core/services/fb-storage.service'

@Component({
  selector: 'gadm-sire-main',
  templateUrl: './sire-main.component.html',
  styleUrls: ['./sire-main.component.scss']
})
export class SireMainComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  animalImages: FbImage[]
  animalImagesURL: string[]

  breedOptions = this.global.breedOptions
  sexOptions = this.global.sexOptions

  private imagesSubscription: Subscription
  private uploadSubscription: Subscription
  private deleteSubscription: Subscription

  constructor(private global: GlobalService,
              private animalService: AnimalDetailService) { }

  ngOnInit() {
  }

  ngOnChanges() {
    //redefine images based on firebase storage content
    if(this.imagesSubscription) this.imagesSubscription.unsubscribe()
    this.imagesSubscription = this.animalService.getAnimalImages(this.curAnimal._id).subscribe(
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
    this.uploadSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()

  }

  defineImg(breed: string): string{
    let imagePath = this.breedOptions.filter(breedOpt => breedOpt.value === breed)[0].img
    return `/assets/img/${ imagePath||'nelore.png' }`
  }

  uploadImage(file: File){
    this.uploadSubscription = this.animalService.uploadAnimalImage(this.curAnimal._id, file).subscribe(
      ret => {
        this.ngOnChanges()
      }
    )
  }

  deleteImage(imageURL: string){
    if(this.animalImages){
      let image = this.animalImages.filter(image => image.imageURL === imageURL)[0]
      this.deleteSubscription = this.animalService.deleteAnimalImage(image.imageRef.fullPath).subscribe(
        ret => {
          this.ngOnChanges()
        }
      )
    } else {
      console.log('no file to delete')
    }
  }

}
