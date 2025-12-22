import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MitreMatrixComponent } from './mitre-matrix.component';

describe('MitreMatrixComponent', () => {
  let component: MitreMatrixComponent;
  let fixture: ComponentFixture<MitreMatrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MitreMatrixComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MitreMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
