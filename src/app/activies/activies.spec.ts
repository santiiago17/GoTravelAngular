import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Activies } from './activies';

describe('Activies', () => {
  let component: Activies;
  let fixture: ComponentFixture<Activies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Activies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Activies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
