import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-ecommerce-product-reviewform',
  templateUrl: './ecommerce-product-reviewform.component.html',
  styleUrls: ['./ecommerce-product-reviewform.component.scss']
})
export class EcommerceProductReviewformComponent implements OnInit {

  @ViewChild('reviewform') reviewform! : NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.reviewform.invalid){
      this.reviewform.control.markAllAsTouched()
    }else{
      this.reviewform.reset()
      alert(`The form is valid data is added!!!`)
    }
  }
}
