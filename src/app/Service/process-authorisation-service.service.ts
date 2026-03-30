import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProcessAuthorization } from '../model/ProcessAuthorization';
import { SERVICE_APP_URL } from './_service_constant';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProcessAuthorisationServiceService {

  constructor(private http: HttpClient) { }

  createProcessAuthorization(processAuthorization: ProcessAuthorization): Observable<ProcessAuthorization> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<ProcessAuthorization>(`${SERVICE_APP_URL}/case/dispute/authorization`, processAuthorization, { headers });
  }

}
