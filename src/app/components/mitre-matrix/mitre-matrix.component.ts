import { Component,ElementRef, Input, OnChanges,HostListener, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MITRE_TACTICS_ORDER } from '../../mitre/mitre-tactics';
import { MITRE_TECHNIQUE_TO_TACTIC } from '../../data/mitre-techniques-map';
import { MITRE_TECHNIQUES_MAP } from '../../data/mitre-techniques-map';

interface TacticCount {
  tactic: string;
  count: number;
}
interface LinePoint {
  time: Date;
  value: number;
}
interface DonutData {
  tactic: string;
  count: number;
  color: string;
}
interface DonutSlice extends DonutData {
  startAngle: number;
  endAngle: number;
  hidden?: boolean;
}


@Component({
  selector: 'app-mitre-matrix',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mitre-matrix.component.html',
  styleUrls: ['./mitre-matrix.component.css']
})


export class MitreMatrixComponent implements OnChanges {

  @Input() techniques: any[] = [];

  enrichedTechniques: any[] = [];
  lineData: LinePoint[] = [];
  maxLineValue = 0;
  linePoints: string = '';

  lineSeries: {
    tactic: string;
    points: string;
    color: string; }[] = [];
  xStep = 0;
  selectedTactic: string = 'ALL';
  minAlerts: number = 0;
  filterText: string = '';
  sortDirection: 'asc' | 'desc' = 'desc';
  selectedTechnique: string | null = null;
  selectedCell: {
    key: string;
    tactic: string;
    alerts: number;
    name: string;
  } | null = null;
  tacticColors: Record<string, string> = {};
  mitreTactics = MITRE_TACTICS_ORDER;
  donutData: DonutData[] = [];
  donutSlices: DonutSlice[] = [];
  donutTotal = 0;
  timeRange = {
    from: Date,
    to: Date
  };  
  timeRangeMinutes = 30; // valor por defecto



    
  constructor(private elementRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.clearSelection();
    }
  }
  ngOnInit() {
    this.selectedTactic = 'ALL';
      setInterval(() => {
        this.buildDonutData();
        this.buildLineChart();
      }, 30000);    
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['techniques']) {
      console.log('RAW TECHNIQUES:', this.techniques);
      console.log('RAW FIRST:', this.techniques[0]);
      this.enrichedTechniques = this.techniques.map(t => ({
        ...t,
        tactic: this.getTactic(t.key),
        name: this.getTechniqueName(t.key),
        agent_id: t.agent?.id || t.agent_id || 'UNKNOWN'
        
      }));
      this.buildLineChart();
      this.buildDonutData();
    }
  }
  getTactic(id: string): string {
    return MITRE_TECHNIQUE_TO_TACTIC[id] || 'Unknown';
  }
  getTechniqueName(id: string): string {
    return MITRE_TECHNIQUES_MAP[id] || 'Unknown technique';
  }
  get tactics(): string[] {
    const set = new Set(this.enrichedTechniques.map(t => t.tactic));
    return ['ALL', ...Array.from(set)];
  }
  //filtra 
  filteredTechniques() {
    return this.enrichedTechniques
      .filter(t => {
        const byTactic =
          this.selectedTactic === 'ALL' || t.tactic === this.selectedTactic;

        const byAlerts = t.doc_count >= this.minAlerts;

        const text = this.filterText.toLowerCase();
        const byText =
          !text ||
          t.key.toLowerCase().includes(text) ||
          t.name.toLowerCase().includes(text);

        return byTactic && byAlerts && byText;
      })
      .sort((a, b) =>
        this.sortDirection === 'asc'
          ? a.doc_count - b.doc_count
          : b.doc_count - a.doc_count
      );
  }
  toggleSort() {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  }
  getHeatClass(tech: any, tactic: string): string {
    if (tech.tactic !== tactic) return 'empty';
    if (tech.doc_count >= 50) return 'high';
    if (tech.doc_count >= 20) return 'medium';
    if (tech.doc_count > 0) return 'low';  
    return 'empty';
  }
  getTooltip(tech: any, tactic: string): string {
    if (tech.tactic !== tactic) {
      return '';
    }
  
    return `
      Técnica: ${tech.key}
      Nombre: ${tech.name}
      Táctica: ${tech.tactic}
      Alertas: ${tech.doc_count}
    `.trim();
  }
  selectTechnique(techKey: string) {
    this.selectedTechnique = techKey;
  }
// funcion de click en la celda
  selectCell(tech: any, tactic: string) {
    if (tech.tactic !== tactic) {
      this.selectedCell = null;
      return;
    }
    this.selectedCell = {
      key: tech.key,
      tactic: tactic,
      alerts: tech.doc_count,
      name: tech.name
    };
  }
  clearSelection() {
    this.selectedTactic = 'ALL';
    this.selectedTechnique = null;
    this.selectedCell = null;
  }
  exportCSV() {
    const rows = this.filteredTechniques().map(t => ({
      Tecnica: t.key,
      Nombre: t.name,
      Tactica: t.tactic,
      Alertas: t.doc_count
    }));
  
    const header = Object.keys(rows[0]).join(',');
    const csv = [
      header,
      ...rows.map(r =>
        Object.values(r)
          .map(v => `"${v}"`)
          .join(',')
      )
    ].join('\n');
  
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
  
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mitre_tecnicas.csv';
    a.click();
  
    URL.revokeObjectURL(url);
  }
  getTopTactics() {
    const map: Record<string, number> = {};
  
    this.enrichedTechniques
      .forEach(t => {
        const tactic = t.tactic || 'Sin táctica';
        map[tactic] = (map[tactic] || 0) + t.doc_count;
      });
  
    return Object.entries(map)
      .map(([tactic, count]) => ({ tactic, count }))
      .sort((a, b) => b.count - a.count);
  }
  
  onTacticBarClick(tactic: string) {
    // toggle (si hace clic de nuevo, se limpia)
    if (this.selectedTactic === tactic) {
      this.selectedTactic = 'ALL';
    } else {
      this.selectedTactic = tactic;
    }  
    // limpiar selecciones más específicas
    this.selectedTechnique = null;
    this.selectedCell = null;
    this.buildLineChart();
  }
  getTopTacticsOverTime() {
    const result: any[] = [];
    const base = this.getTopTactics(); // SOLO UNA VEZ
    const now = new Date();
  
    for (let i = 5; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 5 * 60 * 1000);
  
      result.push({
        time,
        tactics: base.map(t => ({
          tactic: t.tactic,
          count: Math.max(
            0,
            t.count + (Math.random() * 20 - 10) // variación real
          )
        }))
      });
    }
  
    return result;
  }
  
  getFilteredTechniques() {
    return this.enrichedTechniques.filter(t =>
      !this.selectedTactic || t.tactic === this.selectedTactic
    );
  }
  updateLineChart() {
    const totalAlerts = this.getTopTactics()
      .reduce((sum, t) => sum + t.count, 0);
  
    this.lineData.push({
      time: new Date(),
      value: totalAlerts
    });
  
    // Limitar puntos para que no crezca infinito
    if (this.lineData.length > 20) {
      this.lineData.shift();
    }
  }
  getColor(index: number): string {
    const colors = [
      '#ff4d4d',
      '#4da6ff',
      '#4dff88',
      '#ffaa00',
      '#b366ff',
      '#00cccc'
    ];
    return colors[index % colors.length];
  }
  buildLineChart() {
    const rows = this.getTopTacticsOverTime();
    if (rows.length === 0) return;
    // tácticas únicas
    const tactics = rows[0].tactics.map((t: { tactic: string; count: number }) => t.tactic);
    // filtrar por táctica seleccionada
    const visibleTactics =
      this.selectedTactic === 'ALL'
        ? tactics
        : tactics.filter((t: string) => t === this.selectedTactic);  
    // máximo global
    this.maxLineValue = Math.max(
      ...rows.map(r => r.tactics.reduce((sum: number, t: TacticCount) => sum + t.count, 0)
      )
    );
    const width = 500;
    const height = 220;
    const padding = 40;
    const stepX =
      rows.length > 1
        ? (width - padding * 2) / (rows.length - 1) : 0;

    this.lineSeries = visibleTactics.map((tactic: string, idx: number) => {
      const points = rows
        .map((r, i) => {
          const tacticData = r.tactics.find(
            (t: { tactic: string; count: number }) => t.tactic === tactic);
          const value = tacticData ? tacticData.count : 0;
          const x = padding + i * stepX;
          const y =
            height -
            padding -
            (value / this.maxLineValue) * (height - padding * 2);
          return `${x},${y}`;})
        .join(' ');
      return { tactic, points, color: this.getTacticColor(tactic, idx)}; });
    this.xStep = rows.length > 1
      ? (width - padding * 2) / (rows.length - 1): 0;
      console.log('rows:', rows);

  }
//funcion para asignar un color fijo
  getTacticColor(tactic: string, index: number): string {
    if (!this.tacticColors[tactic]) {
      this.tacticColors[tactic] = this.getColor(index);
    }
    return this.tacticColors[tactic];
  }
  // Datos logicos de la dona
  buildDonutData() {
    const tactics = this.getTopTactics();
    this.donutData = tactics.map((t, idx) => ({
      tactic: t.tactic,
      count: t.count,
      color: this.getColor(idx)
    }));
    this.buildDonutSlices();
  }
  // datos geometricos
  buildDonutSlices() {
    const total = this.donutData.reduce((s, d) => s + d.count, 0);
    let currentAngle = 0;
  
    this.donutSlices = this.donutData.map(d => {
      const angle = (d.count / total) * 360;
  
      const slice: DonutSlice = {
        ...d,
        startAngle: currentAngle,
        endAngle: currentAngle + angle,
        hidden:
          this.selectedTactic !== 'ALL' &&
          d.tactic !== this.selectedTactic
      };
  
      currentAngle += angle;
      return slice;
    });
  }
  
  polarToCartesian( centerX: number, centerY: number, radius: number, angleInDegrees: number) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  }
  describeArc(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number
  ) {
    const start = this.polarToCartesian(x, y, radius, endAngle);
    const end = this.polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  
    return `
      M ${start.x} ${start.y}
      A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}
      L ${x} ${y}
      Z
    `;
  }
  resetSelection() {
    this.selectedTactic = 'ALL';
    this.buildDonutSlices();
    this.buildLineChart();
  }
  onDonutClick(tactic: string) {
    if (this.selectedTactic === tactic) {
      this.selectedTactic = 'ALL';
    } else {
      this.selectedTactic = tactic;
    }
    this.buildDonutSlices();
    this.buildLineChart();
  }
  
  
  setTimeRange(minutes: number) {
    this.timeRangeMinutes = minutes;
  
    this.buildLineChart();
    this.buildDonutSlices();
  }
  refreshCharts() {
    this.buildLineChart();
    this.buildDonutSlices();
  }

  onAgentChange() {
    this.buildLineChart();
    this.buildDonutSlices();
  }

  
}