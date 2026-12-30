export type MachineStatus = 'Normal' | 'Warning' | 'Critical'

export type Machine = {
  id: string
  name: string
  location: string
  temperature: number
  rpm: number
  vibration: number
  status: MachineStatus
}

const storageKey = 'mechora-demo-machines'

export function readImportedMachines(): Machine[] | null {
  try {
    const data = localStorage.getItem(storageKey)

    if (!data) return null

    const parsed = JSON.parse(data)

    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveImportedMachines(machines: Machine[]) {
  localStorage.setItem(storageKey, JSON.stringify(machines))
}

export function clearImportedMachines() {
  localStorage.removeItem(storageKey)
}

export function parseMachineCSV(content: string) {
  const machines: Machine[] = []
  const errors: string[] = []
  const ids = new Set<string>()

  const lines = content
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => line.trim())

  const expectedHeader =
    'id,name,location,temperature,rpm,vibration,status'

  const header = lines[0]
    ?.split(',')
    .map((value) => value.trim().toLowerCase())
    .join(',')

  if (header !== expectedHeader) {
    errors.push('Invalid CSV header. Use the provided template.')
    return { machines, errors }
  }

  if (lines.length < 2) {
    errors.push('The CSV file contains no machine data.')
    return { machines, errors }
  }

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i]
      .split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
      .map((value) =>
        value.trim().replace(/^"(.*)"$/, '$1').replace(/""/g, '"')
      )

    if (values.length !== 7) {
      errors.push(`Row ${i + 1}: Invalid number of columns.`)
      continue
    }

    const [id, name, location, temp, rpm, vibration, status] = values

    if (values.some((value) => !value)) {
      errors.push(`Row ${i + 1}: Empty fields detected.`)
      continue
    }

    const temperatureValue = Number(temp)
    const rpmValue = Number(rpm)
    const vibrationValue = Number(vibration)

    if (
      !Number.isFinite(temperatureValue) ||
      !Number.isFinite(rpmValue) ||
      !Number.isFinite(vibrationValue) ||
      rpmValue < 0 ||
      vibrationValue < 0
    ) {
      errors.push(`Row ${i + 1}: Invalid sensor values.`)
      continue
    }

    if (
      status !== 'Normal' &&
      status !== 'Warning' &&
      status !== 'Critical'
    ) {
      errors.push(`Row ${i + 1}: Invalid machine status.`)
      continue
    }

    if (ids.has(id.toUpperCase())) {
      errors.push(`Row ${i + 1}: Duplicate machine ID.`)
      continue
    }

    ids.add(id.toUpperCase())

    machines.push({
      id,
      name,
      location,
      temperature: temperatureValue,
      rpm: rpmValue,
      vibration: vibrationValue,
      status,
    })
  }

  

  return { machines, errors }
}

export const demoMachines: Machine[] = [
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