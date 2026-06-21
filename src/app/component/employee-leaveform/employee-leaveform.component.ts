import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employee-leaveform',
  templateUrl: './employee-leaveform.component.html',
  styleUrls: ['./employee-leaveform.component.scss']
})
export class EmployeeLeaveformComponent implements OnInit {

  @ViewChild('employeeform') employeeform! : NgForm
  fromdata! : string
  todata ! : string
  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    console.log(this.employeeform);
    
    if(this.employeeform.invalid){
      this.employeeform.control.markAllAsTouched()
    }else{
      this.employeeform.reset()
      alert(`The form is added successfully!!!`)
    }
  }
}
