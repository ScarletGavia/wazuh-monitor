import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentMetricsComponent } from './agent-metrics.component';

describe('AgentMetricsComponent', () => {
  let component: AgentMetricsComponent;
  let fixture: ComponentFixture<AgentMetricsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentMetricsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
