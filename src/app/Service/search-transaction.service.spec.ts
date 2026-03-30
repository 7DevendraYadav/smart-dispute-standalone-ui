import { TestBed } from '@angular/core/testing';

import { SearchTransactionService } from './search-transaction.service';

describe('SearchTransactionService', () => {
  let service: SearchTransactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchTransactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
