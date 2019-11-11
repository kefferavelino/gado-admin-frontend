import { Component, EventEmitter, OnInit, OnChanges, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'gadm-featured-image',
  templateUrl: './featured-image.component.html',
  styleUrls: ['./featured-image.component.scss']
})
export class FeaturedImageComponent implements OnInit, OnChanges {

  @Input() images: string | string[]
  @Output() fileSelection = new EventEmitter<any>()
  selectedFile: any

  constructor() { }

  ngOnInit() {
    if(typeof(this.images) === 'string') this.images = [this.images]
  }

  ngOnChanges() {
    if(typeof(this.images) === 'string') this.images = [this.images]
  }

  editPicture(){
    console.log('EDIT PICTURE')
    //this.uploadModal.show()
  }

  onFileSelected(event) {
    this.selectedFile = event.target.files[0];
    console.log(this.selectedFile)
    this.fileSelection.emit(this.selectedFile)
    //this.userService.updateProfilePicture(this.user, this.selectedFile)
  }

}
