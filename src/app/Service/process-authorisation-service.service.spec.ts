import { TestBed } from '@angular/core/testing';

import { ProcessAuthorisationServiceService } from './process-authorisation-service.service';

describe('ProcessAuthorisationServiceService', () => {
  let service: ProcessAuthorisationServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProcessAuthorisationServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
