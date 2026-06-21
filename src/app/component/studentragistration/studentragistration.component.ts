import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-studentragistration',
  templateUrl: './studentragistration.component.html',
  styleUrls: ['./studentragistration.component.scss']
})
export class StudentragistrationComponent implements OnInit {

  @ViewChild('studentform') studentform! : NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    if(this.studentform.invalid){
      this.studentform.control.markAllAsTouched()
    }else{
      this.studentform.reset()
      alert(`The form is submited successfully!!!`)
    }
  }
}
