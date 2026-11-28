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
