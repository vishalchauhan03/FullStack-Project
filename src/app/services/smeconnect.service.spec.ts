import { TestBed } from '@angular/core/testing';

import { SmeconnectService } from './smeconnect.service';

describe('SmeconnectService', () => {
  let service: SmeconnectService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmeconnectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
