import { TestBed } from '@angular/core/testing';

import { GenreFilter } from './genre-filter';

describe('GenreFilter', () => {
  let service: GenreFilter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenreFilter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
