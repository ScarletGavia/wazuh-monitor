/* 
  Mapa: Técnica -> Táctica
*/
export const MITRE_TECHNIQUE_TO_TACTIC: Record<string, string> = {
  'T1078': 'Persistence',
  'T1548.003': 'Privilege Escalation',
  'T1565.001': 'Impact',
  'T1021': 'Lateral Movement',
  'T1021.004': 'Lateral Movement',
  'T1110.001': 'Credential Access',
  'T1136': 'Persistence',
  'T1562.001': 'Defense Evasion'
};

/*
  Mapa: Técnica -> Nombre legible
*/
export const MITRE_TECHNIQUES_MAP: Record<string, string> = {
  'T1078': 'Valid Accounts',
  'T1548.003': 'Abuse Elevation Control Mechanism: Sudo',
  'T1565.001': 'Stored Data Manipulation',
  'T1021': 'Remote Services',
  'T1021.004': 'SSH',
  'T1110.001': 'Password Guessing',
  'T1136': 'Create Account',
  'T1562.001': 'Disable or Modify Tools'
};
