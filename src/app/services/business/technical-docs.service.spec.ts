import { TestBed } from '@angular/core/testing';

import { TechnicalDocsService } from './technical-docs.service';

describe('TechnicalDocsService', () => {
  let service: TechnicalDocsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TechnicalDocsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
