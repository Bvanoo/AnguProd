import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LastWeek } from './last-week';

describe('LastWeek', () => {
  let component: LastWeek;
  let fixture: ComponentFixture<LastWeek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LastWeek]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LastWeek);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
