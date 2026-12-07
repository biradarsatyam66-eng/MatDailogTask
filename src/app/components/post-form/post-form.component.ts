import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from 'src/app/servises/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  postform !: FormGroup

  isineditmode:boolean = false

  editId !: string

  constructor(
    private _Postservice : PostService,
    private _router : Router,
    private _rout : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.CreatePostForm()

    this.editId = this._rout.snapshot.paramMap.get('id')! 
      if(this.editId){ 
      this._Postservice.fetchsinglepost(this.editId)
      .subscribe({
        next:res=>{
          this.isineditmode = true ;
          console.log(res)
          this.postform.patchValue(res)
        }
      })
    }
  }

  
  CreatePostForm(){
    this.postform = new FormGroup({
      title : new FormControl(null,Validators.required),
      body: new FormControl(null,Validators.required),
      userId : new FormControl(null,Validators.required)
    })
  }

  onAdd(){
    if(this.postform.invalid){
      this.postform.markAllAsTouched()
    }else{
      let newpost = {...this.postform.value 
      }
      this._Postservice.createPost(newpost)
      .subscribe({
        next:res=>{
          const createdPost = {...newpost, id:res.name}
          this._Postservice.createsubject$.next(createdPost)
          this._router.navigate(['/Posts'])
          this.postform.reset()
        }
      })
    }
  }

  onUpdate(){
    if(this.postform.invalid){
      this.postform.markAllAsTouched()
    }else{
      let updatepost = {...this.postform.value,id:this.editId}
      this._Postservice.updatepost(updatepost)
      .subscribe({
        next:res=>{
          const Updatepost = {...updatepost,id:this.editId}
          this._Postservice.updatesubject$.next(Updatepost)
          console.log(res)
          this._router.navigate(['Posts']) ; 
          this.isineditmode = false ;
          this.postform.reset()
        }
      })
    }
  }


  get f(){
    return this.postform.controls
  }
}
