import { Component, OnChanges, Input } from '@angular/core';

@Component({
    selector: 'gadm-slideshow',
    templateUrl: './slideshow.component.html',
    styleUrls: ['./slideshow.component.scss'],
    standalone: false
})
export class SlideshowComponent implements OnChanges {

  @Input() imageUrls: string[]
  slideIndex = 0;
  slideCount = 1;

  constructor() { }

  ngOnChanges() {
    this.slideCount = this.imageUrls.length;
    this.showSlides(this.slideIndex);
  }

  // Next/previous controls
  plusSlides(n) {
     this.showSlides(this.slideIndex += n);
  }

  // Thumbnail image controls
  currentSlide(n) {
    this.showSlides(n);
  }

  showSlides(n) {
    n < 0 ? n = this.slideCount + n : n = n
    this.slideIndex = n%this.slideCount;
  }

}
