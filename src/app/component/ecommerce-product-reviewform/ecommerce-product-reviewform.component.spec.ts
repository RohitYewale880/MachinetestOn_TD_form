import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EcommerceProductReviewformComponent } from './ecommerce-product-reviewform.component';

describe('EcommerceProductReviewformComponent', () => {
  let component: EcommerceProductReviewformComponent;
  let fixture: ComponentFixture<EcommerceProductReviewformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EcommerceProductReviewformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EcommerceProductReviewformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
