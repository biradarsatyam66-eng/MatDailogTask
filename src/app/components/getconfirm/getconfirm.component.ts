import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirm',
  templateUrl: './getconfirm.component.html',
  styleUrls: ['./getconfirm.component.scss']
})
export class GetconfirmComponent implements OnInit {

 msg !: string
  
  constructor(
    private _matDailogRef : MatDialogRef<GetconfirmComponent>,
    @Inject(MAT_DIALOG_DATA) public Data:string
  ) { 
    this.msg = Data
  }

  ngOnInit(): void {
  }

  onclose(flag:boolean){
    this._matDailogRef.close(flag)
  }
}
