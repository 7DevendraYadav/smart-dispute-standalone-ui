import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, MaybeAsync, Resolve, RouterStateSnapshot } from '@angular/router';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { GlobalCustomerDetail } from '../model/response/GlobalCustomerDetail';
import { SmartDisputeDetail } from '../model/response/SmartDisputeDetail';
import { SmartDisputeCaseService } from './smart-dispute-case.service';
import { SERVICE_APP_URL } from './_service_constant';

@Injectable({
  providedIn: 'root'
}) 
export class SmartDisputeObjResolver implements Resolve<SmartDisputeDetail> {
  constructor(private smartDisputeCaseService: SmartDisputeCaseService ) {}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<SmartDisputeDetail> {
    const caseId = +route.paramMap.get('id')!;
    return this.smartDisputeCaseService.getCaseDetail(caseId);
  }
  
  // private smartDisputeObj:Subject<SmartDisputeDetail> = new BehaviorSubject<SmartDisputeDetail>({});

  // get smartDisputeObj$(){
  //   return this.smartDisputeObj.asObservable();
  // }

//   addNode(data:SmartDisputeDetail) {
//     this.node.next(data);
//   }
}