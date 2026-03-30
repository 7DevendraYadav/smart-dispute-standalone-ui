import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessAuthorizeComponent } from './process-authorize.component';

describe('ProcessAuthorizeComponent', () => {
  let component: ProcessAuthorizeComponent;
  let fixture: ComponentFixture<ProcessAuthorizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessAuthorizeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProcessAuthorizeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
