import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';


export interface DialogData {
  title: string
  message: string
  value: boolean
}

@Component({
    selector: 'gadm-dialog-box',
    templateUrl: './dialog-box.component.html',
    styleUrls: ['./dialog-box.component.scss'],
    standalone: false
})
export class DialogBoxComponent implements OnInit {


  ngOnInit() {
  }

  constructor(public dialogRef: MatDialogRef<DialogBoxComponent>,
              @Inject(MAT_DIALOG_DATA) public data: DialogData) {}

  onNoClick(): void {
    this.data.value = false
    this.dialogRef.close()
  }

  onYesClick(): void {
    this.data.value = true
    this.dialogRef.close()
  }

}
