import { Component, OnInit } from '@angular/core';
import { MitreMatrixComponent } from '../../components/mitre-matrix/mitre-matrix.component';
import { MitreService } from '../../services/mitre.service';
import { CommonModule } from '@angular/common';
import { DemoModeService } from '../../services/demo-mode.component';

@Component({
  selector: 'app-mitre',
  standalone: true,
  imports: [CommonModule, MitreMatrixComponent],
  templateUrl: './mitre.component.html',
  styleUrls: ['./mitre.component.css']
})
export class MitreComponent implements OnInit {

  techniques: any[] = [];
  loading = true;
  error = false;

  constructor(
    private mitreService: MitreService,
    private demo: DemoModeService
  ) {}

  ngOnInit(): void {

    // 👉 Si estamos en modo demo, no llamamos backend
    if (this.demo.demoMode) {
      this.techniques = MOCK_TECHNIQUES;
      this.loading = false;
      return;
    }

    // 👉 Backend real
    this.mitreService.getMitre().subscribe({
      next: (res) => {
        this.techniques = res.data.sort(
          (a: any, b: any) => b.doc_count - a.doc_count
        );
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando MITRE', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}

/* ================= MOCK ================= */
const MOCK_TECHNIQUES = [
  {
    id: 'T1059',
    name: 'Command and Scripting Interpreter',
    tactic: 'Execution',
    score: 8,
    description: 'Adversaries may abuse command interpreters to execute commands.',
    doc_count: 42
  },
  {
    id: 'T1027',
    name: 'Obfuscated/Compressed Files and Information',
    tactic: 'Defense Evasion',
    score: 6,
    description: 'Adversaries may obfuscate code to hide artifacts.',
    doc_count: 30
  },
  {
    id: 'T1566',
    name: 'Impact',
    tactic: 'Initial Access',
    score: 9,
    description: 'Adversaries may send phishing messages to gain access.',
    doc_count: 55
  },
  {
    id: 'T1053',
    name: 'Scheduled Task/Job',
    tactic: 'Persistence',
    score: 5,
    description: 'Adversaries may abuse scheduling to execute code.',
    doc_count: 18
  }
];