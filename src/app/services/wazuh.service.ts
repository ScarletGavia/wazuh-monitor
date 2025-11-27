import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WazuhService {
  private backend = 'http://localhost:3000';  // tu backend real

  constructor(private http: HttpClient) {}

  getServers() {
    return this.http.get<any[]>(`${this.backend}/servers`);
  }

  restartServer(id: string) {
    return this.http.post(`${this.backend}/servers/restart`, { id });
  }
}
