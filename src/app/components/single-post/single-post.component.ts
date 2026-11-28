import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPost } from 'src/app/interface/post.interface';
import { PostService } from 'src/app/servises/post.service';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-single-post',
  templateUrl: './single-post.component.html',
  styleUrls: ['./single-post.component.scss']
})
export class SinglePostComponent implements OnInit {

  postObj !: IPost

  postId !: string

  constructor(
    private _postService : PostService,
    private _rout : ActivatedRoute,
    private _MatDialog : MatDialog,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.getsinglePost()
  }


  getsinglePost(){
    this.postId = this._rout.snapshot.paramMap.get('id')!
    this._postService.fetchsinglepost(this.postId)
    .subscribe({
      next:res=>{
        this.postObj = res
      }
    })
  }


  onDelete(){
    let deleteId = this._rout.snapshot.paramMap.get('id')!
    console.log(deleteId);
    let config = new MatDialogConfig()
    config.data = 'DO U WANT DELETE THIS POST'
    config.disableClose = true
    config.width = '800px'
    let matref =  this._MatDialog.open(GetconfirmComponent,config)
    matref.afterClosed()
    .subscribe({
      next:res=>{
        console.log(res)
        if(res){
          this._postService.DeletePost(this.postId)
          .subscribe(res=>{
            console.log(res)
            this._router.navigate(['Posts'])
          })
        }
      }
    })
  }

}
