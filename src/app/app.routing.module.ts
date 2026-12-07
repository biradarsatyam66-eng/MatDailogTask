import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashbordComponent } from "./components/home-dashbord/home-dashbord.component";
import { UsersDashboardComponent } from "./components/users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./components/products-dashboard/products-dashboard.component";
import { FairsDashboardComponent } from "./components/fairs-dashboard/fairs-dashboard.component";
import { PostDashboardComponent } from "./components/post-dashboard/post-dashboard.component";
import { SinglePostComponent } from "./components/single-post/single-post.component";
import { PostFormComponent } from "./components/post-form/post-form.component";
import { AuthguardGuard } from "./authguard.guard";

const routes : Routes = [
        {
            path:'',
            component:HomeDashbordComponent
        },
        {
            path:'home',
            component:HomeDashbordComponent,
            canActivate:[AuthguardGuard]
        },
        {
            path:'users',
            component:UsersDashboardComponent,
            canActivate:[AuthguardGuard]
        },
        {
            path:'products',
            component:ProductsDashboardComponent,
            canActivate:[AuthguardGuard]
        },
        {
            path:'fairs',
            component:FairsDashboardComponent,
            canActivate:[AuthguardGuard]
        },
        {
            path:'Posts',
            component:PostDashboardComponent,
            canActivate:[AuthguardGuard],
            children:[
                 {
            path:'add',
            component:PostFormComponent
        },
        {
            path:':id/edit',
            component:PostFormComponent
        },
        {
            path:':id',
            component:SinglePostComponent
        }
            ]
        },
       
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