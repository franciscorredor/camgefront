import { TestBed } from '@angular/core/testing';

import { AwarePersonSessionService } from './aware-person-session.service';

describe('AwarePersonSessionService', () => {
  let service: AwarePersonSessionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AwarePersonSessionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
