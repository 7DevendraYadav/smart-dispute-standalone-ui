import { GlobalCustomerDetail } from "./GlobalCustomerDetail";
import { TransactionDetail } from "./TransactionDetails";

export interface  GlobalTransactionDetail {
    id?: number;
    tranId?: number;
    tranAmt?: number;
    tranDt?: Date;
    tranDesc?: string;
    fraudInd?: string;
    acctNo?: number;
    merchantName?:string;
    merchantCategory?:string;
    merchantDescription?: string;
    refNo?:number;
    communicationSource?:string;
    requestDate?:Date;
    authCode?:number;
    arn?:number;
    disputeAmount?: number;
    customerDetail?:GlobalCustomerDetail[];
    transactions?: TransactionDetail;
    //


    isSelected?:boolean;
}
