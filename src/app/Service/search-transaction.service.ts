import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { GlobalCustomerDetail } from "../model/response/GlobalCustomerDetail";
import { SERVICE_APP_URL } from "./_service_constant";


@Injectable({
  providedIn: 'root'
})
export class SearchTransactionService {

  constructor(private httpClient: HttpClient) {}

  onSearch(accountNumber: number): Observable<GlobalCustomerDetail> {
    return this.httpClient.get<GlobalCustomerDetail>(`${SERVICE_APP_URL}/account/${accountNumber}`);
  }
}
