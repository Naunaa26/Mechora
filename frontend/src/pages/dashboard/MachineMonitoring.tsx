import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity, AlertCircle, AlertTriangle, ArrowUpRight, Box, BrainCircuit,
  CheckCircle2, ChevronRight, Cpu, Database, Fan, Gauge, Layers3, MapPin,
  Maximize, Minimize, RefreshCw, Search, Thermometer, Upload, Waves, X,
} from 'lucide-react'
import {
  AreaChart, Area, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { demoMachines, readImportedMachines } from '../../services/machineData'
import type { SensorFocus, ViewMode } from './MonitoringScene'
import './MachineMonitoring.css'

const MonitoringScene = lazy(() => import('./MonitoringScene'))

type Machine = (typeof demoMachines)[number]
type MachineStatus = Machine['status']

const colors: Record<MachineStatus, string> = {
  Normal: '#42e6af',
  Warning: '#ffc15d',
  Critical: '#ff647f',
}
const priorities: Record<MachineStatus, number> = { Critical: 0, Warning: 1, Normal: 2 }
const modes = [
  { id: 'assembly', label: 'Assembly', icon: Box },
  { id: 'exploded', label: 'Exploded', icon: Layers3 },
  { id: 'heat', label: 'Heat tint', icon: Thermometer },
] as const

function readSnapshot() {
  try {
    return readImportedMachines()
  } catch {
    return null
  }
}

function formatNumber(value: number, digits = 0) {
  return value.toLocaleString('en-US', { maximumFractionDigits: digits })
}

function Status({ status }: { status: MachineStatus }) {
  return <span className={`mmx-status mmx-status-${status.toLowerCase()}`}><i />{status}</span>
}

function MachineIcon({ machine }: { machine: Machine }) {
  return /fan|blower/i.test(machine.name) ? <Fan size={21} /> : <Cpu size={21} />
}

function MachineMonitoring() {
  const [imported, setImported] = useState(readSnapshot)
  const machines = imported ?? demoMachines
  const isSample = imported === null || imported === undefined
  const [selectedId, setSelectedId] = useState(() => machines.find((machine) => machine.status === 'Critical')?.id ?? machines[0]?.id ?? '')
  const [filter, setFilter] = useState<MachineStatus | 'All'>('All')
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<ViewMode>('assembly')
  const [focus, setFocus] = useState<SensorFocus>('temperature')
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState('')
  const [reduced, setReduced] = useState(false)
  const viewerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const refresh = () => setImported(readSnapshot())
    window.addEventListener('focus', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === viewerRef.current)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  const selected = machines.find((machine) => machine.id === selectedId)
    ?? machines.find((machine) => machine.status === 'Critical')
    ?? machines[0]
  const counts = {
    Normal: machines.filter((machine) => machine.status === 'Normal').length,
    Warning: machines.filter((machine) => machine.status === 'Warning').length,
    Critical: machines.filter((machine) => machine.status === 'Critical').length,
  }
  const visibleMachines = machines
    .filter((machine) =>
      (filter === 'All' || machine.status === filter) &&
      `${machine.name} ${machine.id} ${machine.location}`.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => priorities[a.status] - priorities[b.status] || a.name.localeCompare(b.name))

  async function toggleFullscreen() {
    const element = viewerRef.current
    if (!element) return
    setFullscreenError('')
    try {
      if (document.fullscreenElement === element) {
        await document.exitFullscreen()
      } else if (element.requestFullscreen) {
        await element.requestFullscreen()
      } else {
        setFullscreenError('Fullscreen is not supported in this browser.')
      }
    } catch {
      setFullscreenError('Fullscreen is unavailable. You can still use the 3D controls.')
    }
  }

  const stats = [
    { id: 'All', label: 'All assets', value: machines.length, icon: Cpu, color: '#63dcd8' },
    { id: 'Normal', label: 'Normal', value: counts.Normal, icon: CheckCircle2, color: colors.Normal },
    { id: 'Warning', label: 'Warning', value: counts.Warning, icon: AlertTriangle, color: colors.Warning },
    { id: 'Critical', label: 'Critical', value: counts.Critical, icon: AlertCircle, color: colors.Critical },
  ] as const

  const sensors = selected ? [
    { id: 'temperature', label: 'Temperature', value: formatNumber(selected.temperature, 1), numericValue: selected.temperature, unit: '°C', icon: Thermometer, color: '#ff9b64', description: 'Temperature value from the selected dataset.' },
    { id: 'rpm', label: 'Rotation speed', value: formatNumber(selected.rpm), numericValue: selected.rpm, unit: 'RPM', icon: Gauge, color: '#66eae0', description: 'Rotational speed value from the selected dataset.' },
    { id: 'vibration', label: 'Vibration velocity', value: formatNumber(selected.vibration, 2), numericValue: selected.vibration, unit: 'mm/s', icon: Waves, color: '#a6a8ff', description: 'Vibration velocity value from the selected dataset.' },
  ] as const : []
  const currentSensor = sensors.find((sensor) => sensor.id === focus) ?? sensors[0]
  const rpmCeiling = selected ? Math.max(1000, Math.ceil(selected.rpm / 1000) * 1000) : 1000
  const rpmAngle = selected ? Math.max(0, Math.min(270, selected.rpm / rpmCeiling * 270)) : 0

  const sampleTrend = selected && isSample
    ? [0.78, 0.82, 0.79, 0.89, 0.86, 0.93, 0.9, 1].map((factor, index) => ({
        moment: `S${index + 1}`,
        temperature: Number((selected.temperature * factor).toFixed(1)),
        vibration: Number((selected.vibration * (index === 7 ? 1 : 0.65 + factor * 0.25)).toFixed(2)),
      }))
    : []

  const chartStyle = { background: '#102030', border: '1px solid #2d455a', borderRadius: 10, fontSize: 12, color: '#edf6ff' }

  return (
    <main className="mmx">
      <header className="mmx-header">
        <div>
          <div className="mmx-kicker"><Activity size={15} /> ASSET CONDITION MONITORING</div>
          <h1>Machine Monitoring<span>.</span></h1>
          <p>Inspect industrial assets, visualize sensor readings and prioritize review.</p>
        </div>
        <div className="mmx-header-actions">
          <span className="mmx-source"><Database size={15} /> {isSample ? 'Sample dataset' : 'Imported snapshot'}</span>
          <button type="button" className="mmx-icon-button" aria-label="Reload dataset from browser storage" title="Reload dataset" onClick={() => setImported(readSnapshot())}><RefreshCw size={18} /></button>
          <Link className="mmx-button mmx-primary" to="/dashboard/import"><Upload size={17} /> Import data</Link>
        </div>
      </header>

      <section className="mmx-stats" aria-label="Asset status filter">
        {stats.map(({ id, label, value, icon: Icon, color }, index) => (
          <button key={id} type="button" className={`mmx-stat ${filter === id ? 'mmx-stat-active' : ''}`} style={{ '--accent': color, '--delay': `${index * 65}ms` } as CSSProperties} onClick={() => setFilter(id)} aria-pressed={filter === id}>
            <span className="mmx-stat-icon"><Icon size={23} /></span>
            <span><small>{label}</small><strong>{String(value).padStart(2, '0')}</strong></span>
            <ChevronRight className="mmx-stat-chevron" size={16} />
            <i style={{ width: `${machines.length ? value / machines.length * 100 : 0}%` }} />
          </button>
        ))}
      </section>

      {counts.Critical > 0 && (
        <div className="mmx-critical-banner">
          <div className="mmx-critical-icon"><AlertCircle size={22} /></div>
          <div><strong>{counts.Critical} {counts.Critical === 1 ? 'asset' : 'assets'} flagged critical</strong><p>Review the reported conditions and validate findings before maintenance.</p></div>
          <button type="button" className="mmx-alert-link" onClick={() => { setFilter('Critical'); setQuery(''); setSelectedId(machines.find((machine) => machine.status === 'Critical')?.id ?? '') }}>Inspect critical <ChevronRight size={16} /></button>
        </div>
      )}

      <div className="mmx-workspace">
        <section className="mmx-panel mmx-assets">
          <div className="mmx-section-heading">
            <div><h2>Asset directory</h2><p>{visibleMachines.length} of {machines.length} assets</p></div>
            <span className="mmx-panel-icon"><Cpu size={20} /></span>
          </div>
          <label className="mmx-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search assets" aria-label="Search machine assets" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</label>
          <div className="mmx-filters">
            {(['All', 'Normal', 'Warning', 'Critical'] as const).map((status) => <button key={status} type="button" onClick={() => setFilter(status)} aria-pressed={filter === status} className={filter === status ? 'mmx-filter-active' : ''}>{status}</button>)}
          </div>
          <div className="mmx-asset-list">
            {visibleMachines.length === 0 ? <div className="mmx-empty"><Search size={25} /><strong>No matching assets</strong><p>Change the search or status filter.</p><button type="button" onClick={() => { setQuery(''); setFilter('All') }}>Clear filters</button></div> : visibleMachines.map((machine) => (
              <button key={machine.id} type="button" className={`mmx-asset ${selected?.id === machine.id ? 'mmx-asset-active' : ''}`} onClick={() => setSelectedId(machine.id)} aria-pressed={selected?.id === machine.id} style={{ '--state': colors[machine.status] } as CSSProperties}>
                <span className="mmx-asset-icon"><MachineIcon machine={machine} /></span>
                <span className="mmx-asset-info"><strong>{machine.name}</strong><small>{machine.id}</small><span className="mmx-asset-location"><MapPin size={11} />{machine.location}</span></span>
                <span className="mmx-asset-end"><i title={machine.status} /><span className="mmx-sr-only">{machine.status}</span><ChevronRight size={14} /></span>
              </button>
            ))}
          </div>
        </section>

        {selected ? (
          <section className="mmx-panel mmx-visual-panel">
            <div className="mmx-section-heading mmx-visual-heading"><div><div className="mmx-machine-id"><span>{selected.id}</span><Status status={selected.status} /></div><h2>{selected.name}</h2><p><MapPin size={13} /> {selected.location}</p></div><span className="mmx-panel-icon"><Box size={22} /></span></div>
            <div className="mmx-viewer" ref={viewerRef} style={{ '--state': colors[selected.status] } as CSSProperties}>
              <div className="mmx-viewer-toolbar">
                <div className="mmx-modes" aria-label="3D view mode">
                  {modes.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-pressed={mode === id} className={mode === id ? 'mmx-mode-active' : ''} onClick={() => setMode(id)}><Icon size={15} /><span>{label}</span></button>)}
                </div>
                <button type="button" className="mmx-fullscreen" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : 'Open fullscreen'} title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}>{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</button>
              </div>
              <div className="mmx-model-stage">
                <Suspense fallback={<div className="mmx-webgl-fallback"><Box size={42} /><strong>Loading 3D visualization…</strong></div>}>
                  <MonitoringScene id={selected.id} color={colors[selected.status]} name={selected.name} temperature={selected.temperature} mode={mode} focus={focus} onFocus={setFocus} />
                </Suspense>
                <div className="mmx-view-corners" aria-hidden="true"><i /><i /><i /><i /></div>
                <div className="mmx-view-scan" aria-hidden="true" />
                <div className="mmx-stage-label"><span><Box size={13} /> Schematic model</span><small>{mode === 'exploded' ? 'Separated assemblies' : mode === 'heat' ? 'Overall sensor-based color' : 'Assembled view'}</small></div>
                {mode === 'heat' && <div className="mmx-heat-legend"><div><span>0°C</span><strong>{formatNumber(selected.temperature, 1)}°C</strong><span>100°C</span></div><i /><small>Illustrative tint, not a thermal image</small></div>}
              </div>
              {fullscreenError && <p className="mmx-fullscreen-error" role="status">{fullscreenError}</p>}
            </div>
            <div className="mmx-view-note"><span><i /> Select a sensor hotspot to inspect its value.</span><span>Illustrative geometry</span></div>
          </section>
        ) : (
          <section className="mmx-panel mmx-empty"><Box size={36} /><strong>No machine data available</strong><p>Import a dataset to explore machine readings.</p><Link to="/dashboard/import" className="mmx-button mmx-primary">Import data</Link></section>
        )}

        {selected && currentSensor && (
          <section className="mmx-panel mmx-inspector">
            <div className="mmx-section-heading"><div><h2>Sensor inspector</h2><p>{isSample ? 'Sample readings' : 'Imported readings'}</p></div><span className="mmx-panel-icon"><Activity size={20} /></span></div>
            <div className="mmx-sensor-buttons">
              {sensors.map(({ id, label, value, unit, icon: Icon, color }) => (
                <button key={id} type="button" className={`mmx-sensor ${focus === id ? 'mmx-sensor-active' : ''}`} style={{ '--sensor': color } as CSSProperties} onClick={() => setFocus(id)} aria-pressed={focus === id}>
                  <span className="mmx-sensor-icon"><Icon size={20} /></span>
                  <span><small>{label}</small><strong>{value} <em>{unit}</em></strong></span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
            <div className="mmx-sensor-detail" style={{ '--sensor': currentSensor.color } as CSSProperties}>
              <span className="mmx-sensor-detail-label"><currentSensor.icon size={15} /> SELECTED SENSOR</span>
              <strong>{currentSensor.value} <small>{currentSensor.unit}</small></strong>
              <p>{currentSensor.description}</p>
              {focus === 'rpm' ? <div className="mmx-rpm-detail">
                <div className="mmx-gauge" role="img" aria-label={`${selected.rpm} RPM on a display scale from 0 to ${rpmCeiling} RPM`} style={{ '--angle': `${rpmAngle}deg` } as CSSProperties}><span><Gauge size={28} /></span></div>
                <div className="mmx-gauge-scale"><span>0</span><span>{formatNumber(rpmCeiling)} RPM</span></div>
                <small>Display scale, not a rated speed limit.</small>
              </div> : <div className={`mmx-sensor-symbol mmx-symbol-${focus}`} aria-hidden="true">{focus === 'temperature' ? <Thermometer size={39} /> : <Waves size={44} />}<i /><i /><i /></div>}
            </div>
            <div className={`mmx-condition mmx-condition-${selected.status.toLowerCase()}`}>
              {selected.status === 'Critical' ? <AlertCircle size={20} /> : selected.status === 'Warning' ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
              <div><strong>{selected.status === 'Normal' ? 'Normal in dataset' : selected.status === 'Warning' ? 'Warning in dataset' : 'Critical in dataset'}</strong><p>Condition supplied by the selected dataset.</p></div>
            </div>
            <Link className="mmx-button mmx-primary mmx-diagnostics" to="/dashboard/diagnostics"><BrainCircuit size={18} /> Open AI diagnostics <ArrowUpRight size={16} /></Link>
          </section>
        )}
      </div>

      {selected && (
        <section className="mmx-telemetry">
          <div className="mmx-telemetry-heading"><div><h2>Sensor telemetry</h2><p>{selected.name} · {selected.id}</p></div><span className="mmx-source"><Activity size={15} /> {isSample ? 'Illustrative trends' : 'Snapshot only'}</span></div>
          {isSample ? (
            <div className="mmx-telemetry-grid">
              <section className="mmx-panel mmx-chart-panel">
                <div className="mmx-section-heading"><div><h2>Temperature trend</h2><p>Generated example · Not recorded history</p></div><span className="mmx-panel-icon mmx-orange"><Thermometer size={22} /></span></div>
                <div className="mmx-chart-number"><strong>{formatNumber(selected.temperature, 1)}</strong><span>°C</span></div>
                <div className="mmx-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sampleTrend} margin={{ top: 12, left: -17, right: 8, bottom: 0 }}>
                      <defs><linearGradient id="mmxTempGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ff9b64" stopOpacity={0.35} /><stop offset="100%" stopColor="#ff9b64" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid stroke="#a9bdce18" vertical={false} strokeDasharray="4 4" />
                      <XAxis dataKey="moment" tick={{ fill: '#93aabd', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis unit="°" tick={{ fill: '#93aabd', fontSize: 11 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                      <Tooltip contentStyle={chartStyle} />
                      <Area type="monotone" name="Illustrative temperature (°C)" dataKey="temperature" stroke="#ff9b64" strokeWidth={2.4} fill="url(#mmxTempGradient)" isAnimationActive={!reduced} animationDuration={850} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
              <section className="mmx-panel mmx-chart-panel">
                <div className="mmx-section-heading"><div><h2>Vibration trend</h2><p>Generated example · Not a recorded waveform</p></div><span className="mmx-panel-icon mmx-purple"><Waves size={22} /></span></div>
                <div className="mmx-chart-number"><strong>{formatNumber(selected.vibration, 2)}</strong><span>mm/s</span></div>
                <div className="mmx-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sampleTrend} margin={{ top: 12, left: -17, right: 8, bottom: 0 }}>
                      <defs><linearGradient id="mmxVibGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a6a8ff" stopOpacity={0.35} /><stop offset="100%" stopColor="#a6a8ff" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid stroke="#a9bdce18" vertical={false} strokeDasharray="4 4" />
                      <XAxis dataKey="moment" tick={{ fill: '#93aabd', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#93aabd', fontSize: 11 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                      <Tooltip contentStyle={chartStyle} />
                      <Area type="monotone" name="Illustrative vibration (mm/s)" dataKey="vibration" stroke="#a6a8ff" strokeWidth={2.4} fill="url(#mmxVibGradient)" isAnimationActive={!reduced} animationDuration={850} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
              <section className="mmx-panel mmx-chart-panel mmx-speed-panel">
                <div className="mmx-section-heading"><div><h2>Rotation speed</h2><p>Selected sample reading</p></div><span className="mmx-panel-icon"><Gauge size={22} /></span></div>
                <div className="mmx-gauge mmx-gauge-large" role="img" aria-label={`${selected.rpm} RPM, display scale 0 to ${rpmCeiling}`} style={{ '--angle': `${rpmAngle}deg` } as CSSProperties}><span><strong>{formatNumber(selected.rpm)}</strong><small>RPM</small></span></div>
                <div className="mmx-gauge-scale"><span>0</span><span>{formatNumber(rpmCeiling)} RPM</span></div>
                <p className="mmx-speed-note">Display scale only; not an equipment safety limit.</p>
              </section>
            </div>
          ) : (
            <div className="mmx-panel mmx-snapshot">
              {sensors.map(({ id, label, numericValue, unit, icon: Icon, color }) => <div key={id} style={{ '--sensor': color } as CSSProperties}><Icon size={23} /><span>{label}</span><strong>{formatNumber(numericValue, 2)} <small>{unit}</small></strong></div>)}
              <p>The imported dataset contains current readings only. Historical series will appear when timestamped data is available.</p>
            </div>
          )}
        </section>
      )}
    </main>
  )
}

export default MachineMonitoring
