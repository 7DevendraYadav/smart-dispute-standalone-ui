import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisputeValidationComponent } from './dispute-validation.component';

describe('DisputeValidationComponent', () => {
  let component: DisputeValidationComponent;
  let fixture: ComponentFixture<DisputeValidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisputeValidationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DisputeValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
