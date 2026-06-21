import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeLeaveformComponent } from './employee-leaveform.component';

describe('EmployeeLeaveformComponent', () => {
  let component: EmployeeLeaveformComponent;
  let fixture: ComponentFixture<EmployeeLeaveformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeLeaveformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeLeaveformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
