import React, { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  Flame,
  Gauge,
  Play,
  Square,
  CheckCircle2,
  AlertTriangle,
  Zap,
  RefreshCw,
} from 'lucide-react';
import './Diagnostics.css';

interface ProbeData {
  id: 'bearing' | 'gearbox' | 'motor';
  label: string;
  sublabel: string;
  status: 'critical' | 'warning' | 'normal';
  detail: string;
  position: { top: string; left: string };
}

interface DiagnosisRow {
  id: number;
  component: string;
  type: string;
  severity: 'CRITICAL' | 'WARNING' | 'NORMAL';
  confidence: string;
  action: string;
  statusLabel: string;
  resolved?: boolean;
}

const PROBES: ProbeData[] = [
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

const INITIAL_LOGS: string[] = [
  '[14:32:01] Sampling acoustic emissions - bearing #2...',
  '[14:32:04] Fast Fourier Transform (FFT) analysis complete',
  '[14:32:08] CRITICAL: 124Hz peak resonance detected (Outer race fatigue probability: 91.2%)',
  '[14:32:12] Correlating thermal drift with vibration amplitude...',
  '[14:32:15] Generative Diagnosis: Bearing Assembly #2 wear pattern identified',
];

const INITIAL_DIAGNOSES: DiagnosisRow[] = [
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

export const Diagnostics: React.FC = () => {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(68);
  const [selectedProbe, setSelectedProbe] = useState<ProbeData>(PROBES[0]);
  const [logs, setLogs] = useState<string[]>(INITIAL_LOGS);
  const [diagnoses, setDiagnoses] = useState<DiagnosisRow[]>(INITIAL_DIAGNOSES);

  useEffect(() => {
    if (!isScanning) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsScanning(false);
          setLogs((prevLogs) => [
            ...prevLogs,
            `[${new Date().toLocaleTimeString('en-GB')}] Scan complete. 1 critical anomaly verified.`,
          ]);
          return 100;
        }
        return prev + 4;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [isScanning]);

  const handleToggleScan = () => {
    if (isScanning) {
      setIsScanning(false);
    } else {
      setProgress(0);
      setIsScanning(true);
      setLogs([
        `[${new Date().toLocaleTimeString('en-GB')}] Initializing neural scan on Rotary Turbocompressor-04...`,
        `[${new Date().toLocaleTimeString('en-GB')}] Connecting to 42/42 active sensor streams (2.4 kHz)...`,
      ]);
    }
  };

  const handleActionClick = (id: number) => {
    setDiagnoses((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              resolved: true,
              statusLabel: row.severity === 'CRITICAL' ? 'WORK ORDER SENT' : 'LOGGED',
            }
          : row
      )
    );
  };

  return (
    <div className="diag-container">
      {/* Header */}
      <header className="diag-header">
        <div>
          <h1 className="diag-title">AI Diagnostics</h1>
          <p className="diag-subtitle">AI Live Scanning &amp; Diagnostic Analysis</p>
        </div>
        <div className="diag-header-actions">
          <button
            className={`diag-btn-primary ${isScanning ? 'is-stop' : ''}`}
            onClick={handleToggleScan}
          >
            {isScanning ? (
              <>
                <Square size={15} fill="currentColor" /> Stop Scan
              </>
            ) : (
              <>
                <Play size={15} fill="currentColor" /> Run New AI Scan
              </>
            )}
          </button>
        </div>
      </header>

      {/* Progress Banner */}
      <section className="diag-scan-banner">
        <div className="diag-scan-top">
          <div>
            <div className="diag-scan-title">
              {isScanning
                ? 'AI SCAN IN PROGRESS: Analyzing Rotary Turbocompressor-04...'
                : progress === 100
                ? 'AI SCAN COMPLETE: Rotary Turbocompressor-04 Analyzed'
                : 'AI SCAN PAUSED: Rotary Turbocompressor-04'}
            </div>
            <div className="diag-scan-sub">
              Scanning Machine Sub-systems... {progress}% Complete
            </div>
          </div>

          <div className="diag-scan-badges">
            <span className="diag-processing-pill">
              <RefreshCw size={14} className={isScanning ? 'spin' : ''} />
              {isScanning ? 'Processing...' : 'Ready'}
            </span>
          </div>
        </div>

        <div className="diag-progress-track">
          <div className="diag-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="diag-scan-meta">
          Data streams: 42/42 sensors active <span>|</span> Sampling rate: 2.4 kHz{' '}
          <span>|</span> Analyzing acoustic &amp; vibration waveforms
        </div>
      </section>

      {/* Middle 2-Column Grid */}
      <section className="diag-main-grid">
        {/* Left: Interactive Structural Probe */}
        <div className="diag-card">
          <div className="diag-card-header">
            <Activity size={18} className="diag-accent-icon" />
            <span>Live Structural Waveform &amp; Anomaly Probe</span>
          </div>

          <div className="diag-machine-stage">
            {/* Wireframe SVG Placeholder (bisa diganti <img src={machineImg} />) */}
            <div className="diag-waveform-overlay">
              <Zap size={18} />
              <div className="diag-wave-bars">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span
                    key={i}
                    className={`diag-wave-bar ${isScanning ? 'animate' : ''}`}
                    style={{ animationDelay: `${i * 0.08}s` }}
                  />
                ))}
              </div>
            </div>

            <div className="diag-machine-blueprint">
              <Cpu size={96} strokeWidth={1.1} className="diag-blueprint-icon" />
              <div className="diag-blueprint-label">ROTARY TURBOCOMPRESSOR-04</div>
            </div>

            {/* Interactive Probes */}
            {PROBES.map((probe) => (
              <button
                key={probe.id}
                className={`diag-probe probe-${probe.status} ${
                  selectedProbe.id === probe.id ? 'active' : ''
                }`}
                style={{ top: probe.position.top, left: probe.position.left }}
                onClick={() => setSelectedProbe(probe)}
              >
                <span className="diag-probe-dot" />
                <div className="diag-probe-text">
                  <strong>{probe.label}</strong>
                  <small>{probe.sublabel}</small>
                </div>
              </button>
            ))}
          </div>

          <div className={`diag-probe-detail border-${selectedProbe.status}`}>
            <strong>{selectedProbe.label}:</strong> {selectedProbe.detail}
          </div>
        </div>

        {/* Right: Neural Diagnostic Feed */}
        <div className="diag-card">
          <div className="diag-card-header">
            <Gauge size={18} className="diag-accent-icon" />
            <span>Neural Diagnostic Feed (Live Stream)</span>
          </div>

          <div className="diag-feed-list">
            {logs.map((line, index) => {
              const isCritical = line.includes('CRITICAL');
              return (
                <div
                  key={index}
                  className={`diag-feed-line ${isCritical ? 'is-critical' : ''}`}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Metric Cards */}
      <section className="diag-metrics-grid">
        <div className="diag-metric-card">
          <div className="diag-metric-label">Signal Frequency Peak</div>
          <div className="diag-metric-row">
            <Activity size={24} className="color-red" />
            <div>
              <div className="diag-metric-value">124 Hz</div>
              <div className="diag-metric-note color-red">Critical Range</div>
            </div>
          </div>
        </div>

        <div className="diag-metric-card">
          <div className="diag-metric-label">Envelope Acceleration</div>
          <div className="diag-metric-row">
            <AlertTriangle size={24} className="color-amber" />
            <div>
              <div className="diag-metric-value">4.8 g RMS</div>
              <div className="diag-metric-note color-amber">High Anomaly</div>
            </div>
          </div>
        </div>

        <div className="diag-metric-card">
          <div className="diag-metric-label">Thermal Gradient</div>
          <div className="diag-metric-row">
            <Flame size={24} className="color-amber" />
            <div>
              <div className="diag-metric-value">74.2 °C</div>
              <div className="diag-metric-note color-amber">Elevated</div>
            </div>
          </div>
        </div>

        <div className="diag-metric-card">
          <div className="diag-metric-label">Failure Match Confidence</div>
          <div className="diag-metric-row">
            <CheckCircle2 size={24} className="color-teal" />
            <div>
              <div className="diag-metric-value">93.7%</div>
              <div className="diag-metric-note color-teal">XGBoost Pattern Match</div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnosis Table */}
      <section className="diag-card">
        <div className="diag-card-header">
          <span>AI Real-time Diagnosis (Drafting Recommendations...)</span>
        </div>

        <div className="diag-table-wrapper">
          <table className="diag-table">
            <thead>
              <tr>
                <th>Complex / Component</th>
                <th>Diagnosis Type</th>
                <th>Severity</th>
                <th>AI Confidence</th>
                <th>Recommended Action</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {diagnoses.map((row) => (
                <tr key={row.id}>
                  <td className="font-semibold">{row.component}</td>
                  <td>{row.type}</td>
                  <td>
                    <span className={`diag-badge badge-${row.severity.toLowerCase()}`}>
                      {row.severity}
                    </span>
                  </td>
                  <td>{row.confidence}</td>
                  <td className="diag-action-cell">{row.action}</td>
                  <td>
                    <button
                      className={`diag-status-btn status-${row.severity.toLowerCase()} ${
                        row.resolved ? 'is-resolved' : ''
                      }`}
                      onClick={() => handleActionClick(row.id)}
                      disabled={row.severity === 'NORMAL' || row.resolved}
                    >
                      {row.statusLabel}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Diagnostics;