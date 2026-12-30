import { useState, useRef } from 'react'
import type { ChangeEvent } from 'react'
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertCircle,
  Database,
  Trash2,
} from 'lucide-react'

import {
  parseMachineCSV,
  saveImportedMachines,
  clearImportedMachines,
} from '../../services/machineData'

import type { Machine } from '../../services/machineData'
import { recordActivity } from '../../services/activityData'

import './DataImport.css'

function DataImport() {
  const fileInput = useRef<HTMLInputElement>(null)

  const [fileName, setFileName] = useState('')
  const [machines, setMachines] = useState<Machine[]>([])
  const [errors, setErrors] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [imported, setImported] = useState(false)
  const [reading, setReading] = useState(false)

  function downloadTemplate() {
    const csv = [
      'id,name,location,temperature,rpm,vibration,status',
      'MTR-001,Electric Motor,Production A,62,1450,1.8,Normal',
      'PMP-002,Industrial Pump,Production A,78,2850,4.2,Warning',
      'CMP-003,Air Compressor,Utility Area,91,1800,7.8,Critical',
    ].join('\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'mechora-template.csv'
    link.click()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    event.target.value = ''

    setFileName(file.name)
    setErrors([])
    setMachines([])
    setMessage('')
    setImported(false)

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setErrors(['Only CSV files are supported.'])
      return
    }

    if (file.size > 1024 * 1024) {
      setErrors(['File size must not exceed 1 MB.'])
      return
    }

    setReading(true)

    try {
      const content = await file.text()
      const result = parseMachineCSV(content)

      setMachines(result.machines)
      setErrors(result.errors)
    } catch {
      setErrors(['Unable to read the CSV file.'])
    } finally {
      setReading(false)
    }
  }

  function handleImport() {
    if (!machines.length || errors.length || imported) return

    try {
      saveImportedMachines(machines)

      const logged = recordActivity(
        'Data Import',
        'Machine Data Imported',
        `${machines.length} machine records imported from ${fileName}.`
      )

      setImported(true)

      setMessage(
        logged
          ? `${machines.length} machine records imported successfully.`
          : 'Data imported, but the activity log could not be saved.'
      )
    } catch {
      setErrors(['Unable to save the imported data.'])
    }
  }

  function handleReset() {
    try {
      clearImportedMachines()

      setMachines([])
      setFileName('')
      setErrors([])
      setImported(false)
      setMessage('Default simulation data restored.')
    } catch {
      setErrors(['Unable to reset the imported data.'])
    }
  }

  return (
    <main className="di-page">
      <div className="di-heading">
        <div>
          <h1>Data Import</h1>

          <p>
            Upload and validate industrial machine data.
          </p>
        </div>

        <button
          className="di-outline-button"
          onClick={downloadTemplate}
        >
          <Download size={18} />
          Download Template
        </button>
      </div>

      <div className="di-upload">
        <div className="di-upload-icon">
          <UploadCloud size={42} />
        </div>

        <h2>Upload Machine Data</h2>

        <p>
          Select a CSV file containing machine sensor readings.
        </p>

        <input
          ref={fileInput}
          type="file"
          accept=".csv"
          onChange={handleFile}
          hidden
        />

        <button
          className="di-primary-button"
          onClick={() => fileInput.current?.click()}
          disabled={reading}
        >
          {reading ? 'Reading File...' : 'Browse Files'}
        </button>

        <span className="di-file-info">
          Supported format: CSV · Maximum 1 MB
        </span>
      </div>

      {fileName && (
        <div className="di-file-card">
          <FileSpreadsheet size={28} />

          <div>
            <h3>{fileName}</h3>

            <p>
              {machines.length} valid machine records
            </p>
          </div>

          <span className="di-file-type">
            CSV
          </span>
        </div>
      )}

      {errors.length > 0 && (
        <div className="di-error" role="alert">
          <AlertCircle size={22} />

          <div>
            <h3>Validation Failed</h3>

            {errors.map((error, index) => (
              <p key={index}>{error}</p>
            ))}
          </div>
        </div>
      )}

      {machines.length > 0 && (
        <section className="di-preview">
          <div className="di-preview-heading">
            <h2>Data Preview</h2>

            <span>
              {machines.length} records
            </span>
          </div>

          <div className="di-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Machine ID</th>
                  <th>Machine Name</th>
                  <th>Temperature</th>
                  <th>Rotation</th>
                  <th>Vibration</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {machines.map((machine) => (
                  <tr key={machine.id}>
                    <td>{machine.id}</td>
                    <td>{machine.name}</td>
                    <td>{machine.temperature}°C</td>
                    <td>{machine.rpm} RPM</td>
                    <td>{machine.vibration} mm/s</td>

                    <td>
                      <span
                        className={`di-status ${machine.status.toLowerCase()}`}
                      >
                        {machine.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="di-actions">
            <p>
              Import replaces the current simulation dataset.
            </p>

            <button
              className="di-primary-button"
              disabled={
                errors.length > 0 ||
                imported ||
                reading
              }
              onClick={handleImport}
            >
              <Database size={18} />

              {imported ? 'Imported' : 'Import Data'}
            </button>
          </div>
        </section>
      )}

      {message && (
        <div className="di-success" role="status">
          <CheckCircle2 size={22} />
          {message}
        </div>
      )}

      <div className="di-reset">
        <button
          className="di-outline-button"
          onClick={handleReset}
          disabled={reading}
        >
          <Trash2 size={16} />
          Restore Default Data
        </button>
      </div>
    </main>
  )
}

export default DataImport