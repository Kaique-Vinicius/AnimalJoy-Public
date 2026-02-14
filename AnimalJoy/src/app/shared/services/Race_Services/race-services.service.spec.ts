import { TestBed } from '@angular/core/testing';

import { RaceServicesService } from './race-services.service';

describe('RaceServicesService', () => {
  let service: RaceServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RaceServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
