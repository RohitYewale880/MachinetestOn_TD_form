import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-jobapplicationform',
  templateUrl: './jobapplicationform.component.html',
  styleUrls: ['./jobapplicationform.component.scss']
})
export class JobapplicationformComponent implements OnInit {

  @ViewChild('jobappform') jobappform! : NgForm
  constructor() { }

  ngOnInit(): void {
  }
  submitted = false;
  skills = {
    html: false,
    css: false,
    javascript: false,
    angular: false
  };

  isSkillSelected(): boolean {
    return Object.values(this.skills).some(skill => skill);
  }
  onsubmit() {
    console.log(this.jobappform);
    
    if (this.jobappform.invalid) {
      this.jobappform.control.markAllAsTouched()
    }
    this.submitted = true;

    if (!this.isSkillSelected()) {
      return;
    }

    if(this.jobappform.valid){
      this.jobappform.reset()
      this.submitted = false
      alert(`The form is valid`)
    }
  }
}
