import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DisputeQuestionnaire } from '../model/DisputeQuestionnaire';
import { Observable } from 'rxjs';
import { SERVICE_APP_URL } from './_service_constant';

@Injectable({
  providedIn: 'root'
})
export class DisputeQuestionnaireService {

  constructor(private http: HttpClient) { }

  createDisputeQuestionnaire(disputeQuestionnaire: DisputeQuestionnaire): Observable<DisputeQuestionnaire> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<DisputeQuestionnaire>(`${SERVICE_APP_URL}/case/dispute/questionnaire`, disputeQuestionnaire, { headers });
  }

  getDisputeQuestionnaireById(id: number): Observable<DisputeQuestionnaire> {
    return this.http.get<DisputeQuestionnaire>(`${SERVICE_APP_URL}/case/dispute/${id}`);
  }
}
