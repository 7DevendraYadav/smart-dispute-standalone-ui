import { GlobalTransactionDetail } from "./GlobalTransactionDetail";
import { SmartDisputeDetail } from "./SmartDisputeDetail";

export interface  ClaimDetail {
	id:number;
	disputeStatus:string;
	createdOn:Date;
	createdBy:string;
	lastUpdatedOn:Date;
	lastUpdatedBy:string;

    smartDisputeDetail?:SmartDisputeDetail;
}
