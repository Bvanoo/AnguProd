import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestOfTheYear } from './best-of-the-year';

describe('BestOfTheYear', () => {
  let component: BestOfTheYear;
  let fixture: ComponentFixture<BestOfTheYear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestOfTheYear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestOfTheYear);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
