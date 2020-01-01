import { Component, EventEmitter, OnInit, OnChanges, Input, Output, ViewChild } from '@angular/core';
import { Observable } from 'rxjs'
import { take } from 'rxjs/operators'

import { Ng2ImgMaxService } from 'ng2-img-max'

@Component({
  selector: 'gadm-featured-image',
  templateUrl: './featured-image.component.html',
  styleUrls: ['./featured-image.component.scss']
})
export class FeaturedImageComponent implements OnInit, OnChanges {

  @Input() images: any
  @Output() uploadImage = new EventEmitter<any>()
  @Output() deleteImage = new EventEmitter<any>()
  //selectedImage: any

  @ViewChild('slideshow', {static: false}) slideshow: any;
  constructor(private ng2ImgMaxService: Ng2ImgMaxService) { }

  ngOnInit() {
    //console.log(this.images)
  }

  ngOnChanges() {
    if(typeof(this.images) === 'string') this.images = [this.images]
  }

  _uploadImage(event: any) {
    this.ng2ImgMaxService.resizeImage(event.target.files[0], 2000, 2000).pipe(take(1)).subscribe(
      resizedImage => this.uploadImage.emit(resizedImage)
    )

  }

  _deleteImage(){
    this.deleteImage.emit(this.images[this.slideshow.slideIndex])
  }

  logIndex(){
    console.log(this.images[this.slideshow.slideIndex])
    this.images.splice(this.slideshow.slideIndex, 1)
    console.log(this.images)
  }


}
