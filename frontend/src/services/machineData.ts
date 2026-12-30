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