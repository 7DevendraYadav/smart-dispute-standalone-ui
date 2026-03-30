import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalCustomerDetail } from '../model/response/GlobalCustomerDetail';
import { SmartDisputeDetail } from '../model/response/SmartDisputeDetail';
import { SERVICE_APP_URL } from './_service_constant';

@Injectable({
  providedIn: 'root'
})
export class SmartDisputeCaseService {

   
  constructor(private httpClient: HttpClient) {} 

  registerCase(data:GlobalCustomerDetail|undefined): Observable<SmartDisputeDetail> {
    return this.httpClient.post<SmartDisputeDetail>(`${SERVICE_APP_URL}/case/trigger-process`, data);
  }

  save(data:SmartDisputeDetail|undefined, actions:string): Observable<SmartDisputeDetail> {
    return this.httpClient.put<SmartDisputeDetail>(`${SERVICE_APP_URL}/update-case/${actions}`, data);
  }

  updateCustomerInfo(data: SmartDisputeDetail | undefined, caseId: number | undefined, actions: string): Observable<SmartDisputeDetail> {
    return this.httpClient.put<SmartDisputeDetail>(`${SERVICE_APP_URL}/customer/${caseId}/${actions}`, data);
  }

  getCaseDetail(id: number): Observable<SmartDisputeDetail> {
    return this.httpClient.get<SmartDisputeDetail>(`${SERVICE_APP_URL}/case/${id}`);
  }
  getAllCaseDetails(): Observable<SmartDisputeDetail[]> {
    return this.httpClient.get<SmartDisputeDetail[]>(`${SERVICE_APP_URL}/cases`);
  }
}
