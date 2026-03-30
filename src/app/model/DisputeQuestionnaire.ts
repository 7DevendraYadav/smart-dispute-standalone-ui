import { Time } from "@angular/common";
import { SmartDisputeDetail } from "./response/SmartDisputeDetail";
import { TransactionDetail } from "./response/TransactionDetails";

export interface DisputeQuestionnaire{
    id?: number;
    disputeCategory?:string;
    disputeAmount?:number;
    disputeDueReason?:string;
    productType?:string;
    description?:string;
    receiptDate?:Date;
    receiptTime?:Time;
    cholderAttempt?:string;
    whatNotReceived?: string;

    // cif?:number;
    // custNm?:string;
    // addr?:string;
    // acctNo?:number;
    // acctTypCde?:string;
    // acctTypDesc?:string;
    // acctOpenDt?:Date;
    // acctStat?:string;
    // createdOn?:Date;
    // createdBy?:string;
    // lastUpdatedOn?:Date;
    // lastUpdatedBy?:string;
    smartDisputeDetail?: SmartDisputeDetail;
}