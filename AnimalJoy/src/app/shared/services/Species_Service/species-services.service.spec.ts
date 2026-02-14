import { TestBed } from '@angular/core/testing';

import { SpeciesServicesService } from './species-services.service';

describe('SpeciesServicesService', () => {
  let service: SpeciesServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpeciesServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
