import { Component, EventEmitter, OnInit, OnChanges, Input, Output, ViewChild } from '@angular/core';

import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { ImageTransform, Dimensions } from 'ngx-image-cropper/lib/interfaces'
import { ImageCroppedEvent } from 'ngx-image-cropper';


@Component({
    selector: 'gadm-featured-image',
    templateUrl: './featured-image.component.html',
    styleUrls: ['./featured-image.component.scss'],
    standalone: false
})
export class FeaturedImageComponent implements OnInit, OnChanges {

  @Input() images: any
  @Input() aspectRatio: number
  @Input() roundCropper: boolean
  @Output() uploadImage = new EventEmitter<any>()
  @Output() deleteImage = new EventEmitter<any>()
  //selectedImage: any

  @ViewChild('slideshow', {static: false}) slideshow: any;
  @ViewChild('newImgModal', {static: false}) newImgModal: ModalComponent

  constructor() { }

  ngOnInit() {
    //console.log(this.images)
  }

  ngOnChanges() {
    if(typeof(this.images) === 'string') this.images = [this.images]
  }

    imageChangedEvent: any = "";
    croppedImage: any = "";
    canvasRotation = 0;
    rotation = 0;
    scale = 1;
    showCropper = false;
    containWithinAspectRatio = true;
    transform: ImageTransform = {};

    fileChangeEvent(event: any): void {
      this.newImgModal.show();
      this.imageChangedEvent = event;
    }

    imageCropped(event: ImageCroppedEvent) {
      this.croppedImage = event.base64;
    }

    imageLoaded() {
      this.showCropper = true;
    }

    cropperReady(sourceImageDimensions: Dimensions) {
    }

    loadImageFailed() {
    }

    rotateLeft() {
      this.canvasRotation--;
      this.flipAfterRotate();
    }

    rotateRight() {
      this.canvasRotation++;
      this.flipAfterRotate();
    }

    private flipAfterRotate() {
      const flippedH = this.transform.flipH;
      const flippedV = this.transform.flipV;
      this.transform = {
        ...this.transform,
        flipH: flippedV,
        flipV: flippedH
      };
    }

    flipHorizontal() {
      this.transform = {
        ...this.transform,
        flipH: !this.transform.flipH
      };
    }

    flipVertical() {
      this.transform = {
        ...this.transform,
        flipV: !this.transform.flipV
      };
    }

    resetImage() {
      this.scale = 1;
      this.rotation = 0;
      this.canvasRotation = 0;
      this.transform = {};
    }

    zoomOut() {
      this.scale -= 0.1;
      this.transform = {
        ...this.transform,
        scale: this.scale
      };
    }

    zoomIn() {
      this.scale += 0.1;
      this.transform = {
        ...this.transform,
        scale: this.scale
      };
    }

    toggleContainWithinAspectRatio() {
      this.containWithinAspectRatio = !this.containWithinAspectRatio;
    }

    updateRotation() {
      this.transform = {
        ...this.transform,
        rotate: this.rotation
      };
    }

    base64ToFile(base64Image: string): Blob {
      const split = base64Image.split(',');
      const type = split[0].replace('data:', '').replace(';base64', '');
      const byteString = atob(split[1]);
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i += 1) {
          ia[i] = byteString.charCodeAt(i);
      }
      return new Blob([ab], {type});
  }

  /*

    ORIGINAL FUNCTIONS

  */

  _uploadImage() {
    this.uploadImage.emit(this.base64ToFile(this.croppedImage))
    this.newImgModal.close()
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
