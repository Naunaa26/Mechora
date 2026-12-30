// 1. Definisi Tipe Data (Schema)
export interface MachineDiagnostic {
  machineId: string;
  machineName: string;
  temperature: number;
  rpm: number;
  vibration: number;
  frequencyPeak: number;
  confidence: number;
  status: 'NORMAL' | 'WARNING' | 'CRITICAL';
  scannedAt: string;
}

export interface WorkOrder {
  id: string;
  asset: string;
  issue: string;
  technician: string;
  priority: 'CRITICAL' | 'HIGH' | 'ROUTINE';
  dueDate: string;
  status: 'IN PROGRESS' | 'SCHEDULED' | 'COMPLETED';
}

export interface ProbeData {
  id: 'bearing' | 'gearbox' | 'motor';
  label: string;
  sublabel: string;
  status: 'critical' | 'warning' | 'normal';
  detail: string;
  position: { top: string; left: string };
}

export interface DiagnosisRow {
  id: number;
  component: string;
  type: string;
  severity: 'CRITICAL' | 'WARNING' | 'NORMAL';
  confidence: string;
  action: string;
  statusLabel: string;
  resolved?: boolean;
}

// 2. Data Dummy untuk halaman AI Diagnostics (Ringkasan Mesin)
export const MOCK_DIAGNOSTICS: MachineDiagnostic[] = [
  {
    machineId: 'TURBO-04',
    machineName: 'Rotary Turbocompressor-04',
    temperature: 74.2,
    rpm: 2950,
    vibration: 4.8,
    frequencyPeak: 124,
    confidence: 93.7,
    status: 'CRITICAL',
    scannedAt: '2026-12-30T19:00:00Z',
  },
  {
    machineId: 'PUMP-02',
    machineName: 'Pump Unit-02',
    temperature: 68.5,
    rpm: 2650,
    vibration: 3.1,
    frequencyPeak: 82,
    confidence: 76.4,
    status: 'WARNING',
    scannedAt: '2026-12-30T19:01:00Z',
  },
  {
    machineId: 'FAN-01',
    machineName: 'Motor Cooling Fan #1',
    temperature: 42.1,
    rpm: 1800,
    vibration: 0.9,
    frequencyPeak: 30,
    confidence: 98.9,
    status: 'NORMAL',
    scannedAt: '2026-12-30T19:02:00Z',
  },
];

// 3. Data Dummy untuk halaman Maintenance
export const MOCK_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-2026-084',
    asset: 'Rotary Turbocompressor-04',
    issue: 'Main Shaft Bearing Assembly #2 Replacement',
    technician: 'M. Vance',
    priority: 'CRITICAL',
    dueDate: 'Dec 31, 2026',
    status: 'IN PROGRESS',
  },
  {
    id: 'WO-2026-085',
    asset: 'Pump Unit-02',
    issue: 'Hydraulic Seal Leak & Pressure Calibration',
    technician: 'S. Lin',
    priority: 'HIGH',
    dueDate: 'Jan 01, 2027',
    status: 'SCHEDULED',
  },
  {
    id: 'WO-2026-086',
    asset: 'Motor Cooling Fan #1',
    issue: 'Dust Extraction & Grill Mesh Cleaning',
    technician: 'T. Miller',
    priority: 'ROUTINE',
    dueDate: 'Jan 03, 2027',
    status: 'SCHEDULED',
  },
  {
    id: 'WO-2026-083',
    asset: 'Air Compressor-03',
    issue: 'Standard Lubricant Top-Up & Filter Swap',
    technician: 'K. Patel',
    priority: 'ROUTINE',
    dueDate: 'Dec 29, 2026',
    status: 'COMPLETED',
  },
];

// 4. Data Dummy tambahan untuk komponen di halaman AI Diagnostics
export const MOCK_PROBES: ProbeData[] = [
  {
    id: 'bearing',
    label: 'Probe #1: Main Shaft Bearing',
    sublabel: 'Analyzing Spectral Frequency (Anomalous Waveform Detected)',
    status: 'critical',
    detail:
      'High-frequency vibration spike (124 Hz) detected on Bearing Assembly #2. Outer race fatigue probability: 91.2%. Immediate inspection recommended.',
    position: { top: '20%', left: '54%' },
  },
  {
    id: 'gearbox',
    label: 'Probe #2: Gearbox Output',
    sublabel: 'Normal (0.04 mm/s)',
    status: 'warning',
    detail:
      'Minor angular misalignment observed under peak load. Vibration remains within operational threshold, monitor during next scheduled shift.',
    position: { top: '52%', left: '62%' },
  },
  {
    id: 'motor',
    label: 'Probe #3: Motor Housing',
    sublabel: 'Stable (42.1°C)',
    status: 'normal',
    detail:
      'Thermal gradient and acoustic emissions are completely stable. Cooling fan efficiency is at 98%.',
    position: { top: '76%', left: '46%' },
  },
];

export const MOCK_DIAGNOSTIC_LOGS: string[] = [
  '[14:32:01] Sampling acoustic emissions - bearing #2...',
  '[14:32:04] Fast Fourier Transform (FFT) analysis complete',
  '[14:32:08] CRITICAL: 124Hz peak resonance detected (Outer race fatigue probability: 91.2%)',
  '[14:32:12] Correlating thermal drift with vibration amplitude...',
  '[14:32:15] Generative Diagnosis: Bearing Assembly #2 wear pattern identified',
];

export const MOCK_DIAGNOSIS_ROWS: DiagnosisRow[] = [
  {
    id: 1,
    component: 'Main Shaft Bearing Assembly #2',
    type: 'Bearing Fatigue & Outer Race Spalling',
    severity: 'CRITICAL',
    confidence: '93.7% Match',
    action: 'Immediate bearing inspection, grease check, schedule replacement',
    statusLabel: 'ANOMALY DETECTED - WORK ORDER DRAFTED',
  },
  {
    id: 2,
    component: 'Gearbox Drive Output',
    type: 'Slight Angular Misalignment',
    severity: 'WARNING',
    confidence: '76.4% Match',
    action: 'Re-align during next scheduled downtime',
    statusLabel: 'MONITORING',
  },
  {
    id: 3,
    component: 'Turbine Rotor Blade',
    type: 'Aerodynamic Balance Within Spec',
    severity: 'NORMAL',
    confidence: '98.9% Confidence',
    action: 'No action required',
    statusLabel: 'OPTIMAL',
  },
];