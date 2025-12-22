import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgentLogsHistoryComponent } from './agent-logs-history.component';

describe('AgentLogsHistoryComponent', () => {
  let component: AgentLogsHistoryComponent;
  let fixture: ComponentFixture<AgentLogsHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentLogsHistoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentLogsHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
