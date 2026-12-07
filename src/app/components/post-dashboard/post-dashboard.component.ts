import { Component, OnInit } from '@angular/core';
import { IPost } from 'src/app/interface/post.interface';
import { PostService } from 'src/app/servises/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postarr:IPost[]=[]

  constructor(
    private postService : PostService
  ) { }

  ngOnInit(): void {
    this.getPost()
    this.postService.deletesubject$.subscribe({next:res=>{
    let getIndex =  this.postarr.findIndex(r=>r.id===res);
    this.postarr.splice(getIndex,1);
    }})

    this.postService.createsubject$.subscribe({
      next:res=>{
        if(res.id){
          this.postarr.unshift(res)
          console.log(res.id);
        }
      }
    })

    this.postService.updatesubject$
    .subscribe({
      next:res=>{
        let getindex = this.postarr.findIndex(i=>i.id === res.id)
        this.postarr[getindex] = res
      }
    })
  }


  getPost(){
    this.postService.fetchposts()
    .subscribe({
      next:res=>{
        console.log(res)
        this.postarr = res
      }
    })
  }
}
