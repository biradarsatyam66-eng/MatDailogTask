import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarDashbordComponent } from './components/navbar-dashbord/navbar-dashbord.component';
import { HomeDashbordComponent } from './components/home-dashbord/home-dashbord.component';
import { UsersDashboardComponent } from './components/users-dashboard/users-dashboard.component';
import { ProductsDashboardComponent } from './components/products-dashboard/products-dashboard.component';
import { FairsDashboardComponent } from './components/fairs-dashboard/fairs-dashboard.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app.routing.module';
import { PostDashboardComponent } from './components/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './components/post-form/post-form.component';

import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { SinglePostComponent } from './components/single-post/single-post.component';
import { ReactiveFormsModule } from '@angular/forms';
import { GetconfirmComponent } from './components/getconfirm/getconfirm.component';

import {MatDialogModule} from '@angular/material/dialog'
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { AuthInterceptor } from './servises/auth-intercepter.service';


@NgModule({
  declarations: [
    AppComponent,
    NavbarDashbordComponent,
    HomeDashbordComponent,
    UsersDashboardComponent,
    ProductsDashboardComponent,
    FairsDashboardComponent,
    PostDashboardComponent,
    PostFormComponent,
    SinglePostComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatCardModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatProgressSpinnerModule
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass:AuthInterceptor,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
