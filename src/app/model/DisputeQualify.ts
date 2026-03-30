import { Time } from "@angular/common";
import { SmartDisputeDetail } from "./response/SmartDisputeDetail";
import { TransactionDetail } from "./response/TransactionDetails";

export interface DisputeQualify{
    id?: number;
    disputeCategory?:string;
    disputeAmount?:number;
    disputeDueReason?:string;
    productType?:string;
    description?:string;
    receiptDate?:Date;
    receiptTime?:Time;
    cholderAttempt?:string;
    smartDisputeDetail?: SmartDisputeDetail;
    contactMerchant?: string;
    whatNotReceived?: string;
    isFraud?: boolean;
    riskAssessment?:String ;
    amount?:number ;
    authorizationNeeded?:boolean;
}