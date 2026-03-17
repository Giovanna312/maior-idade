import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaiorIdade } from './maior-idade';

describe('MaiorIdade', () => {
  let component: MaiorIdade;
  let fixture: ComponentFixture<MaiorIdade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaiorIdade],
    }).compileComponents();

    fixture = TestBed.createComponent(MaiorIdade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
