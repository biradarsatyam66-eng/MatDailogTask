import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarDashbordComponent } from './navbar-dashbord.component';

describe('NavbarDashbordComponent', () => {
  let component: NavbarDashbordComponent;
  let fixture: ComponentFixture<NavbarDashbordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NavbarDashbordComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarDashbordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
