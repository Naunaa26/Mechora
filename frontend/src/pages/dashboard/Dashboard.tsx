import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Cpu,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  BrainCircuit,
  ArrowUpRight,
  Activity,
  Thermometer,
} from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import './Dashboard.css'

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

function Dashboard() {
  const [filter, setFilter] = useState('All')

  const normalCount = machines.filter(
    (machine) => machine.status === 'Normal',
  ).length

  const warningCount = machines.filter(
    (machine) => machine.status === 'Warning',
  ).length

  const criticalCount = machines.filter(
    (machine) => machine.status === 'Critical',
  ).length

  const statistics = [
    {
      label: 'Total Machines',
      value: machines.length,
      icon: Cpu,
      color: 'cyan',
    },
    {
      label: 'Normal',
      value: normalCount,
      icon: CheckCircle2,
      color: 'green',
    },
    {
      label: 'Warning',
      value: warningCount,
      icon: AlertTriangle,
      color: 'yellow',
    },
    {
      label: 'Critical',
      value: criticalCount,
      icon: AlertCircle,
      color: 'red',
    },
  ]

  const machineStatus = [
    {
      name: 'Normal',
      value: normalCount,
      color: '#22c55e',
    },
    {
      name: 'Warning',
      value: warningCount,
      color: '#f59e0b',
    },
    {
      name: 'Critical',
      value: criticalCount,
      color: '#ef4444',
    },
  ]

  const filteredMachines = machines.filter(
    (machine) =>
      filter === 'All' || machine.status === filter,
  )

  return (
    <main className="dashboard-overview">
      <div className="overview-heading">
        <div>
          <h1>Dashboard Overview</h1>

          <p>
            Monitor and manage your industrial machines.
          </p>
        </div>

        <div className="simulation-badge">
          <span></span>
          Simulation Data
        </div>
      </div>

      <div className="overview-statistics">
        {statistics.map((stat, index) => {
          const Icon = stat.icon

          return (
            <article
              className="overview-stat-card"
              key={stat.label}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>

              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </article>
          )
        })}
      </div>

      <div className="overview-charts">
        <section className="overview-panel">
          <div className="overview-panel-heading">
            <div>
              <h3>Machine Temperature</h3>
              <p>Simulated temperature trend</p>
            </div>

            <Thermometer size={22} />
          </div>

          <div className="temperature-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temperatureData}>
                <CartesianGrid
                  stroke="#ffffff0c"
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="time"
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                  unit="°C"
                />

                <Tooltip
                  contentStyle={{
                    background: '#101f30',
                    border: '1px solid #263746',
                    borderRadius: '10px',
                    color: '#f1f5f9',
                  }}
                  labelStyle={{
                    color: '#94a3b8',
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="motor"
                  name="Main Motor"
                  stroke="#00d4c8"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                />

                <Line
                  type="monotone"
                  dataKey="pump"
                  name="Hydraulic Pump"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="temperature-legend">
            <span>
              <i className="legend-cyan"></i>
              Main Motor
            </span>

            <span>
              <i className="legend-yellow"></i>
              Hydraulic Pump
            </span>
          </div>
        </section>

        <section className="overview-panel">
          <div className="overview-panel-heading">
            <div>
              <h3>Machine Health</h3>
              <p>Machine status distribution</p>
            </div>

            <Activity size={22} />
          </div>

          <div className="health-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={machineStatus}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="63%"
                  outerRadius="88%"
                  paddingAngle={4}
                  stroke="none"
                >
                  {machineStatus.map((status) => (
                    <Cell
                      key={status.name}
                      fill={status.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: '#101f30',
                    border: '1px solid #263746',
                    borderRadius: '10px',
                  }}
                  itemStyle={{
                    color: '#f1f5f9',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="health-chart-center">
              <strong>{machines.length}</strong>
              <span>Machines</span>
            </div>
          </div>

          <div className="health-legend">
            {machineStatus.map((status) => (
              <div key={status.name}>
                <span>
                  <i
                    style={{
                      background: status.color,
                    }}
                  ></i>

                  {status.name}
                </span>

                <strong>{status.value}</strong>

                <small>
                  {(
                    (status.value / machines.length) *
                    100
                  ).toFixed(1)}
                  %
                </small>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="overview-bottom">
        <section className="overview-panel machine-table-panel">
          <div className="overview-panel-heading">
            <div>
              <h3>Machine Monitoring</h3>
              <p>Simulated operational conditions</p>
            </div>

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value)
              }
              className="machine-filter"
              aria-label="Filter machine status"
            >
              <option value="All">All Status</option>
              <option value="Normal">Normal</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div className="machine-table-wrapper">
            <table className="machine-table">
              <thead>
                <tr>
                  <th>Machine</th>
                  <th>Temp.</th>
                  <th>RPM</th>
                  <th>Vibration</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredMachines.map((machine) => (
                  <tr key={machine.id}>
                    <td>
                      <strong>{machine.name}</strong>
                      <small>{machine.id}</small>
                    </td>

                    <td>{machine.temperature}°C</td>

                    <td>{machine.rpm}</td>

                    <td>{machine.vibration} mm/s</td>

                    <td>
                      <span
                        className={`machine-status ${machine.status.toLowerCase()}`}
                      >
                        {machine.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            to="/dashboard/machines"
            className="overview-link"
          >
            View All Machines
            <ArrowUpRight size={16} />
          </Link>
        </section>

        <section className="overview-panel agent-overview">
          <div className="overview-panel-heading">
            <div>
              <h3>AI Agent</h3>
              <p>Intelligent maintenance assistant</p>
            </div>

            <BrainCircuit size={25} />
          </div>

          <div className="agent-orb">
            <BrainCircuit size={48} />
          </div>

          <h3>Ready for Analysis</h3>

          <p>
            Import machine data to start anomaly detection
            and generate maintenance recommendations.
          </p>

          <div className="agent-workflow-list">
            {[
              'Data Validation',
              'Anomaly Detection',
              'AI Diagnostics',
              'Human Approval',
            ].map((step) => (
              <div key={step}>
                <span className="agent-step-dot"></span>
                {step}
                <small>Pending</small>
              </div>
            ))}
          </div>

          <Link
            to="/dashboard/import"
            className="agent-start-button"
          >
            Import Machine Data
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </main>
  )
}

export default Dashboard