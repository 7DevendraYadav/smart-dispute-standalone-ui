import { CustomerDetail } from "./CustomerDetail";
import { SmartDisputeDetail } from "./SmartDisputeDetail";

export interface TransactionDetail{
      id: number;
      tranId: number;
      tranAmt: number;
      tranDt: Date;
      tranDesc: string;
      fraudInd: string;
      acctNo: number;
      createdOn: Date;
      createdBy: string;
      lastUpdatedOn: Date;
      lastUpdatedBy: string;
      refNo: number;
      merchantName: string;
      merchantCategory: string;
      communicationSource: string;
      requestDate: Date;
      authCode: number;
      arn: number;
      customerDetail: CustomerDetail;
      // smartDisputeDetail?:SmartDisputeDetail;
    }
    

