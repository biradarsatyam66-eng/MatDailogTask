import { TestBed } from '@angular/core/testing';

import { SpinnerService } from './spinner.service';

describe('SpinnerService', () => {
  let service: SpinnerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpinnerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should stay visible until all active requests finish', () => {
    service.show();
    service.show();
    expect(service.lodgingState$.value).toBeTrue();

    service.hide();
    expect(service.lodgingState$.value).toBeTrue();

    service.hide();
    expect(service.lodgingState$.value).toBeFalse();
  });
});
