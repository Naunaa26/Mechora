import { useState } from 'react'
import { Link } from 'react-router-dom'
import './HowItWorks.css'

const workflow = [
  {
    title: 'Data Input',
    role: 'Human',
    description:
      'Teknisi mengunggah data operasional mesin dalam format CSV atau memilih skenario simulasi.',
    details: [
      'Temperatur mesin',
      'Kecepatan putaran atau RPM',
      'Getaran mesin',
      'Parameter operasional lainnya',
    ],
    output: 'Data operasional mesin',
  },
  {
    title: 'Data Processing',
    role: 'System',
    description:
      'Sistem memvalidasi struktur data dan mempersiapkan parameter mesin untuk proses analisis.',
    details: [
      'Validasi format data',
      'Pemeriksaan kelengkapan data',
      'Pengolahan parameter operasional',
      'Persiapan data analisis',
    ],
    output: 'Data yang telah diproses',
  },
  {
    title: 'AI Diagnostics',
    role: 'AI Agent',
    description:
      'AI Agent menggunakan tool analisis untuk mengidentifikasi indikasi anomali dan menyusun diagnosis awal berdasarkan hasil pengolahan data.',
    details: [
      'Pemanggilan tool analisis',
      'Analisis parameter mesin',
      'Deteksi indikasi anomali',
      'Penyusunan diagnosis awal',
    ],
    output: 'Hasil analisis dan bukti anomali',
  },
  {
    title: 'Recommendation',
    role: 'AI Agent',
    description:
      'Berdasarkan hasil diagnosis, AI Agent menyusun draf rekomendasi pemeliharaan yang akan diperiksa oleh manusia.',
    details: [
      'Identifikasi tingkat urgensi',
      'Rekomendasi tindakan',
      'Usulan jadwal pemeliharaan',
      'Penyusunan draf work order',
    ],
    output: 'Draf rekomendasi pemeliharaan',
  },
  {
    title: 'Human Approval',
    role: 'Human',
    description:
      'Supervisor memeriksa rekomendasi AI dan menentukan apakah tindakan dapat disetujui atau perlu ditolak.',
    details: [
      'Pemeriksaan rekomendasi AI',
      'Persetujuan atau penolakan',
      'Pencatatan alasan keputusan',
      'Penyimpanan riwayat aktivitas',
    ],
    output: 'Keputusan pemeliharaan yang tercatat',
  },
]

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  const currentStep = workflow[activeStep]

  return (
    <main className="home how-page">
      <section className="how-hero">
        <div className="section-container">
          <span className="section-label">
            How MECHORA Works
          </span>

          <h1>
            From Data
            <br />
            <span>to Intelligent Decisions.</span>
          </h1>

          <p>
            Pahami bagaimana manusia dan AI Agent berkolaborasi
            dalam menganalisis kondisi mesin serta merencanakan
            pemeliharaan industri.
          </p>
        </div>
      </section>

      <section className="how-workflow">
        <div className="section-container">
          <div className="step-navigation">
            {workflow.map((step, index) => (
              <button
                type="button"
                key={step.title}
                aria-pressed={activeStep === index}
                className={`step-button ${
                  activeStep === index ? 'current' : ''
                } ${
                  index < activeStep ? 'completed' : ''
                }`}
                onClick={() => setActiveStep(index)}
              >
                <span className="workflow-number">
                  {index < activeStep ? '✓' : index + 1}
                </span>

                <span>{step.title}</span>
              </button>
            ))}
          </div>

          <div className="step-progress">
            <div
              className="step-progress-fill"
              style={{
                width: `${((activeStep + 1) / workflow.length) * 100}%`,
              }}
            ></div>
          </div>

          <div className="step-detail" key={activeStep}>
            <div className="step-detail-header">
              <span className="section-label">
                Step {activeStep + 1} of {workflow.length}
              </span>

              <span className="role-badge">
                {currentStep.role}
              </span>
            </div>

            <h2>{currentStep.title}</h2>

            <p>{currentStep.description}</p>

            <div className="step-details-grid">
              {currentStep.details.map((detail) => (
                <div className="step-detail-item" key={detail}>
                  <span>✓</span>
                  {detail}
                </div>
              ))}
            </div>

            <div className="step-output">
              <small>Output</small>
              <strong>{currentStep.output}</strong>
            </div>

            <div className="step-controls">
              <button
                type="button"
                onClick={() => setActiveStep(activeStep - 1)}
                disabled={activeStep === 0}
                className="secondary-btn"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={() => setActiveStep(activeStep + 1)}
                disabled={activeStep === workflow.length - 1}
                className="primary-btn"
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="human-section">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-label">Human-in-the-Loop</span>

            <h2>AI Assistance. Human Authority.</h2>

            <p>
              AI Agent memberikan rekomendasi, tetapi setiap
              keputusan penting tetap berada dalam kendali manusia.
            </p>
          </div>

          <div className="decision-grid">
            <article className="decision-card">
              <span className="decision-icon approve-icon">
                ✓
              </span>

              <h3>Approve</h3>

              <p>
                Supervisor menyetujui rekomendasi yang telah
                diperiksa sehingga draf dapat ditetapkan
                menjadi perintah kerja pemeliharaan.
              </p>
            </article>

            <article className="decision-card">
              <span className="decision-icon reject-icon">
                ×
              </span>

              <h3>Reject</h3>

              <p>
                Supervisor menolak rekomendasi yang dianggap
                tidak sesuai dan mencatat alasan penolakan
                untuk evaluasi.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to Explore MECHORA?</h2>

          <p>
            Jelajahi platform pemeliharaan mesin yang
            menghubungkan data, AI Agent, dan manusia.
          </p>

          <Link to="/login" className="primary-btn">
            Get Started →
          </Link>
        </div>
      </section>
    </main>
  )
}

export default HowItWorks