import { Component, EventEmitter, OnInit, OnChanges, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'gadm-featured-image',
  templateUrl: './featured-image.component.html',
  styleUrls: ['./featured-image.component.scss']
})
export class FeaturedImageComponent implements OnInit, OnChanges {

  @Input() images: any
  @Output() uploadImage = new EventEmitter<any>()
  @Output() deleteImage = new EventEmitter<any>()
  selectedImage: any

  @ViewChild('slideshow', {static: false}) slideshow: any;
  constructor() { }

  ngOnInit() {
  }

  ngOnChanges() {
    if(typeof(this.images) === 'string') this.images = [this.images]
  }

  _uploadImage(event: any) {
    this.selectedImage = event.target.files[0];
    this.uploadImage.emit(this.selectedImage)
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
