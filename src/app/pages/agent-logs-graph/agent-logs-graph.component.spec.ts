import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentLogsGraphComponent } from './agent-logs-graph.component';

describe('AgentLogsGraphComponent', () => {
  let component: AgentLogsGraphComponent;
  let fixture: ComponentFixture<AgentLogsGraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentLogsGraphComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentLogsGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
