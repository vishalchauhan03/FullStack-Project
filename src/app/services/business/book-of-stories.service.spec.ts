import { TestBed } from '@angular/core/testing';

import { BookOfStoriesService } from './book-of-stories.service';

describe('BookOfStoriesService', () => {
  let service: BookOfStoriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookOfStoriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
