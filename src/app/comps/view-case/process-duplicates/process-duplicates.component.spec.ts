import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessDuplicatesComponent } from './process-duplicates.component';

describe('ProcessDuplicatesComponent', () => {
  let component: ProcessDuplicatesComponent;
  let fixture: ComponentFixture<ProcessDuplicatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessDuplicatesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProcessDuplicatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
