import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface MitreTechnique {
  key: string;
  doc_count: number;
}

@Injectable({ providedIn: 'root' })
export class MitreService {
  
  //private api = 'http://10.46.183.59:3000/api/wazuh/mitre';
  private api = 'http://146.83.102.23:3000/api/mitre';

  constructor(private http: HttpClient) {}

  getMitre() {
    return this.http.get<{ data: MitreTechnique[] }>(this.api);
  }
}

