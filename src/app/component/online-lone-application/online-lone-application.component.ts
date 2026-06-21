import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-online-lone-application',
  templateUrl: './online-lone-application.component.html',
  styleUrls: ['./online-lone-application.component.scss']
})
export class OnlineLoneApplicationComponent implements OnInit {

  @ViewChild('loneform') loneform! : NgForm
  constructor() { }

  ngOnInit(): void {
  }

  Onsubmit(){
    console.log(this.loneform);
    
    if(this.loneform.invalid){
      this.loneform.control.markAllAsTouched()
    }else{
      this.loneform.reset()
      alert(`The form is valid now submited`)
    }
  }
}
