import { TestBed } from '@angular/core/testing';

import { SignalSubjectService } from './signal-subject-service';

describe('SignalSubjectService', () => {
  let service: SignalSubjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SignalSubjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
