import { SmartDisputeDetail } from "./SmartDisputeDetail";
import { TransactionDetail } from "./TransactionDetails";

export interface CustomerDetail{

    id?: number;
    cif?: number;
    custNm?: string;
    addr?: string;
    acctNo?: number;
    acctTypCde?: string;
    acctTypDesc?: string;
    acctOpenDt?: Date;
    acctStat?: string;
    createdOn?: Date;
    createdBy?: string;
    lastUpdatedOn?: Date;
    lastUpdatedBy?: string;
    smartDisputeDetail?: SmartDisputeDetail;
    transactions?: TransactionDetail[];

}