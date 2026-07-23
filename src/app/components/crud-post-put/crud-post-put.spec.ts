import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudPostPut } from './crud-post-put';

describe('CrudPostPut', () => {
  let component: CrudPostPut;
  let fixture: ComponentFixture<CrudPostPut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrudPostPut]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudPostPut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
