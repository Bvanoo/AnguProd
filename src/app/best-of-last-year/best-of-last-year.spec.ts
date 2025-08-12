import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestOfLastYear } from './best-of-last-year';

describe('BestOfLastYear', () => {
  let component: BestOfLastYear;
  let fixture: ComponentFixture<BestOfLastYear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestOfLastYear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestOfLastYear);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
