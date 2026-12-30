import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Wrench,
  CalendarDays,
  ClipboardList,
  Clock3,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'
import {
  getMaintenanceTasks,
  saveMaintenanceTasks,
} from '../../services/maintenanceData'
import type {
  MaintenanceTask,
  MaintenanceStatus,
} from '../../services/maintenanceData'
import './Maintenance.css'

function Maintenance() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>(
    getMaintenanceTasks
  )

  const [filter, setFilter] = useState('All')
  const [dates, setDates] = useState<Record<string, string>>({})
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const now = new Date()

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')

  const filteredTasks = tasks.filter(
    (task) => filter === 'All' || task.status === filter
  )

  const statistics = [
    {
      label: 'Total Requests',
      value: tasks.length,
      icon: ClipboardList,
      color: 'total',
    },
    {
      label: 'Pending',
      value: tasks.filter((t) => t.status === 'Pending').length,
      icon: Clock3,
      color: 'pending',
    },
    {
      label: 'Scheduled',
      value: tasks.filter((t) => t.status === 'Scheduled').length,
      icon: CalendarDays,
      color: 'scheduled',
    },
    {
      label: 'Completed',
      value: tasks.filter((t) => t.status === 'Completed').length,
      icon: CheckCircle2,
      color: 'completed',
    },
  ]

  function updateTask(id: string, status: MaintenanceStatus) {
    setMessage('')
    setError('')

    const task = tasks.find((item) => item.id === id)

    if (!task) return

    if (
      status === 'Completed' &&
      task.status !== 'Scheduled'
    ) {
      return
    }

    const date = dates[id] ?? task.scheduledDate

    if (status === 'Scheduled' && (!date || date < today)) {
      setError('Please select a valid review date.')
      return
    }

    const updatedTasks = tasks.map((item) =>
      item.id === id
        ? {
            ...item,
            status,
            scheduledDate:
              status === 'Scheduled'
                ? date
                : item.scheduledDate,
          }
        : item
    )

    try {
      saveMaintenanceTasks(updatedTasks)
      setTasks(updatedTasks)

      setMessage(
        status === 'Scheduled'
          ? 'Review scheduled successfully.'
          : 'Review completed in simulation.'
      )
    } catch {
      setError('Unable to save maintenance data.')
    }
  }

  return (
    <main className="mt-page">
      <div className="mt-heading">
        <div>
          <h1>Maintenance Management</h1>

          <p>
            Manage equipment review requests and schedules.
          </p>
        </div>

        <Link
          to="/dashboard/diagnostics"
          className="mt-diagnostics-link"
        >
          AI Diagnostics
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="mt-statistics">
        {statistics.map((item) => (
          <div
            className={`mt-stat-card ${item.color}`}
            key={item.label}
          >
            <div>
              <p>{item.label}</p>
              <item.icon size={23} />
            </div>

            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="mt-toolbar">
        <h2>Maintenance Requests</h2>

        <select
          aria-label="Filter maintenance status"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {message && (
        <div className="mt-message" role="status">
          <CheckCircle2 size={19} />
          {message}
        </div>
      )}

      {error && (
        <div className="mt-error" role="alert">
          {error}
        </div>
      )}

      <div className="mt-grid">
        {filteredTasks.map((task) => (
          <article
            className="mt-task-card"
            key={task.id}
          >
            <div className="mt-task-header">
              <div className="mt-task-icon">
                <Wrench size={25} />
              </div>

              <div className="mt-task-name">
                <h3>{task.machineName}</h3>

                <p>
                  {task.machineId} · {task.location}
                </p>
              </div>

              <span
                className={`mt-badge ${task.condition.toLowerCase()}`}
              >
                {task.condition}
              </span>
            </div>

            <p className="mt-description">
              {task.description}
            </p>

            <div className="mt-information">
              <div>
                <span>Approval</span>

                <strong className="mt-approved">
                  Approved
                </strong>
              </div>

              <div>
                <span>Status</span>

                <strong
                  className={`mt-task-status ${task.status.toLowerCase()}`}
                >
                  {task.status}
                </strong>
              </div>

              <div>
                <span>Schedule</span>

                <strong>
                  {task.scheduledDate || 'Not scheduled'}
                </strong>
              </div>
            </div>

            {task.status !== 'Completed' && (
              <div className="mt-schedule">
                <label htmlFor={`date-${task.id}`}>
                  Review Date
                </label>

                <input
                  id={`date-${task.id}`}
                  type="date"
                  min={today}
                  value={
                    dates[task.id] ??
                    task.scheduledDate
                  }
                  onChange={(event) =>
                    setDates({
                      ...dates,
                      [task.id]: event.target.value,
                    })
                  }
                />

                <button
                  className="mt-schedule-button"
                  onClick={() =>
                    updateTask(task.id, 'Scheduled')
                  }
                >
                  <CalendarDays size={18} />

                  {task.status === 'Scheduled'
                    ? 'Reschedule Review'
                    : 'Schedule Review'}
                </button>

                {task.status === 'Scheduled' && (
                  <button
                    className="mt-complete-button"
                    onClick={() =>
                      updateTask(task.id, 'Completed')
                    }
                  >
                    <CheckCircle2 size={18} />
                    Mark Reviewed
                  </button>
                )}
              </div>
            )}

            {task.status === 'Completed' && (
              <div className="mt-completed">
                <CheckCircle2 size={19} />
                Review completed in simulation.
              </div>
            )}
          </article>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="mt-empty">
          <div className="mt-empty-icon">
            <Wrench size={40} />
          </div>

          <h3>No Maintenance Requests</h3>

          <p>
            Approved diagnostic review requests will
            appear here.
          </p>

          <Link
            className="mt-diagnostics-link"
            to="/dashboard/diagnostics"
          >
            Open AI Diagnostics
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </main>
  )
}

export default Maintenance