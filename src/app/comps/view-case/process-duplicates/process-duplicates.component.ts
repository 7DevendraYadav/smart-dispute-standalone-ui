import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { AccountSearchFilter } from '../../../model/requests/AccountSearchFilter';
import { SmartDisputeCaseService } from '../../../Service/smart-dispute-case.service';
import { SharedService } from '../../../Service/shared-service';
import { Router, ActivatedRoute, RouterOutlet, RouterModule, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SmartDisputeDetail } from '../../../model/response/SmartDisputeDetail';
import { GlobalCustomerDetail } from '../../../model/response/GlobalCustomerDetail';
import { SearchTransactionService } from '../../../Service/search-transaction.service';
// import { SmartDisputeObjService } from '../../../Service/smart-dispute-obj-resolver.service';

@Component({
  selector: 'app-process-duplicates',
  standalone: true,
  // providers: [SmartDisputeObjService],
  imports: [FormsModule, RouterOutlet, CommonModule, RouterModule, RouterLink, ProcessDuplicatesComponent],
  // imports: [FormsModule, CommonModule],
  templateUrl: './process-duplicates.component.html',
  styleUrl: './process-duplicates.component.css'
})
export class ProcessDuplicatesComponent implements OnInit, OnChanges {
  @Input() 
  smartDisputeObj: SmartDisputeDetail | undefined;

  @Input()
  duplicateSmartDisputeObj: SmartDisputeDetail | undefined;

  @Output() 
  updatedDuplicateSmartDisputeObj = new EventEmitter<SmartDisputeDetail>();

  // emitEvent() {
  //   this.updatedDuplicateSmartDisputeObj.emit(this.duplicateSmartDisputeObj);
  // }
  
  accountNumber: number | undefined;
  msg: string = "";

  tableData: GlobalCustomerDetail | null = null;
  searchedData: GlobalCustomerDetail | undefined;

  selectedOption: string | null = null;
  transactionData: any;

  constructor(private processDuplicateService: SmartDisputeCaseService, private router: Router,
    private route: ActivatedRoute, private searchTransactionService: SearchTransactionService, 
    private sharedService: SharedService) { 
    console.log("smartDisputeObj", this.smartDisputeObj)
  }

  ngOnInit(): void {
    // this.route.data.subscribe(data => {
    //   console.log("Check here my data", data);
    // });
    

    this.route.parent?.data.subscribe(data => {
      this.duplicateSmartDisputeObj = data['resolvedData'];
      this.accountNumber = data['resolvedData'].customerDetail.acctNo;
      this.transactionData = data['resolvedData'].customerDetail.transactions;
      console.log("Check here my data", data['resolvedData']);
    })

    // this.searchTransactionService?.onSearch(this.accountNumber || 0).subscribe(
    //   (response: any) => {
    //     this.searchedData = response;
    //     console.log("Hello My data is here---->> ", this.searchedData);
    //   },
    //   (error: any) => {
    //     console.error('Error:', error);
    //     this.msg = "Error occurred while fetching data!!!" + error;
    //   }
    // );

    
    // this.smartDisputeObjService.smartDisputeObj$
    //         .subscribe();
    //         console.log(this.smartDisputeObjService.smartDisputeObj$
    //           .subscribe());
    // console.log(this.smartDisputeObj, this.route.snapshot.paramMap.get('obj')!);
    console.log(this.smartDisputeObj, this.duplicateSmartDisputeObj);

    // this.getCaseDetail();
  }
  ngOnChanges(changes: SimpleChanges) {
    // changes.prop contains the old and the new value...
    console.log("Changes detected", changes);
  }
  ngAfterViewInit(): void {
    console.log(this.smartDisputeObj);
  }
  priorClaimSelectionChange(entry: string | undefined): void {
    if(this.duplicateSmartDisputeObj) {
      this.duplicateSmartDisputeObj.proceedWithDuplicate = entry;
      console.log("CHECK change", this.duplicateSmartDisputeObj);
    }
    // this.updatedDuplicateSmartDisputeObj.emit(this.duplicateSmartDisputeObj); // not working
    this.sharedService.emitChange(this.duplicateSmartDisputeObj);
  }
  backToTransactions() {
    this.router.navigate(['/transactions']);
  }

  getCaseDetail() {
    this.processDuplicateService.getCaseDetail(2).subscribe(
      (response: any) => {
        
        // this.smartDisputeObj = response;
         
        console.log(response);
      },
      (error: any) => {
        console.error('Error:', error);
        this.msg = "Error occurred while fetching data!!!";
        //this.processduplicationsdetailsData = null;
      }
    );
  }

  clear() {
    this.selectedOption = null;
  }
  submit() {
    if (this.selectedOption === 'newDispute') {
      // Logic for proceeding with a new dispute
      console.log('Proceeding with a new dispute...');
      this.router.navigate(['/qualify-dispute']);
    } else if (this.selectedOption === 'resolveAsDuplicate') {
      // Logic for resolving as duplicate
      console.log('Resolving as duplicate...');
    }
  }
}
