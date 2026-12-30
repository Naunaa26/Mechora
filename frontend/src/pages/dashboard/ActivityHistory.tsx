import { useState } from 'react'
import {
  History,
  Search,
  Database,
  BrainCircuit,
  Wrench,
  ShieldCheck,
  Clock3,
  ClipboardList,
} from 'lucide-react'
import { getActivities } from '../../services/activityData'
import './ActivityHistory.css'

const categoryIcons = {
  'Data Import': Database,
  'AI Diagnostics': BrainCircuit,
  Maintenance: Wrench,
  Authentication: ShieldCheck,
}

function ActivityHistory() {
  const [activities] = useState(getActivities)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      `${activity.title} ${activity.description} ${activity.category}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || activity.category === filter

    return matchesSearch && matchesFilter
  })

  const statistics = [
    {
      label: 'Total Activities',
      value: activities.length,
      icon: ClipboardList,
    },
    {
      label: 'Data Imports',
      value: activities.filter(
        (a) => a.category === 'Data Import'
      ).length,
      icon: Database,
    },
    {
      label: 'Diagnostic Activities',
      value: activities.filter(
        (a) => a.category === 'AI Diagnostics'
      ).length,
      icon: BrainCircuit,
    },
    {
      label: 'Maintenance Activities',
      value: activities.filter(
        (a) => a.category === 'Maintenance'
      ).length,
      icon: Wrench,
    },
  ]

  return (
    <main className="ah-page">
      <div className="ah-heading">
        <div>
          <h1>Activity History</h1>

          <p>
            Track workspace activities and system records.
          </p>
        </div>

        <div className="ah-mode">
          <History size={18} />
          Local Activity Log
        </div>
      </div>

      <div className="ah-statistics">
        {statistics.map((item) => (
          <div
            className="ah-stat-card"
            key={item.label}
          >
            <div>
              <p>{item.label}</p>
              <item.icon size={22} />
            </div>

            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="ah-toolbar">
        <div className="ah-search">
          <Search size={19} />

          <input
            type="search"
            aria-label="Search activities"
            placeholder="Search activities..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          aria-label="Filter activity category"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Activities</option>
          <option value="Data Import">Data Import</option>
          <option value="AI Diagnostics">AI Diagnostics</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Authentication">Authentication</option>
        </select>
      </div>

      <section className="ah-list">
        <div className="ah-list-heading">
          <h2>Recent Activities</h2>

          <span>
            {filteredActivities.length} records
          </span>
        </div>

        {filteredActivities.map((activity, index) => {
          const Icon = categoryIcons[activity.category] ?? History

          return (
            <article
              key={activity.id}
              className="ah-activity"
              style={{
                animationDelay: `${Math.min(index * 50, 300)}ms`,
              }}
            >
              <div className="ah-icon">
                <Icon size={24} />
              </div>

              <div className="ah-content">
                <h3>{activity.title}</h3>

                <p>{activity.description}</p>

                <div className="ah-meta">
                  <span className="ah-category">
                    {activity.category}
                  </span>

                  <span className="ah-time">
                    <Clock3 size={13} />

                    {new Date(
                      activity.timestamp
                    ).toLocaleString('en-GB')}
                  </span>
                </div>
              </div>
            </article>
          )
        })}

        {filteredActivities.length === 0 && (
          <div className="ah-empty">
            <div className="ah-empty-icon">
              <History size={42} />
            </div>

            <h3>No Activities Found</h3>

            <p>
              Workspace activities will appear here
              after they are recorded.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}

export default ActivityHistory