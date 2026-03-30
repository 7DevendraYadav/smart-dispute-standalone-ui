import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SmartDisputeDetail } from '../../../model/response/SmartDisputeDetail';
import { SharedService } from '../../../Service/shared-service';
import { SmartDisputeCaseService } from '../../../Service/smart-dispute-case.service';

@Component({
  selector: 'app-post-info',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
  ],
  templateUrl: './post-info.component.html',
  styleUrl: './post-info.component.css'
})
export class PostInfoComponent {
  @Input() 
  smartDisputeObj: SmartDisputeDetail | undefined;
  needOrderDetailsHelp: string | undefined;
  
  mechantName: string | undefined;
  trasactionDate: string | null | undefined;
  transactionDateFrom: Date | undefined
  postingamountto: number | undefined;
  merchantCategory: string | undefined;
  transactiondateto: Date | undefined;
  postAmount: number | undefined;
  viewTransactionData: any | null = null;
  resolveDispute: String | undefined;
  msg: string = "";
  transactionData: any;
  constructor(private router: Router, private route: ActivatedRoute, 
    private sharedService: SharedService) { }
  ngOnInit(): void {
    this.route.parent?.data.subscribe(data => {
      this.smartDisputeObj = data['resolvedData'];
      this.transactionData = data['resolvedData'].customerDetail.transactions[0];
      console.log("Check here my data", data['resolvedData']);
      this.smartDisputeObj?.needOrderDetailsHelp === undefined ? '' : this.smartDisputeObj.needOrderDetailsHelp
    })
    // this.viewTransactions();
  }
  orderDetailsSelectionChange(event: any): void {
    if (this.smartDisputeObj) {
      this.smartDisputeObj.needOrderDetailsHelp = event.target.value;
      console.log("CHECK needOrderDetailsHelp change", this.smartDisputeObj?.needOrderDetailsHelp);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }
  viewTransactions() {
    
  }
  clear() {

  }
  // submit() {
  //   this.router.navigate(['/dispute-questionnaire']);
  // }
}
