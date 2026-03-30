import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntiateCaseComponent } from './intiate-case.component';

describe('IntiateCaseComponent', () => {
  let component: IntiateCaseComponent;
  let fixture: ComponentFixture<IntiateCaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntiateCaseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IntiateCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
