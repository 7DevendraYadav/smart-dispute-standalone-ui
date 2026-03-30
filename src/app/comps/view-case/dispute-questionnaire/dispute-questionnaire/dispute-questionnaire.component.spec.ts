import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisputeQuestionnaireComponent } from './dispute-questionnaire.component';

describe('DisputeQuestionnaireComponent', () => {
  let component: DisputeQuestionnaireComponent;
  let fixture: ComponentFixture<DisputeQuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisputeQuestionnaireComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DisputeQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
