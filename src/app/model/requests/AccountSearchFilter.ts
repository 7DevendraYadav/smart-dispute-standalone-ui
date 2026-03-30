export interface  AccountSearchFilter {
    accountNumber: number | undefined;
    accountType: string | undefined;
    cardHolder: string | undefined;
    status: string | undefined;
    description: string | undefined;
    referenceNumber: number | undefined;
    merchantName: string | undefined;
    postingAmountFrom: number | undefined;
    postingAmountTo: number | undefined;
    postAmount: number | undefined;
    transactionDateFrom: Date | undefined;
    transactionDateTo: Date | undefined;
    merchantCategory: string | undefined;
    disputAmount: number | undefined;
  
}
