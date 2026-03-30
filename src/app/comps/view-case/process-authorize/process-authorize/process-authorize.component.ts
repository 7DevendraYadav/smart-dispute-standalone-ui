import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlobalTransactionDetail } from '../../../../model/response/GlobalTransactionDetail';
import { SmartDisputeDetail } from '../../../../model/response/SmartDisputeDetail';
import { GlobalCustomerDetail } from '../../../../model/response/GlobalCustomerDetail';
import { SmartDisputeCaseService } from '../../../../Service/smart-dispute-case.service';
import { SearchTransactionService } from '../../../../Service/search-transaction.service';
import { SharedService } from '../../../../Service/shared-service';
import { ProcessAuthorisationServiceService } from '../../../../Service/process-authorisation-service.service';
import { ProcessAuthorization } from '../../../../model/ProcessAuthorization';

@Component({
  selector: 'app-process-authorize',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet, RouterModule, RouterLink],
  templateUrl: './process-authorize.component.html',
  styleUrl: './process-authorize.component.css'
})
export class ProcessAuthorizeComponent implements OnInit {
  msg: string = "";
  selectedTransactions: GlobalTransactionDetail[] = [];
  
  //isAuthorised: boolean | null = null; 
  isAuthorised: boolean=false;
  @Input()
  smartDisputeObj: SmartDisputeDetail | undefined;

  searchedData: GlobalCustomerDetail | undefined;
  accountNumber: number | undefined;

   processAuthorization: ProcessAuthorization = {};
  constructor(private smartDisputeCaseService: SmartDisputeCaseService, private router: Router,
    private route: ActivatedRoute, private searchTransactionService: SearchTransactionService, private sharedService: SharedService,private processAuthorisationServiceService:ProcessAuthorisationServiceService) { }


  // ngOnInit(): void {
  // this.smartDisputeCaseService.selectedTransactions$.subscribe((transactions: GlobalTransactionDetail[]) => {
  //   this.selectedTransactions = transactions;
  // });
  ngOnInit(): void {
    // this.route.data.subscribe(data => {
    //   console.log("Check here my data", data);
    // });


    this.route.parent?.data.subscribe(data => {
      this.smartDisputeObj = data['resolvedData'];
      this.selectedTransactions = data['resolvedData'].customerDetail.transactions;
      // this.accountNumber = data['resolvedData'].customerDetail.acctNo;
      console.log("Check here my data", data['resolvedData']);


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


    // this.smartDisputeObjService.smartDisputeObj$
    //         .subscribe();
    //         console.log(this.smartDisputeObjService.smartDisputeObj$
    //           .subscribe());
    // console.log(this.smartDisputeObj, this.route.snapshot.paramMap.get('obj')!);
    console.log(this.smartDisputeObj);

    // this.getCaseDetail();
  }



  isAuthorizationCheck(entry: boolean | undefined): void {
    if (this.smartDisputeObj) {
      if (!this.smartDisputeObj.processAuthoriztion) {
        this.smartDisputeObj.processAuthoriztion = {};
      }
      if (this.smartDisputeObj.processAuthoriztion) {
        this.smartDisputeObj.processAuthoriztion.isAuthorised = entry;
      }
      console.log("CHECK contactMerchant change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }


  // submit() {
  //   this.router.navigate(['/dispute-validation']);
  // }

  submit() {
     console.log('Process Auhtorization submitted inside method');
    this.processAuthorisationServiceService.createProcessAuthorization(this.processAuthorization).subscribe(
      response => {
        console.log('Process Auhtorization submitted successfully', response);
        this.router.navigate(['/dispute-validation']);
      },
      error => {
        console.error('Process Auhtorization Dispute Questionnaire', error);
      }
    );
  }
  clear() { }
}


