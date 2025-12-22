import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MitreTechniqueComponent } from './mitre-technique.component';

describe('MitreTechniqueComponent', () => {
  let component: MitreTechniqueComponent;
  let fixture: ComponentFixture<MitreTechniqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MitreTechniqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MitreTechniqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
