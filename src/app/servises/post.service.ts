import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IPost } from '../interface/post.interface';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  base_url = environment.Base_Url

  Post_url = `${this.base_url}/posts.json`

  constructor(
    private _http : HttpClient
  ) { }


  fetchposts():Observable<IPost[]>{
    return this._http.get<IPost[]>(this.Post_url)
    .pipe(
      map((obj:any)=>{
        let postArr:IPost[] = []
        for (const key in obj) {
          postArr.push({...obj[key],id:key})
        }
        return postArr.reverse()
      })
    )
  }

  fetchsinglepost(id:string):Observable<IPost>{
    let singlepost = this._http.get<IPost>(`${this.base_url}/posts/${id}.json`)
    return singlepost
  }

  createPost(newPost:IPost):Observable<IPost>{
    return this._http.post<IPost>(this.Post_url,newPost)
  }

  updatepost(updatepost:IPost):Observable<IPost>{
    return this._http.patch<IPost>(`${this.base_url}/posts/${updatepost.id}.json`,updatepost)
  }

  DeletePost(id:string){
    return this._http.delete(`${this.base_url}/posts/${id}.json`)
  }
}
