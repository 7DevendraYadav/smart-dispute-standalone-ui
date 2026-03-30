import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostInfoTasklistComponent } from './post-info-tasklist.component';

describe('PostInfoTasklistComponent', () => {
  let component: PostInfoTasklistComponent;
  let fixture: ComponentFixture<PostInfoTasklistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostInfoTasklistComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PostInfoTasklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
