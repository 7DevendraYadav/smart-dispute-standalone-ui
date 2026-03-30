import { Component, OnInit } from '@angular/core';

import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionDetailsComponent } from './transaction-details/transaction-details.component';
import { SearchTransactionService } from '../../Service/search-transaction.service';
import { AccountSearchFilter } from '../../model/requests/AccountSearchFilter';
import { GlobalCustomerDetail } from '../../model/response/GlobalCustomerDetail';

@Component({
  selector: 'app-intiate-case',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    RouterModule,
    TransactionDetailsComponent],
  templateUrl: './intiate-case.component.html',
  styleUrl: './intiate-case.component.css'
})
export class IntiateCaseComponent implements OnInit {

  accountNumber: number | undefined;
  accountType: string | undefined;
  cardHolder: string | undefined;
  status: string | undefined;
  description: string | undefined;
  referenceNumber: number | undefined;
  merchantName: string | undefined;
  postingAmountFrom: number | undefined;
  postingAmountTo: number | undefined;
  postAmount: number | undefined;
  transactionDateFrom: Date | undefined;
  transactionDateTo: Date | undefined;
  merchantCategory: string | undefined;
  disputAmount: number | undefined;

  accounSearchRequest:AccountSearchFilter|undefined;
  
  searchedData: GlobalCustomerDetail | undefined;
  msg: string = "";
  formSubmitted: boolean = false; // Declare the formSubmitted property and initialize it to false


  constructor(private searchTransactionService: SearchTransactionService, private router: Router) { }

  ngOnInit(): void { }

  clearFields() {
    // this.accountNumber = undefined;
    this.router.navigate(['/']);

  }

  onSearch() {
    this.formSubmitted = true;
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
  }

  redirectToClaim() {
    this.router.navigate(['/claim']);
  }
}
