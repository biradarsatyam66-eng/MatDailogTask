import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './servises/spinner.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'ForRoutingTask';
  isloding!:boolean;

  private _spinnerservice = inject(SpinnerService);
  isLoading$: Observable<boolean> = this._spinnerservice.lodgingState$;

  constructor(
    
  ){}

  ngOnInit(): void {
    this._spinnerservice.lodgingState$
    .subscribe(res=>{
      setTimeout(() => {
        
        this.isloding = res;
      }, 0);
      
    })
  }

  

 

}
