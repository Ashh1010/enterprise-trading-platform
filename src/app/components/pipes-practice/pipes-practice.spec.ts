import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipesPractice } from './pipes-practice';

describe('PipesPractice', () => {
  let component: PipesPractice;
  let fixture: ComponentFixture<PipesPractice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipesPractice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipesPractice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
