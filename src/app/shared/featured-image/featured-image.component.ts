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
    if(typeof(this.images) === 'string') this.images = [this.images]
    this.images.push('/assets/svg/add_a_photo.svg')
  }

  ngOnChanges() {
    if(typeof(this.images) === 'string') this.images = [this.images]
    this.images.push('/assets/svg/add_a_photo.svg')
  }

  _uploadImage(event: any) {
    this.selectedImage = event.target.files[0];
    //console.log(this.selectedImage)
    this.uploadImage.emit(this.selectedImage)
    //this.userService.updateProfilePicture(this.user, this.selectedImage)
  }


  _deleteImage(){
    //console.log(this.images[this.slideshow.slideIndex])
    this.deleteImage.emit(this.slideshow.slideIndex)
  }

  logIndex(){
    console.log(this.images[this.slideshow.slideIndex])
    this.images.splice(this.slideshow.slideIndex, 1)
    console.log(this.images)
  }

}
