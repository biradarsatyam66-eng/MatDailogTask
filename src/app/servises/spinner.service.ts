import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  lodgingState$: BehaviorSubject<boolean> = new BehaviorSubject(false);
  
  loder$ : Observable<boolean> = this.lodgingState$.asObservable()

  show(): void {
    this.lodgingState$.next(true);
  }

  hide(): void {
    this.lodgingState$.next(false);
  }
}
