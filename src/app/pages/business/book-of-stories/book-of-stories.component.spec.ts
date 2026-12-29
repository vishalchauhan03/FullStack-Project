import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookOfStoriesComponent } from './book-of-stories.component';

describe('BookOfStoriesComponent', () => {
  let component: BookOfStoriesComponent;
  let fixture: ComponentFixture<BookOfStoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookOfStoriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookOfStoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
