import { TestBed } from '@angular/core/testing';

import { AdvertisementsService } from './advertisements-services.service';

describe('AdvertisementsServicesService', () => {
  let service: AdvertisementsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdvertisementsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
