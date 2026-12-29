import { TestBed } from '@angular/core/testing';

import { BsvService } from './bsv.service';

describe('BsvService', () => {
  let service: BsvService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BsvService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
