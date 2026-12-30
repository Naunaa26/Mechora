import { useState } from 'react'
import {
  BrainCircuit,
  Cpu,
  Activity,
  Thermometer,
  Gauge,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ClipboardList,
} from 'lucide-react'
import {
  demoMachines,
  readImportedMachines,
} from '../../services/machineData'
import type { Machine } from '../../services/machineData'
import './AIDiagnostics.css'

const diagnosticContent = {
  Normal: {
    title: 'Normal Condition Reported',
    description:
      'The selected machine is marked as normal in the current dataset.',
    recommendation:
      'Record the sensor readings and request routine condition review.',
  },
  Warning: {
    title: 'Warning Condition Reported',
    description:
      'The selected machine has a warning status in the current dataset.',
    recommendation:
      'Request technician review and compare sensor readings with equipment-specific operating limits.',
  },
  Critical: {
    title: 'Critical Condition Reported',
    description:
      'The selected machine has a critical status that requires human attention.',
    recommendation:
      'Request priority technician review according to established site procedures.',
  },
}

function AIDiagnostics() {
  const [machines] = useState(
    () => readImportedMachines() ?? demoMachines
  )

  const [selectedId, setSelectedId] = useState(
    machines.find((machine) => machine.status === 'Critical')?.id ??
      machines[0]?.id ??
      ''
  )

  const [result, setResult] = useState<Machine | null>(null)

  const [decision, setDecision] = useState<
    'Pending' | 'Approved' | 'Rejected'
  >('Pending')

  const selectedMachine = machines.find(
    (machine) => machine.id === selectedId
  )

  function handleMachineChange(id: string) {
    setSelectedId(id)
    setResult(null)
    setDecision('Pending')
  }

  function runDiagnostics() {
    if (!selectedMachine) return

    setResult(selectedMachine)
    setDecision('Pending')
  }

  return (
    <main className="ad-page">
      <div className="ad-heading">
        <div>
          <h1>AI Diagnostics</h1>
          <p>
            Machine condition analysis and human review.
          </p>
        </div>

        <div className="ad-mode">
          <span></span>
          Simulation Mode
        </div>
      </div>

      <div className="ad-layout">
        <div className="ad-card">
          <div className="ad-card-heading">
            <Cpu size={22} />
            <h2>Machine Selection</h2>
          </div>

          <label htmlFor="machine">
            Select Machine
          </label>

          <select
            id="machine"
            value={selectedId}
            onChange={(event) =>
              handleMachineChange(event.target.value)
            }
          >
            {machines.length === 0 && (
              <option value="">No machines available</option>
            )}

            {machines.map((machine) => (
              <option
                key={machine.id}
                value={machine.id}
              >
                {machine.id} - {machine.name}
              </option>
            ))}
          </select>

          {selectedMachine && (
            <>
              <div className="ad-machine">
                <div>
                  <h3>{selectedMachine.name}</h3>
                  <p>{selectedMachine.location}</p>
                </div>

                <span
                  className={`ad-status ${selectedMachine.status.toLowerCase()}`}
                >
                  {selectedMachine.status}
                </span>
              </div>

              <div className="ad-sensors">
                <div className="ad-sensor">
                  <Thermometer size={23} />
                  <span>Temperature</span>
                  <strong>
                    {selectedMachine.temperature}°C
                  </strong>
                </div>

                <div className="ad-sensor">
                  <Gauge size={23} />
                  <span>Rotation</span>
                  <strong>
                    {selectedMachine.rpm} RPM
                  </strong>
                </div>

                <div className="ad-sensor">
                  <Activity size={23} />
                  <span>Vibration</span>
                  <strong>
                    {selectedMachine.vibration} mm/s
                  </strong>
                </div>
              </div>
            </>
          )}

          <button
            className="ad-run-button"
            disabled={!selectedMachine}
            onClick={runDiagnostics}
          >
            <BrainCircuit size={20} />
            Run Diagnostic Simulation
          </button>

          <p className="ad-note">
            Uses simulated responses based on the supplied machine status.
          </p>
        </div>

        <div className="ad-card">
          <div className="ad-card-heading">
            <BrainCircuit size={24} />
            <h2>Diagnostic Result</h2>
          </div>

          {!result ? (
            <div className="ad-empty">
              <div className="ad-brain-icon">
                <BrainCircuit size={48} />
              </div>

              <h3>Ready for Analysis</h3>

              <p>
                Select a machine and run a diagnostic
                simulation to view the results.
              </p>
            </div>
          ) : (
            <div className="ad-result">
              <div
                className={`ad-result-status ${result.status.toLowerCase()}`}
              >
                {result.status === 'Normal' ? (
                  <CheckCircle2 size={26} />
                ) : (
                  <AlertTriangle size={26} />
                )}

                <div>
                  <span>Reported Condition</span>

                  <h3>
                    {diagnosticContent[result.status].title}
                  </h3>
                </div>
              </div>

              <div className="ad-result-section">
                <h3>
                  <Activity size={19} />
                  Analysis Summary
                </h3>

                <p>
                  {diagnosticContent[result.status].description}
                </p>
              </div>

              <div className="ad-result-section">
                <h3>
                  <ClipboardList size={19} />
                  Recommended Action
                </h3>

                <p>
                  {diagnosticContent[result.status].recommendation}
                </p>
              </div>

              <div className="ad-result-section">
                <h3>
                  <ShieldCheck size={20} />
                  Human Approval Required
                </h3>

                <p>
                  Review the recommendation before
                  approving or rejecting the review request.
                </p>

                {decision === 'Pending' ? (
                  <div className="ad-decision-buttons">
                    <button
                      className="ad-approve"
                      onClick={() => setDecision('Approved')}
                    >
                      <CheckCircle2 size={18} />
                      Approve Review
                    </button>

                    <button
                      className="ad-reject"
                      onClick={() => setDecision('Rejected')}
                    >
                      <XCircle size={18} />
                      Reject
                    </button>
                  </div>
                ) : (
                  <div
                    role="status"
                    className={`ad-decision ${decision.toLowerCase()}`}
                  >
                    <ShieldCheck size={20} />

                    {decision === 'Approved'
                      ? 'Review request approved in simulation.'
                      : 'Review request rejected in simulation.'}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default AIDiagnostics