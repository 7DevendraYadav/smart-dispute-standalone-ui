import { CommonModule, Time } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DisputeQuestionnaire } from '../../../../model/DisputeQuestionnaire';
import { SmartDisputeDetail } from '../../../../model/response/SmartDisputeDetail';
import { DisputeQuestionnaireService } from '../../../../Service/dispute-questionnaire.service';
import { SharedService } from '../../../../Service/shared-service';

@Component({
  selector: 'app-dispute-questionnaire',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dispute-questionnaire.component.html',
  styleUrl: './dispute-questionnaire.component.css'
})
export class DisputeQuestionnaireComponent {
  @Input()
  smartDisputeObj: SmartDisputeDetail | undefined;

  disputeCategory: string | undefined;
  disputedueto: string | undefined
  notRecevied: string | undefined
  comment: string | undefined
  receiptDate: Date | undefined
  receiptTime: Time | undefined

  // constructor(private router: Router,
  //       private disputeQuestionnaireService: DisputeQuestionnaireService
  //       ) {}
  //     clear()
  //     {
  //       this.disputeCategory = undefined;
  //       this.disputedueto = undefined;
  //       this.notRecevied = undefined;
  //       this.comment = undefined;
  //       this.receiptDate = undefined;
  //       this.receiptTime = undefined;

  //     }
  //     submit()
  //     {
  //       const disputeQuestionnaire: DisputeQuestionnaire = {
  //         disputeCategory: this.disputeCategory,
  //         disputedueto: this.disputedueto,
  //         notRecevied: this.notRecevied,
  //         comment: this.comment,
  //         receiptDate: this.receiptDate,
  //         receiptTime: this.receiptTime
  //       };

  //       this.disputeQuestionnaireService.createDisputeQuestionnaire(disputeQuestionnaire).subscribe(
  //         (        response: any) => {
  //           console.log('Dispute Questionnaire submitted successfully', response);
  //           this.router.navigate(['/dispute-validation']);
  //         },  error => {
  //           console.error('Error submitting Dispute Questionnaire', error);
  //         }
  //       );    }

  // }

  disputeQuestionnaire: DisputeQuestionnaire = {};

  constructor(
    private router: Router, private route: ActivatedRoute,
    private disputeQuestionnaireService: DisputeQuestionnaireService,
    private sharedService: SharedService
  ) { }

  clear() {
    this.disputeQuestionnaire = {};
  }
  ngOnInit(): void {
    this.route.parent?.data.subscribe(data => {
      this.smartDisputeObj = data['resolvedData'];
      console.log("Check here my data", data['resolvedData']);
    })
  }
  captureLastExpectedReceipt(event: any, entry: string) {
    if (this.smartDisputeObj && entry === 'date') {
      if(this.smartDisputeObj.disputeQuestionnaire === null) {
        this.smartDisputeObj.disputeQuestionnaire = {};
      }
      if(this.smartDisputeObj.disputeQuestionnaire) {
        this.smartDisputeObj.disputeQuestionnaire.receiptDate = event.target.value;
      }
    }
    if (this.smartDisputeObj && entry === 'time') {
      if(this.smartDisputeObj.disputeQuestionnaire === null) {
        this.smartDisputeObj.disputeQuestionnaire = {};
      }
      if(this.smartDisputeObj.disputeQuestionnaire) {
        this.smartDisputeObj.disputeQuestionnaire.receiptTime = event.target.value;
      }
    }
    this.sharedService.emitChange(this.smartDisputeObj);
    console.log("Capture date and time here", this.smartDisputeObj);
  }
  whatNotReceivedSelectionChange(entry: string | undefined): void {
    if (this.smartDisputeObj) {
      if(this.smartDisputeObj.disputeQuestionnaire === null) {
        this.smartDisputeObj.disputeQuestionnaire = {};
      }
      if(this.smartDisputeObj.disputeQuestionnaire) {
        this.smartDisputeObj.disputeQuestionnaire.whatNotReceived = entry;
      }
      console.log("CHECK contactMerchant change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }
  selectedDisputeCategoryChange(entry: string | undefined): void {
    if (this.smartDisputeObj) {
      if(this.smartDisputeObj.disputeQuestionnaire === null) {
        this.smartDisputeObj.disputeQuestionnaire = {};
      }
      if(this.smartDisputeObj.disputeQuestionnaire) {
        this.smartDisputeObj.disputeQuestionnaire.disputeCategory = entry;
      }
      console.log("CHECK disputecategory change", this.smartDisputeObj);
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }
  onDisputeReasonChange(event: any) {
    console.log("Selected option", event.target.value, this.smartDisputeObj);
    if (this.smartDisputeObj) {
      if(this.smartDisputeObj.disputeQuestionnaire === null) {
        this.smartDisputeObj.disputeQuestionnaire = {};
      }
      if(this.smartDisputeObj.disputeQuestionnaire) {
        this.smartDisputeObj.disputeQuestionnaire.disputeDueReason = event.target.value;
      }
      
    }
    this.sharedService.emitChange(this.smartDisputeObj);
  }

  submit() {
    this.disputeQuestionnaireService.createDisputeQuestionnaire(this.disputeQuestionnaire).subscribe(
      response => {
        console.log('Dispute Questionnaire submitted successfully', response);
        this.router.navigate(['/dispute-validation']);
      },
      error => {
        console.error('Error submitting Dispute Questionnaire', error);
      }
    );
  }
}