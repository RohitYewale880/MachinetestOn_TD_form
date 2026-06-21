import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { StudentragistrationComponent } from './component/studentragistration/studentragistration.component';
import { EmployeeLeaveformComponent } from './component/employee-leaveform/employee-leaveform.component';
import { JobapplicationformComponent } from './component/jobapplicationform/jobapplicationform.component';
import { OnlineLoneApplicationComponent } from './component/online-lone-application/online-lone-application.component';
import { EcommerceProductReviewformComponent } from './component/ecommerce-product-reviewform/ecommerce-product-reviewform.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentragistrationComponent,
    EmployeeLeaveformComponent,
    JobapplicationformComponent,
    OnlineLoneApplicationComponent,
    EcommerceProductReviewformComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
