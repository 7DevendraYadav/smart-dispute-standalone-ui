import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SERVICE_APP_URL } from './_service_constant';
import { InfoTask } from '../model/info-task';

@Injectable({
  providedIn: 'root'
})
export class PostInfoService {

  constructor(private http: HttpClient) { }
  getPostInfoTasklist(): Observable<InfoTask[]> {
    return this.http.get<InfoTask[]>(`${SERVICE_APP_URL}/caseDetails/needInfo/taskList`);
  }

}
