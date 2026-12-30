import { lazy, Suspense, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity, AlertCircle, AlertTriangle, ArrowUpRight, BrainCircuit,
  CheckCircle2, Cpu, Gauge, Thermometer, Box, Layers,
  Search, Upload, ChevronRight, Radio, Wrench,
} from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, PieChart, Pie, Cell,
} from 'recharts'
import './Dashboard.css'

const MachineScene = lazy(() => import('./MachineScene'))

type MachineStatus = 'Normal' | 'Warning' | 'Critical'

const machines: {
  id: string
  name: string
  temperature: number
  rpm: number
  vibration: number
  status: MachineStatus
}[] = [
  {
    id: 'MTR-001',
    name: 'Main Motor',
    temperature: 62,
    rpm: 1450,
    vibration: 1.8,
    status: 'Normal',
  },
  {
    id: 'PMP-002',
    name: 'Hydraulic Pump',
    temperature: 92,
    rpm: 2800,
    vibration: 5.2,
    status: 'Critical',
  },
  {
    id: 'CMP-003',
    name: 'Air Compressor',
    temperature: 74,
    rpm: 2200,
    vibration: 3.4,
    status: 'Warning',
  },
  {
    id: 'CNV-004',
    name: 'Conveyor Motor',
    temperature: 58,
    rpm: 1200,
    vibration: 1.5,
    status: 'Normal',
  },
  {
    id: 'FAN-005',
    name: 'Cooling Fan',
    temperature: 48,
    rpm: 1500,
    vibration: 1.2,
    status: 'Normal',
  },
  {
    id: 'MTR-006',
    name: 'Secondary Motor',
    temperature: 76,
    rpm: 1450,
    vibration: 3.1,
    status: 'Warning',
  },
  {
    id: 'PMP-007',
    name: 'Water Pump',
    temperature: 55,
    rpm: 1800,
    vibration: 1.7,
    status: 'Normal',
  },
  {
    id: 'CMP-008',
    name: 'Gas Compressor',
    temperature: 81,
    rpm: 2400,
    vibration: 3.8,
    status: 'Warning',
  },
  {
    id: 'MTR-009',
    name: 'Drive Motor',
    temperature: 60,
    rpm: 1450,
    vibration: 1.6,
    status: 'Normal',
  },
  {
    id: 'FAN-010',
    name: 'Exhaust Fan',
    temperature: 50,
    rpm: 1600,
    vibration: 1.3,
    status: 'Normal',
  },
  {
    id: 'PMP-011',
    name: 'Circulation Pump',
    temperature: 57,
    rpm: 1800,
    vibration: 1.9,
    status: 'Normal',
  },
  {
    id: 'MTR-012',
    name: 'Auxiliary Motor',
    temperature: 59,
    rpm: 1400,
    vibration: 1.5,
    status: 'Normal',
  },
]

const temperatureData = [
  { time: '08:00', motor: 48, pump: 65 },
  { time: '09:00', motor: 50, pump: 69 },
  { time: '10:00', motor: 52, pump: 73 },
  { time: '11:00', motor: 55, pump: 78 },
  { time: '12:00', motor: 54, pump: 81 },
  { time: '13:00', motor: 58, pump: 86 },
  { time: '14:00', motor: 62, pump: 92 },
]

const colors: Record<MachineStatus, string> = {
  Normal: '#36e9ae',
  Warning: '#ffc25c',
  Critical: '#ff667e',
}

function Dashboard() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('PMP-002')
  const selected = machines.find((machine) => machine.id === selectedId) ?? machines[0]
  const groups = (['Normal', 'Warning', 'Critical'] as const).map((name) => ({
    name,
    value: machines.filter((machine) => machine.status === name).length,
    color: colors[name],
  }))
  const criticalCount = groups[2].value
  const normalPercent = Math.round(groups[0].value / machines.length * 100)
  const statistics = [
    { label: 'Total machines', value: machines.length, icon: Cpu, color: 'cyan', description: 'Assets in inventory' },
    { label: 'Normal', value: groups[0].value, icon: CheckCircle2, color: 'green', description: 'Within sample limits' },
    { label: 'Warning', value: groups[1].value, icon: AlertTriangle, color: 'yellow', description: 'Requires review' },
    { label: 'Critical', value: criticalCount, icon: AlertCircle, color: 'red', description: 'Priority review' },
  ]
  const filteredMachines = machines.filter((machine) =>
    (filter === 'All' || machine.status === filter) &&
    `${machine.name} ${machine.id}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  const sensors = [
    { label: 'Temperature', value: selected.temperature, unit: '°C', icon: Thermometer },
    { label: 'Rotation speed', value: selected.rpm.toLocaleString('en-US'), unit: 'RPM', icon: Gauge },
    { label: 'Vibration', value: selected.vibration.toFixed(1), unit: 'mm/s', icon: Activity },
  ]
  const tooltipStyle = { background: '#111e2c', border: '1px solid #2a3c4e', borderRadius: '12px', color: '#edf5ff' }
  const statusColor = colors[selected.status]

  return (
    <main className="dashboard-overview mc3">
      <header className="mc3-header">
        <div>
          <div className="mc3-kicker"><Layers size={15} /> OPERATIONS CENTER</div>
          <h1>Machine intelligence<span>.</span></h1>
          <p>Monitor your assets, inspect sensor conditions and prioritize maintenance.</p>
        </div>
        <div className="mc3-header-actions">
          <span className="mc3-source"><Radio size={14} /> Sample dataset</span>
          <Link className="mc3-button mc3-primary" to="/dashboard/import"><Upload size={17} /> Import data</Link>
        </div>
      </header>

      <section className="mc3-stats" aria-label="Machine statistics">
        {statistics.map(({ label, value, icon: Icon, color, description }, index) => (
          <button
            type="button"
            key={label}
            className={`mc3-stat mc3-${color} ${filter === (index === 0 ? 'All' : label) ? 'mc3-stat-active' : ''}`}
            style={{ animationDelay: `${index * 80}ms` }}
            onClick={() => setFilter(index === 0 ? 'All' : label)}
            aria-pressed={filter === (index === 0 ? 'All' : label)}
          >
            <div className="mc3-stat-top"><span>{label}</span><span className="mc3-icon"><Icon size={21} /></span></div>
            <strong>{String(value).padStart(2, '0')}</strong>
            <small>{description}</small>
            <span className="mc3-meter"><i style={{ width: `${value / machines.length * 100}%` }} /></span>
          </button>
        ))}
      </section>

      <section className="mc3-panel mc3-twin">
        <div className="mc3-panel-head">
          <div>
            <div className="mc3-kicker"><Box size={15} /> ASSET VISUALIZATION</div>
            <h2>Interactive machine explorer</h2>
          </div>
          <select className="mc3-select" aria-label="Select machine to inspect" value={selectedId} onChange={(event) => setSelectedId(event.target.value)}>
            {machines.map((machine) => <option key={machine.id} value={machine.id}>{machine.id} · {machine.name}</option>)}
          </select>
        </div>
        <div className="mc3-twin-grid">
          <div className="mc3-viewer" style={{ '--machine-color': statusColor } as CSSProperties}>
            <Suspense fallback={<div className="mc3-webgl-fallback"><Box size={36} /><span>Loading 3D model…</span></div>}>
              <MachineScene id={selected.id} color={statusColor} name={selected.name} />
            </Suspense>
            <div className="mc3-view-label"><span className="mc3-model-tag"><Box size={13} /> 3D schematic</span><span>{selected.id}</span></div>
            <div className="mc3-view-target" aria-hidden="true"><span /><span /><span /><span /></div>
            <div className="mc3-scan" aria-hidden="true" />
          </div>
          <aside className="mc3-inspector" aria-label="Selected machine readings">
            <div className="mc3-inspector-head">
              <span className="mc3-id">{selected.id}</span>
              <span className={`mc3-status mc3-status-${selected.status.toLowerCase()}`}><i />{selected.status}</span>
            </div>
            <h3>{selected.name}</h3>
            <p>Sample sensor readings</p>
            <div className="mc3-sensors">
              {sensors.map(({ label, icon: Icon, value, unit }) => (
                <div className="mc3-sensor" key={label}>
                  <span className="mc3-sensor-icon"><Icon size={20} /></span>
                  <div><span>{label}</span><strong>{value} <small>{unit}</small></strong></div>
                </div>
              ))}
            </div>
            {selected.status === 'Critical' && <div className="mc3-alert"><AlertCircle size={18} /> Critical sample reading. Review diagnostics before taking action.</div>}
            {selected.status === 'Warning' && <div className="mc3-alert mc3-alert-warning"><AlertTriangle size={18} /> Sample machine flagged for inspection.</div>}
            <Link className="mc3-button mc3-primary mc3-inspect-link" to="/dashboard/diagnostics"><BrainCircuit size={18} /> Open diagnostics <ArrowUpRight size={16} /></Link>
          </aside>
        </div>
      </section>

      <div className="mc3-charts">
        <section className="mc3-panel mc3-trend-panel">
          <div className="mc3-panel-head">
            <div><h2>Temperature trends</h2><p>Sample data · Main motor &amp; hydraulic pump</p></div>
            <span className="mc3-panel-icon"><Thermometer size={21} /></span>
          </div>
          <div className="mc3-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={temperatureData} margin={{ top: 12, right: 8, bottom: 0, left: -14 }}>
                <defs>
                  <linearGradient id="mc3Motor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00d4c8" stopOpacity={0.3} /><stop offset="100%" stopColor="#00d4c8" stopOpacity={0} /></linearGradient>
                  <linearGradient id="mc3Pump" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffc25c" stopOpacity={0.22} /><stop offset="100%" stopColor="#ffc25c" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff10" vertical={false} strokeDasharray="4 5" />
                <XAxis dataKey="time" tick={{ fill: '#9aabba', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={16} />
                <YAxis unit="°" tick={{ fill: '#9aabba', fontSize: 11 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#edf5ff' }} />
                <Area type="monotone" dataKey="motor" name="Main Motor" stroke="#00d4c8" fill="url(#mc3Motor)" strokeWidth={2.5} dot={false} animationDuration={900} />
                <Area type="monotone" dataKey="pump" name="Hydraulic Pump" stroke="#ffc25c" fill="url(#mc3Pump)" strokeWidth={2.5} dot={false} animationDuration={1100} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mc3-legend"><span><i style={{ background: '#00d4c8' }} /> Main Motor</span><span><i style={{ background: '#ffc25c' }} /> Hydraulic Pump</span></div>
        </section>

        <section className="mc3-panel mc3-health">
          <div className="mc3-panel-head"><div><h2>Fleet health</h2><p>Machine status distribution</p></div><span className="mc3-panel-icon"><Activity size={21} /></span></div>
          <div className="mc3-donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={groups} dataKey="value" nameKey="name" innerRadius="70%" outerRadius="94%" paddingAngle={4} stroke="none" animationDuration={1000}>
                {groups.map((group) => <Cell key={group.name} fill={group.color} />)}
              </Pie><Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#edf5ff' }} /></PieChart>
            </ResponsiveContainer>
            <div className="mc3-donut-label"><strong>{normalPercent}%</strong><span>Normal assets</span></div>
          </div>
          <div className="mc3-health-list">
            {groups.map((group) => <div key={group.name}><span><i style={{ background: group.color }} />{group.name}</span><strong>{group.value}</strong><small>{(group.value / machines.length * 100).toFixed(1)}%</small></div>)}
          </div>
        </section>
      </div>

      <div className="mc3-bottom">
        <section className="mc3-panel mc3-table-panel">
          <div className="mc3-panel-head"><div><h2>Machine inventory</h2><p>{filteredMachines.length} of {machines.length} assets · Sample data</p></div><Link className="mc3-text-link" to="/dashboard/machines">View all <ArrowUpRight size={15} /></Link></div>
          <div className="mc3-table-tools">
            <label className="mc3-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search asset name or ID" aria-label="Search machines" /></label>
            <select className="mc3-select" aria-label="Filter machine status" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="All">All statuses</option>{groups.map((group) => <option key={group.name}>{group.name}</option>)}</select>
          </div>
          <div className="mc3-table-wrap">
            <table className="mc3-table">
              <thead><tr><th scope="col">Machine</th><th scope="col">Temp.</th><th scope="col">RPM</th><th scope="col">Vibration</th><th scope="col">Status</th><th scope="col"><span className="mc3-sr-only">Inspect</span></th></tr></thead>
              <tbody>
                {filteredMachines.map((machine) => (
                  <tr key={machine.id} className={selectedId === machine.id ? 'mc3-selected-row' : ''}>
                    <td><strong>{machine.name}</strong><small>{machine.id}</small></td>
                    <td>{machine.temperature}°C</td><td>{machine.rpm.toLocaleString('en-US')}</td><td>{machine.vibration} mm/s</td>
                    <td><span className={`mc3-status mc3-status-${machine.status.toLowerCase()}`}><i />{machine.status}</span></td>
                    <td><button type="button" className="mc3-row-button" aria-label={`Inspect ${machine.name}`} title="Inspect in machine explorer" onClick={() => { setSelectedId(machine.id); document.querySelector('.mc3-twin')?.scrollIntoView({ block: 'start' }) }}><ChevronRight size={18} /></button></td>
                  </tr>
                ))}
                {filteredMachines.length === 0 && <tr><td colSpan={6} className="mc3-empty">No machines match your filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mc3-panel mc3-agent">
          <div className="mc3-panel-head"><div><h2>Maintenance assistant</h2><p>AI-assisted workflow</p></div><span className="mc3-panel-icon"><BrainCircuit size={22} /></span></div>
          <div className="mc3-orb" aria-hidden="true"><span className="mc3-orbit mc3-orbit-one" /><span className="mc3-orbit mc3-orbit-two" /><span className="mc3-orbit mc3-orbit-three" /><span className="mc3-orb-core"><BrainCircuit size={42} /></span></div>
          <h3>Start an assessment</h3>
          <p>Import data, review the diagnostic results, and decide on maintenance actions.</p>
          <ol className="mc3-workflow">
            <li><Upload size={17} /> Data validation</li>
            <li><Activity size={17} /> Anomaly detection</li>
            <li><BrainCircuit size={17} /> AI diagnostics</li>
            <li><Wrench size={17} /> Human approval</li>
          </ol>
          <Link className="mc3-button mc3-secondary" to="/dashboard/import">Import machine data <ArrowUpRight size={16} /></Link>
        </section>
      </div>
    </main>
  )
}

export default Dashboard
