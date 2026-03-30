import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseRegisteredComponent } from './case-registered.component';

describe('CaseRegisteredComponent', () => {
  let component: CaseRegisteredComponent;
  let fixture: ComponentFixture<CaseRegisteredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseRegisteredComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CaseRegisteredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
