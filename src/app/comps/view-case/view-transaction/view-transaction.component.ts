import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SmartDisputeDetail } from '../../../model/response/SmartDisputeDetail';
import { SharedService } from '../../../Service/shared-service';

@Component({
  selector: 'app-view-transaction',
  standalone: true,
  imports: [CommonModule, FormsModule,],
  templateUrl: './view-transaction.component.html',
  styleUrl: './view-transaction.component.css'
})
export class ViewTransactionComponent {
  @Input() 
  smartDisputeObj: SmartDisputeDetail | undefined;
  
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
    })
    // this.viewTransactions();
  }
  orderDetailsSelectionChange(entry: string | undefined): void {
    if(this.smartDisputeObj) {
      this.smartDisputeObj.needOrderDetailsHelp = entry;
      console.log("CHECK needOrderDetailsHelp change", this.smartDisputeObj);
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
