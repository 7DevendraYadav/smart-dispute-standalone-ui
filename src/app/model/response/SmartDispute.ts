export class CaseDetails {
    case_id: number;
    cif: number;
    status: number;
    cret_dt: Date;
    cret_by: string;
    last_act_dt: Date;
    usr_id: string;
    id: number;
    cust_info_id: number;

    constructor(
        case_id: number,
        cif: number,
        status: number,
        cret_dt: Date,
        cret_by: string,
        last_act_dt: Date,
        usr_id: string,
        id: number,
        cust_info_id: number
    ) {
        this.case_id = case_id;
        this.cif = cif;
        this.status = status;
        this.cret_dt = cret_dt;
        this.cret_by = cret_by;
        this.last_act_dt = last_act_dt;
        this.usr_id = usr_id;
        this.id = id;
        this.cust_info_id = cust_info_id;
    }
}

export class DisputeDetails {
    case_id: number;
    tran_id: number;
    dbt_crd_no: number;
    mrch_nm: string;
    dsput_type: string;
    dsput_amt: number;
    dsput_init_dt: Date;
    dsput_resn: string;
    dsput_resn_dt: Date;
    dsput_resn_comp_by: string;
    prov_crd_ind: string;
    prov_crd_amt: number;
    prov_crd_comp_by: string;
    prov_dt: Date;
    prem_crd_ind: string;
    prem_crd_amt: number;
    prem_crd_comp_by: string;
    prem_dt: Date;
    revs_ind: string;
    revs_amt: number;
    revs_comp_by: string;
    revs_dt: Date;
    last_act_dt: Date;
    recovr_case_id: number;
    dsput_stat: string;
    id: number;

    constructor(
        case_id: number,
        tran_id: number,
        dbt_crd_no: number,
        mrch_nm: string,
        dsput_type: string,
        dsput_amt: number,
        dsput_init_dt: Date,
        dsput_resn: string,
        dsput_resn_dt: Date,
        dsput_resn_comp_by: string,
        prov_crd_ind: string,
        prov_crd_amt: number,
        prov_crd_comp_by: string,
        prov_dt: Date,
        prem_crd_ind: string,
        prem_crd_amt: number,
        prem_crd_comp_by: string,
        prem_dt: Date,
        revs_ind: string,
        revs_amt: number,
        revs_comp_by: string,
        revs_dt: Date,
        last_act_dt: Date,
        recovr_case_id: number,
        dsput_stat: string,
        id: number
    ) {
        this.case_id = case_id;
        this.tran_id = tran_id;
        this.dbt_crd_no = dbt_crd_no;
        this.mrch_nm = mrch_nm;
        this.dsput_type = dsput_type;
        this.dsput_amt = dsput_amt;
        this.dsput_init_dt = dsput_init_dt;
        this.dsput_resn = dsput_resn;
        this.dsput_resn_dt = dsput_resn_dt;
        this.dsput_resn_comp_by = dsput_resn_comp_by;
        this.prov_crd_ind = prov_crd_ind;
        this.prov_crd_amt = prov_crd_amt;
        this.prov_crd_comp_by = prov_crd_comp_by;
        this.prov_dt = prov_dt;
        this.prem_crd_ind = prem_crd_ind;
        this.prem_crd_amt = prem_crd_amt;
        this.prem_crd_comp_by = prem_crd_comp_by;
        this.prem_dt = prem_dt;
        this.revs_ind = revs_ind;
        this.revs_amt = revs_amt;
        this.revs_comp_by = revs_comp_by;
        this.revs_dt = revs_dt;
        this.last_act_dt = last_act_dt;
        this.recovr_case_id = recovr_case_id;
        this.dsput_stat = dsput_stat;
        this.id = id;
    }
}


export class CustInfo {
    cif: number;
    custNm: string;
    addr: string;
    acctNo: number;
    prdtTypCde: string;
    prdtTypDesc: string;
    acctOpenDt: Date;
    lastActDt: Date;
    lastActBy: string;
    acctStat: string;
    id: number;

    constructor(
        cif: number,
        custNm: string,
        addr: string,
        acctNo: number,
        prdtTypCde: string,
        prdtTypDesc: string,
        acctOpenDt: Date,
        lastActDt: Date,
        lastActBy: string,
        acctStat: string,
        id: number
    ) {
        this.cif = cif;
        this.custNm = custNm;
        this.addr = addr;
        this.acctNo = acctNo;
        this.prdtTypCde = prdtTypCde;
        this.prdtTypDesc = prdtTypDesc;
        this.acctOpenDt = acctOpenDt;
        this.lastActDt = lastActDt;
        this.lastActBy = lastActBy;
        this.acctStat = acctStat;
        this.id = id;
    }
}

export class TranDetail {
    tranId: number;
    tranAmt: number;
    tranDt: Date;
    tranDesc: string;
    fraudInd: string;
    acctNo: number;
    lastActDt: Date;
    lastActBy: string;
    id: number;
    isSelected:boolean;
    custInfo: CustInfo;

    constructor(
        tranId: number,
        tranAmt: number,
        tranDt: Date,
        tranDesc: string,
        fraudInd: string,
        acctNo: number,
        lastActDt: Date,
        lastActBy: string,
        id: number,
        isSelected:boolean,
        custInfo: CustInfo
    ) {
        this.tranId = tranId;
        this.tranAmt = tranAmt;
        this.tranDt = tranDt;
        this.tranDesc = tranDesc;
        this.fraudInd = fraudInd;
        this.acctNo = acctNo;
        this.lastActDt = lastActDt;
        this.lastActBy = lastActBy;
        this.id = id;
        this.isSelected=isSelected;
        this.custInfo = custInfo;
    }
}

export class CaseNote {
    cse_id: number;
    cse_note: string;
    updt_dt: Date;
    updt_by: string;
    id: number;

    constructor(
        cse_id: number,
        cse_note: string,
        updt_dt: Date,
        updt_by: string,
        id: number
    ) {
        this.cse_id = cse_id;
        this.cse_note = cse_note;
        this.updt_dt = updt_dt;
        this.updt_by = updt_by;
        this.id = id;
    }
}