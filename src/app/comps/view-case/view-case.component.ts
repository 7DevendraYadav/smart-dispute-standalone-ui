import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { SmartDisputeDetail } from '../../model/response/SmartDisputeDetail';
import { SmartDisputeCaseService } from '../../Service/smart-dispute-case.service';
import { SharedService } from '../../Service/shared-service'; 
import { ActionButtons } from './action-buttons/action-buttons';
import { ProcessDuplicatesComponent } from './process-duplicates/process-duplicates.component';

@Component({
  selector: 'app-view-case',
  standalone: true,
  providers: [SharedService],
  imports: [RouterOutlet, CommonModule, RouterModule, RouterLink, ActionButtons, ProcessDuplicatesComponent],
  templateUrl: './view-case.component.html',
  styleUrl: './view-case.component.css'
})
export class ViewCaseComponent {
  @Input() 
  updatedDuplicateSmartDisputeObj : SmartDisputeDetail | undefined;

  constructor(private smartDisputeCaseService: SmartDisputeCaseService, private route: ActivatedRoute, 
    private router: Router, sharedService: SharedService) { 
      sharedService.changeEmitted$.subscribe(updatedObj => {
        this.updatedDuplicateSmartDisputeObj = updatedObj
        console.log(updatedObj);
      });
    }
  smartDisputeObj: SmartDisputeDetail | undefined;
  updatedSmartDispObj: SmartDisputeDetail | undefined;
  duplicateSmartDisputeObj: SmartDisputeDetail | undefined;

  ngOnInit() {
    const caseId = this.route.snapshot.paramMap.get('id')!;
    //alert("Fetch data for id--> " + caseId)
    this.smartDisputeCaseService.getCaseDetail(parseFloat(caseId)).subscribe(data => {
      this.smartDisputeObj = data;
      this.duplicateSmartDisputeObj = data; // remove this after testing
      if (this.smartDisputeObj.status == 'Initiated' && this.smartDisputeObj?.duplicate == true) { // change it to true after testing
        this.smartDisputeCaseService.getCaseDetail((this.smartDisputeObj?.caseId)!).subscribe(data=>{
        // this.smartDisputeCaseService.getCaseDetail(2).subscribe(data => {

          this.duplicateSmartDisputeObj = data;
          console.log("this.duplicateSmartDisputeObj", this.duplicateSmartDisputeObj)
        })
      }
      console.log(data)
    })

  }

  getUpdatedDisputeObject() {
    console.log("Something")
  }
}
