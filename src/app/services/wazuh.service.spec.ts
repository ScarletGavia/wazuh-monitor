import { TestBed } from '@angular/core/testing';

import { WazuhService } from './wazuh.service';

describe('WazuhService', () => {
  let service: WazuhService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WazuhService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
