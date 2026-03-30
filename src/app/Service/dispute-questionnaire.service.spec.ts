import { TestBed } from '@angular/core/testing';

import { DisputeQuestionnaireService } from './dispute-questionnaire.service';

describe('DisputeQuestionnaireService', () => {
  let service: DisputeQuestionnaireService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DisputeQuestionnaireService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
