import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DemoModeService {
  private key = 'demoMode';

  private subject = new BehaviorSubject<boolean>(this.readInitial());
  demoMode$ = this.subject.asObservable();

  get demoMode(): boolean {
    return this.subject.value;
  }

  setDemoMode(value: boolean) {
    localStorage.setItem(this.key, String(value));
    this.subject.next(value);
  }

  toggle() {
    this.setDemoMode(!this.demoMode);
  }

  private readInitial(): boolean {
    const saved = localStorage.getItem(this.key);
    if (saved !== null) return saved === 'true';
    // por defecto: en dev, suele partir en demo si useMockAuth=true
    return environment.useMockAuth;
  }
}
