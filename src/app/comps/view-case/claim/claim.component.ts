import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SmartDisputeDetail } from '../../../model/response/SmartDisputeDetail';
import { SharedService } from '../../../Service/shared-service';

@Component({
  selector: 'app-claim',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
  ],
  templateUrl: './claim.component.html',
  styleUrl: './claim.component.css'
})
export class ClaimComponent {
  @Input() smartDisputeObj: SmartDisputeDetail | undefined;

  

  disputeDueReason: String | undefined;
  disputeSubReason: String | undefined;
  resolveDispute: String | undefined;
  showDisputeSubReason: boolean = false;
  billedDispute: String | undefined;
  disputeType: String | undefined;
  serviceExpiryDate: Date | undefined
  interruptedService: String | undefined
  compliantDetails: String | undefined
  Services: string | undefined
  Merchandise: String | undefined
  routers: any;
  contactMerchant: String | undefined
  selectedFile: File | null = null;
  provideCopy: String | undefined
  showDialog: boolean = false;
  isFraud: boolean=false;
  riskAssessment:String | undefined;
  amount:number | undefined
//  authorizationNeeded:boolean=false;
  constructor(private router: Router, private route: ActivatedRoute,
    private sharedService: SharedService) { }

  ngOnInit(): void {
    this.route.parent?.data.subscribe(data => {
      this.smartDisputeObj = data['resolvedData'];

      // this.transactionData = data['resolvedData'].customerDetail.transactions;
      console.log("Check here my data", data['resolvedData']);
      if (this.smartDisputeObj && this.smartDisputeObj.disputeQualify) {
        this.amount = this.smartDisputeObj.disputeQualify.amount;
        this.riskAssessment = this.smartDisputeObj.disputeQualify.riskAssessment || 'Low'; // Default value
        this.determineAuthorizationNeeded();
      }
  
    })
  }
  onAmountChange(event: any) {
    this.amount = parseFloat(event.target.value);
    if (this.smartDisputeObj && this.smartDisputeObj.disputeQualify) {
      this.smartDisputeObj.disputeQualify.amount = this.amount;
    }
    this.determineAuthorizationNeeded();
  }

  onRiskAssessmentChange(event: any) {
    this.riskAssessment = event.target.value;
    if (this.smartDisputeObj && this.smartDisputeObj.disputeQualify) {
      this.smartDisputeObj.disputeQualify.riskAssessment = this.riskAssessment;
    }
    this.determineAuthorizationNeeded();
  }

  
  // onAuthrizationNeededChange(event: any) {
  //   this.authorizationNeeded = event.target.value;
  //   if (this.smartDisputeObj && this.smartDisputeObj.disputeQualify) {
  //     this.smartDisputeObj.disputeQualify.authorizationNeeded = this.authorizationNeeded;
     
  //   }
  //   this.determineAuthorizationNeeded();
  //   console.log('Authorization Needed object :',this.authorizationNeeded);
  // }
 
 
  contactMerchantSelectionChange(entry: string | undefined): void {
    if(this.smartDisputeObj) {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.contactMerchant = entry;
      }
      // this.smartDisputeObj.contactMerchant = entry;
      console.log("CHECK contactMerchant change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }

  captureLastExpectedReceipt(event: any, entry: string) {
    if(this.smartDisputeObj && entry === 'date') {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.receiptDate = event.target.value;
      }
      // this.smartDisputeObj.lastExpectedReceiptDate = event.target.value;
    }
    if(this.smartDisputeObj && entry === 'time') {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.receiptTime = event.target.value;
      }
      // this.smartDisputeObj.lastExpectedReceiptTime = event.target.value;
    }
    this.sharedService.emitChange(this.smartDisputeObj);
    console.log("Capture date and time here", this.smartDisputeObj);
  }

  whatNotReceivedSelectionChange(entry: string | undefined): void {
    if(this.smartDisputeObj) {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.whatNotReceived = entry;
      }
      // this.smartDisputeObj.whatNotReceived = entry;
      console.log("CHECK contactMerchant change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }

  onDisputeReasonChange(event: any) {
    // Determine whether to show the Dispute Sub Reason dropdown based on the selected Dispute Reason
    // if (this.disputeReason === 'option1' || this.disputeReason === 'option3') {
    //   this.showDisputeSubReason = true;
    // } else {
    //   this.showDisputeSubReason = false;
    //   this.disputeSubReason = ''; // Reset the selected Dispute Sub Reason
    // }
    console.log(event.target.value);
    if(this.smartDisputeObj) {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.disputeDueReason = event.target.value;
      }
    }
    console.log("CHECK Dispute Reason change", this.smartDisputeObj);
    this.sharedService.emitChange(this.smartDisputeObj);
  }

  clear() { }
  submit() {

    

    this.router.navigate(['/ViewCase/1/process-duplicate']);
  }
  onIsFraudChange(event: any) {
    const value = event.target.value === 'true';
    // Determine whether to show the Dispute Sub Reason dropdown based on the selected Dispute Reason
    // if (this.disputeReason === 'option1' || this.disputeReason === 'option3') {
    //   this.showDisputeSubReason = true;
    // } else {
    //   this.showDisputeSubReason = false;
    //   this.disputeSubReason = ''; // Reset the selected Dispute Sub Reason
    // }
    console.log(event.target.value);
    if(this.smartDisputeObj) {
      if(!this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify = {};
      }
      if(this.smartDisputeObj.disputeQualify) {
        this.smartDisputeObj.disputeQualify.isFraud = value;
      }
    }
    console.log("CHECK is Fraud", this.smartDisputeObj);
    this.sharedService.emitChange(this.smartDisputeObj);
  }
  

  chooseFile() {
    // Create a file input element
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.doc, .docx'; // Accept only Word documents

    // Add an event listener to the file input
    fileInput.addEventListener('change', (event: Event) => {
      this.handleFileInput(event);
    });

    // Trigger the file input click event to open the file explorer
    fileInput.click();
  }

  handleFileInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];
      console.log('Selected file:', this.selectedFile);

      // Perform file upload logic here
      this.uploadFile();
    }
  }

  uploadFile() {
    if (this.selectedFile) {
      // Create a FormData object to send the file
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);

      // Perform the file upload using an HTTP client (e.g., HttpClient in Angular)
      // Replace the following code with your actual file upload implementation
      console.log('Uploading file:', this.selectedFile);
    }
  }

  showConfirmationDialog() {
    this.showDialog = true;
  }

  removeFile() {
    // Logic to remove the file
    this.selectedFile = null;
    this.showDialog = false;
  }
 
  cancelRemoval() {
    this.showDialog = false;
  }

  determineAuthorizationNeeded() {
    if (this.smartDisputeObj && this.smartDisputeObj.disputeQualify) {
    //  this.smartDisputeObj.disputeQualify.authorizationNeeded = this.authorizationNeeded;
     
    
    if (this.amount !== undefined && this.riskAssessment) {
      if (this.amount <= 10 && this.riskAssessment === 'Low') {
        this.smartDisputeObj.disputeQualify.authorizationNeeded  = true;
      } else {
        this.smartDisputeObj.disputeQualify.authorizationNeeded = false;
      }
      console.log('Authorization Needed:',  this.smartDisputeObj.disputeQualify.authorizationNeeded);
    }
  }
}
}
