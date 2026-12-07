import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { finalize, Observable } from "rxjs";
import { SpinnerService } from "./spinner.service";




@Injectable({providedIn:'root'})
export class AuthInterceptor implements HttpInterceptor{
    private _spinnerservice = inject(SpinnerService)

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this._spinnerservice.show()
        const reqClone = req.clone({
            setHeaders:{
                auth:'Auth Token Generated....'
            }
        })
        
        return next.handle(reqClone)
        .pipe(
            finalize(()=>{
                this._spinnerservice.hide()
            })
        )
    }
}