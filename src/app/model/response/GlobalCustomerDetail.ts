import { GlobalTransactionDetail } from "./GlobalTransactionDetail";

export interface  GlobalCustomerDetail {
    id: number;
    cif: number;
    custNm: string;
    addr: string;
    acctNo: number;
    acctTypCde: string;
    acctTypDesc: string;
    acctStat: string;
    acctOpenDt: Date;
    transactions: GlobalTransactionDetail[];

}
