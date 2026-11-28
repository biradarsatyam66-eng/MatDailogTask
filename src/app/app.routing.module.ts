import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashbordComponent } from "./components/home-dashbord/home-dashbord.component";
import { UsersDashboardComponent } from "./components/users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./components/products-dashboard/products-dashboard.component";
import { FairsDashboardComponent } from "./components/fairs-dashboard/fairs-dashboard.component";
import { PostDashboardComponent } from "./components/post-dashboard/post-dashboard.component";
import { SinglePostComponent } from "./components/single-post/single-post.component";
import { PostFormComponent } from "./components/post-form/post-form.component";

const routes : Routes = [
        {
            path:'',
            component:HomeDashbordComponent
        },
        {
            path:'home',
            component:HomeDashbordComponent
        },
        {
            path:'users',
            component:UsersDashboardComponent
        },
        {
            path:'products',
            component:ProductsDashboardComponent
        },
        {
            path:'fairs',
            component:FairsDashboardComponent
        },
        {
            path:'Posts',
            component:PostDashboardComponent
        },
        {
            path:'Posts/add',
            component:PostFormComponent
        },
        {
            path:'Posts/:id/edit',
            component:PostFormComponent
        },
        {
            path:'Posts/:id',
            component:SinglePostComponent
        }
    ]

@NgModule({
    imports:[
        RouterModule.forRoot(routes)
    ],
    exports:[
        RouterModule
    ]
})

export class AppRoutingModule{
    
}