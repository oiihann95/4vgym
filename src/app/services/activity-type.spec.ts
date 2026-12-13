import { TestBed } from '@angular/core/testing';
import { ActivityType } from './activity-type';

describe('ActivityType', () => {
  let service: ActivityType;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActivityType);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
