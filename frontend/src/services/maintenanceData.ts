import type { Machine, MachineStatus } from './machineData'

export type MaintenanceStatus =
  | 'Pending'
  | 'Scheduled'
  | 'Completed'

export type MaintenanceTask = {
  id: string
  machineId: string
  machineName: string
  location: string
  condition: MachineStatus
  description: string
  createdAt: string
  scheduledDate: string
  status: MaintenanceStatus
}

const storageKey = 'mechora-maintenance-tasks'

export function getMaintenanceTasks(): MaintenanceTask[] {
  try {
    const data = localStorage.getItem(storageKey)

    if (!data) return []

    const parsed = JSON.parse(data)

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveMaintenanceTasks(tasks: MaintenanceTask[]) {
  localStorage.setItem(storageKey, JSON.stringify(tasks))
}

export function createMaintenanceTask(machine: Machine) {
  const tasks = getMaintenanceTasks()

  const existing = tasks.find(
    (task) =>
      task.machineId === machine.id &&
      task.status !== 'Completed'
  )

  if (existing) return existing

  const newTask: MaintenanceTask = {
    id: crypto.randomUUID(),
    machineId: machine.id,
    machineName: machine.name,
    location: machine.location,
    condition: machine.status,
    description:
      'Technician review requested from diagnostic simulation.',
    createdAt: new Date().toISOString(),
    scheduledDate: '',
    status: 'Pending',
  }

  saveMaintenanceTasks([newTask, ...tasks])

  return newTask
}