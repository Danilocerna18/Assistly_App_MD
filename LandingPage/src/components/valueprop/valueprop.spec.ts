import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Valueprop } from './valueprop';

describe('Valueprop', () => {
  let component: Valueprop;
  let fixture: ComponentFixture<Valueprop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Valueprop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Valueprop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
