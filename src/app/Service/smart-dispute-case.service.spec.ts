import { TestBed } from '@angular/core/testing';

import { SmartDisputeCaseService } from './smart-dispute-case.service';

describe('SmartDisputeCaseService', () => {
  let service: SmartDisputeCaseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmartDisputeCaseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
