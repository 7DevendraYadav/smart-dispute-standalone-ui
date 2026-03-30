import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, Event, NavigationStart, NavigationEnd, NavigationError } from '@angular/router';
import { SmartDisputeDetail } from '../../../model/response/SmartDisputeDetail';
import { SmartDisputeCaseService } from '../../../Service/smart-dispute-case.service';

@Component({
  selector: 'app-action-buttons',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
  ],
  templateUrl: './action-buttons.html',
  styleUrl: './action-buttons.css'
})
export class ActionButtons {
  @Input() updatedSmartDispObj: SmartDisputeDetail | undefined;
  @Input() updatedDuplicateSmartDisputeObj: SmartDisputeDetail | undefined;

  @Input() smartDisputeObj: SmartDisputeDetail | undefined;

  currentRoute = "";
  actionArray: { Label: string; action: string; class: string; }[] = [];

  //Status of smartDisputeObj  and Current route... in URI
  //
  SaveAction = { Label: "Save", action: "save", class: "button primary" }
  DeleteAction = { Label: "Delete", action: "delete", class: "button primary" }
  SubmitAction = { Label: "Submit", action: "submit", class: "button primary"}
  CancelAction = { Label: "Cancel", action: "cancel", class: "button secondary" }
  BackToTransactionAction = { Label: "Back to transactions", action: "backToTransaction", class: "button secondary" }

  constructor(private smartDisputeCaseService: SmartDisputeCaseService, private router: Router) {
    this.router.events.subscribe((event: Event) => {
        if (event instanceof NavigationEnd) {
            console.log("NavigationEnd", event.url);
            this.currentRoute = event.url;
            this.actionArray = this.actionButtons(event.url);
        }
    });
  }
 
  actionButtons(currentRoute: string){
 
    const actionArray=[];
 
    if (currentRoute.includes("post-info")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      console.log(actionArray);
      return actionArray;
    }
    if (currentRoute.includes("claim")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      console.log(actionArray);
      return actionArray;
    }
    if (currentRoute.includes("transactions")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      return actionArray;
    }
    if (currentRoute.includes("authorize")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      return actionArray;
    }
    if (currentRoute.includes("questionnaire")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      return actionArray;
    }
    if (currentRoute.includes("validation")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      return actionArray;
    }
    if (currentRoute.includes("process-duplicate")) {
      actionArray.push(this.SubmitAction)
      actionArray.push(this.CancelAction)
      actionArray.push(this.BackToTransactionAction)
      return actionArray;
    }
    return [];
  }
  ngOnInit() {
    // console.log("updatedSmartDispObj", this.updatedSmartDispObj);
  }
  save(label: string) {
    console.log("Saving", this.updatedSmartDispObj, this.updatedDuplicateSmartDisputeObj, label);
    if(this.currentRoute.includes("transactions") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "transactions").subscribe(data => {
        this.router.navigate([`/ViewCase/${data.id}/questionnaire`]);
      })
      
    }
    if(this.currentRoute.includes("duplicate") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "duplicate").subscribe(data => {
        this.router.navigate([`/ViewCase/${data.id}/claim`]);
      })
      
    }
    if(this.currentRoute.includes("claim") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "claim").subscribe(data => {
        this.router.navigate([`/ViewCase/${data.id}/authorize`]);
      })
      
    }
    if(this.currentRoute.includes("authorize") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "authorize").subscribe(data => {
        this.router.navigate([`/ViewCase/${data.id}/transactions`]);
      })
      
    }
    if(this.currentRoute.includes("validation") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "validation").subscribe(data => {
        // this.router.navigate([`/ViewCase/${data.id}/transactions`]); // need to check
        alert("Dispute validated successfully.")
      })
      
    }
    if(this.currentRoute.includes("questionnaire") && label === "Submit") {
      this.smartDisputeCaseService.save(this.updatedDuplicateSmartDisputeObj, "questionnaire").subscribe(data => {
        this.router.navigate([`/ViewCase/${data.id}/validation`]);
      })
      
    }
    if (this.currentRoute.includes("post-info") && label === "Submit") {
      console.log(this.updatedDuplicateSmartDisputeObj);
      
      this.smartDisputeCaseService.updateCustomerInfo(this.updatedDuplicateSmartDisputeObj, this.updatedDuplicateSmartDisputeObj?.id, "post-info").subscribe(data => {
        alert("Justification posted sucessfully !")
      })
    }
  }

  back() {}
}
