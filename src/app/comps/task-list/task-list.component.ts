import { Component, OnInit } from '@angular/core';
import { SearchTransactionService } from '../../Service/search-transaction.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SmartDisputeCaseService } from '../../Service/smart-dispute-case.service';
import { SmartDisputeDetail } from '../../model/response/SmartDisputeDetail';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [ CommonModule,FormsModule,RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {

  tableData: SmartDisputeDetail[] = [];

  constructor(private smartDisputeCaseService: SmartDisputeCaseService, private router:Router) { }
  
  ngOnInit(): void {
    this.smartDisputeCaseService?.getAllCaseDetails().subscribe(
      (response: any) => {    
          this.tableData = response;
          console.log("Hello My data is here---->> ",this.tableData);        
      },
      (error: any) => {
        console.error('Error:', error);
        this.tableData = [];
      }
    );
  }
}
