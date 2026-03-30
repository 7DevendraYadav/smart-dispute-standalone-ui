import { Component, Input } from '@angular/core';
import { Router, ActivatedRoute, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DisputeQuestionnaire } from '../../../../model/DisputeQuestionnaire';
import { SmartDisputeCaseService } from '../../../../Service/smart-dispute-case.service';
import { SmartDisputeDetail } from '../../../../model/response/SmartDisputeDetail';
import { SearchTransactionService } from '../../../../Service/search-transaction.service';
import { GlobalCustomerDetail } from '../../../../model/response/GlobalCustomerDetail';
import { SharedService } from '../../../../Service/shared-service';

@Component({
  selector: 'app-dispute-validation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterModule, RouterOutlet],
  templateUrl: './dispute-validation.component.html',
  styleUrl: './dispute-validation.component.css'
})
export class DisputeValidationComponent {

  // disputeReason:string | undefined;
  // disputeSubReason:string | undefined;
  // billedDispute:string | undefined;
  // caseId:number | undefined

  @Input()
  smartDisputeObj: SmartDisputeDetail | undefined;

  furtherProcessing: string | undefined; // Declare 'furtherProcessing' property
  progned: string | undefined

  disputeValidatationData: DisputeQuestionnaire | undefined;

  searchedData: GlobalCustomerDetail | undefined;


  msg: string = "";
  accountNumber: number | undefined;
  constructor(private disputevalidationservice: SmartDisputeCaseService, private router: Router,
    private route: ActivatedRoute, private searchTransactionService: SearchTransactionService,
    private sharedService: SharedService) {
    console.log("smartDisputeObj", this.smartDisputeObj)
  }

  ngOnInit(): void {
    // console.log(this.route.snapshot.paramMap.get('id'))
    this.route.parent?.data.subscribe(data => {
      this.smartDisputeObj = data['resolvedData'];
      // this.accountNumber = data['resolvedData'].customerDetail.acctNo;
      this.disputeValidatationData = data['resolvedData'].disputeQuestionnaire;
      console.log("Check here my data dis", data['resolvedData'], this.smartDisputeObj);

      this.getCaseDetail();
    })
    this.searchTransactionService?.onSearch(this.accountNumber || 0).subscribe(
      (response: any) => {
        this.searchedData = response;
        console.log("Hello My data is here---->> ", this.searchedData);
      },
      (error: any) => {
        console.error('Error:', error);
        this.msg = "Error occurred while fetching data!!!" + error;
      }
    );
    console.log(this.smartDisputeObj);
  }

  validationProcessingOptionChange(entry: string | undefined): void {
    if (this.smartDisputeObj) {
      this.smartDisputeObj.validationProcessingOption = entry;
      console.log("CHECK orderDetailsSelectionChange change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }

  ngAfterViewInit(): void {
    console.log(this.smartDisputeObj);
  }
  backToTransactions() {
    this.router.navigate(['/transactions']);
  }

  getCaseDetail() {
    this.disputevalidationservice.getCaseDetail(2).subscribe(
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
    // this.selectedOption = null;
  }
  submit() {
    // if (this.selectedOption === 'newDispute') {
    //   // Logic for proceeding with a new dispute
    //   console.log('Proceeding with a new dispute...');
    //   this.router.navigate(['/qualify-dispute']);
    // } else if (this.selectedOption === 'resolveAsDuplicate') {
    //   // Logic for resolving as duplicate
    //   console.log('Resolving as duplicate...');
    // }
  }
}
