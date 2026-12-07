import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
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

  deleteId !: string

  constructor(
    private _postService : PostService,
    private _rout : ActivatedRoute,
    private _MatDialog : MatDialog,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this._rout.paramMap.subscribe(res =>{
        this.postId = res.get('id')!
        this.getsinglePost()
      })
  }


  getsinglePost(){
     this._postService.fetchsinglepost(this.postId)
    .subscribe({
      next:res=>{
        this.postObj = res
      }
    })
  }


  onDelete(){
    // let deleteId = this._rout.snapshot.paramMap.get('id')!
   this._rout.params
   .subscribe((param:Params) => {
    this.deleteId=param['id']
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
          this._postService.DeletePost(this.deleteId)
          .subscribe(res=>{
            console.log(res)
            this._router.navigate(['Posts'])
            this._postService.deletesubject$.next(this.deleteId)
            console.log(this.deleteId);
          })
        }
      }
    })
   })
    
  
    
    // let config = new MatDialogConfig()
    // config.data = 'DO U WANT DELETE THIS POST'
    // config.disableClose = true
    // config.width = '800px'
    // let matref =  this._MatDialog.open(GetconfirmComponent,config)
    // matref.afterClosed()
    // .subscribe({
    //   next:res=>{
    //     console.log(res)
    //     if(res){
    //       this._postService.DeletePost(deleteId)
    //       .subscribe(res=>{
    //         console.log(res)
    //         this._router.navigate(['Posts'])
    //       })
    //     }
    //   }
    // })
  }

}
