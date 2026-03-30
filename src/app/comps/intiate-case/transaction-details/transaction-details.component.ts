import { Component, Input, OnInit, SimpleChanges } from "@angular/core";

import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { SmartDisputeCaseService } from "../../../Service/smart-dispute-case.service";
import { GlobalCustomerDetail } from "../../../model/response/GlobalCustomerDetail";


@Component({
  selector: 'app-transaction-details',
  standalone: true,
  imports: [
    CommonModule, FormsModule
  ],
  templateUrl: './transaction-details.component.html',
  styleUrl: './transaction-details.component.css'
})
export class TransactionDetailsComponent implements OnInit {

  msg: string = "";
  formSubmitted: boolean = false; // Declare the formSubmitted property and initialize it to false
  allSelected: boolean = false;
  
  @Input() customerDetail: GlobalCustomerDetail | undefined;

  constructor(private smartDisputeCaseService: SmartDisputeCaseService, private router: Router) { }


  ngOnInit(): void {
    console.log('ngOnInit transactions.....', this.customerDetail);
  }

  ngOnChange(changes: SimpleChanges): void {
    console.log('ngOnChange changes.....', changes);
  }

  registerCase() {
    //Call Backend API to register case.    
    this.smartDisputeCaseService.registerCase(this.customerDetail).subscribe(data => {
      console.log(data.duplicate);    
      this.router.navigate([`/ViewCase/${data?.id}/case-registered`]);
    })
  }

  selectAll(e: any) {
    if (e.currentTarget.checked) {
      this.customerDetail?.transactions.forEach(trans => trans.isSelected = true);
    } else {
      this.customerDetail?.transactions.forEach(trans => trans.isSelected = false);
    }
  }

  selectIt(e: any) {
    if (!e.currentTarget.checked) {
      this.allSelected = false;
    } else {
      this.allSelected = this.customerDetail?.transactions.filter(trans => !trans.isSelected).length == 0
    }
  }



}
