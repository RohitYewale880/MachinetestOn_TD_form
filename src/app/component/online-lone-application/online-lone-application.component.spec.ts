import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineLoneApplicationComponent } from './online-lone-application.component';

describe('OnlineLoneApplicationComponent', () => {
  let component: OnlineLoneApplicationComponent;
  let fixture: ComponentFixture<OnlineLoneApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnlineLoneApplicationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineLoneApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
