import { useState } from 'react'
import {
  Cpu,
  Search,
  Activity,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Thermometer,
  Gauge,
} from 'lucide-react'
import './MachineMonitoring.css'

type Status = 'Normal' | 'Warning' | 'Critical'

const machines: {
  id: string
  name: string
  location: string
  temperature: number
  rpm: number
  vibration: number
  status: Status
}[] = [
  { id: 'MTR-001', name: 'Electric Motor', location: 'Production A', temperature: 62, rpm: 1450, vibration: 1.8, status: 'Normal' },
  { id: 'PMP-002', name: 'Industrial Pump', location: 'Production A', temperature: 78, rpm: 2850, vibration: 4.2, status: 'Warning' },
  { id: 'CMP-003', name: 'Air Compressor', location: 'Utility Area', temperature: 91, rpm: 1800, vibration: 7.8, status: 'Critical' },
  { id: 'CNV-004', name: 'Conveyor', location: 'Production B', temperature: 48, rpm: 960, vibration: 1.2, status: 'Normal' },
  { id: 'MTR-005', name: 'Induction Motor', location: 'Production B', temperature: 58, rpm: 1440, vibration: 1.5, status: 'Normal' },
  { id: 'FAN-006', name: 'Cooling Fan', location: 'Utility Area', temperature: 42, rpm: 1200, vibration: 1.1, status: 'Normal' },
  { id: 'GBX-007', name: 'Gearbox', location: 'Production A', temperature: 80, rpm: 750, vibration: 4.8, status: 'Warning' },
  { id: 'PMP-008', name: 'Water Pump', location: 'Utility Area', temperature: 52, rpm: 2900, vibration: 2.1, status: 'Normal' },
  { id: 'MTR-009', name: 'Drive Motor', location: 'Production C', temperature: 60, rpm: 1455, vibration: 1.9, status: 'Normal' },
  { id: 'BLW-010', name: 'Industrial Blower', location: 'Production C', temperature: 76, rpm: 1800, vibration: 4.5, status: 'Warning' },
  { id: 'CNV-011', name: 'Belt Conveyor', location: 'Production C', temperature: 47, rpm: 950, vibration: 1.3, status: 'Normal' },
  { id: 'MTR-012', name: 'Auxiliary Motor', location: 'Utility Area', temperature: 56, rpm: 1448, vibration: 1.7, status: 'Normal' },
]

function MachineMonitoring() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      `${machine.name} ${machine.id} ${machine.location}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || machine.status === filter

    return matchesSearch && matchesFilter
  })

  const statistics = [
    {
      label: 'Total Machines',
      value: machines.length,
      icon: Cpu,
      color: 'total',
    },
    {
      label: 'Normal',
      value: machines.filter((m) => m.status === 'Normal').length,
      icon: CheckCircle2,
      color: 'normal',
    },
    {
      label: 'Warning',
      value: machines.filter((m) => m.status === 'Warning').length,
      icon: AlertTriangle,
      color: 'warning',
    },
    {
      label: 'Critical',
      value: machines.filter((m) => m.status === 'Critical').length,
      icon: AlertCircle,
      color: 'critical',
    },
  ]

  return (
    <main className="mm-page">
      <div className="mm-heading">
        <div>
          <h1>Machine Monitoring</h1>
          <p>Monitor industrial equipment conditions.</p>
        </div>

        <div className="mm-simulation">
          <span></span>
          Simulation
        </div>
      </div>

      <div className="mm-statistics">
        {statistics.map((item) => (
          <div
            key={item.label}
            className={`mm-stat-card ${item.color}`}
          >
            <div className="mm-stat-top">
              <p>{item.label}</p>
              <item.icon size={22} />
            </div>

            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="mm-toolbar">
        <div className="mm-search">
          <Search size={19} />

          <input
            type="search"
            aria-label="Search machines"
            placeholder="Search machines..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          aria-label="Filter machine status"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Normal">Normal</option>
          <option value="Warning">Warning</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      <div className="mm-grid">
        {filteredMachines.map((machine, index) => (
          <article
            className="mm-machine-card"
            key={machine.id}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="mm-machine-header">
              <div className="mm-machine-icon">
                <Cpu size={25} />
              </div>

              <div className="mm-machine-name">
                <h3>{machine.name}</h3>
                <p>{machine.id}</p>
              </div>

              <span
                className={`mm-status ${machine.status.toLowerCase()}`}
              >
                {machine.status}
              </span>
            </div>

            <p className="mm-location">{machine.location}</p>

            <div className="mm-sensors">
              <div className="mm-sensor">
                <Thermometer size={18} />
                <span>Temperature</span>
                <strong>{machine.temperature}°C</strong>
              </div>

              <div className="mm-sensor">
                <Gauge size={18} />
                <span>Rotation</span>
                <strong>{machine.rpm} RPM</strong>
              </div>

              <div className="mm-sensor">
                <Activity size={18} />
                <span>Vibration</span>
                <strong>{machine.vibration} mm/s</strong>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <div className="mm-empty">
          <Search size={40} />
          <h3>No machines found</h3>
          <p>Try a different keyword or filter.</p>
        </div>
      )}
    </main>
  )
}

export default MachineMonitoring