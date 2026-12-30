import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const features = [
  {
    number: '01',
    title: 'Machine Monitoring',
    description:
      'Pantau suhu, getaran, RPM, dan kondisi operasional mesin dalam satu platform.',
  },
  {
    number: '02',
    title: 'AI Diagnostics',
    description:
      'Identifikasi anomali dan dapatkan diagnosis awal berdasarkan data mesin.',
  },
  {
    number: '03',
    title: 'Smart Maintenance',
    description:
      'Susun rekomendasi pemeliharaan berdasarkan hasil analisis kondisi mesin.',
  },
  {
    number: '04',
    title: 'Human-in-the-Loop',
    description:
      'Keputusan akhir tetap berada dalam kendali teknisi dan supervisor.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Import Data',
    description: 'Unggah data CSV atau gunakan simulasi mesin.',
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'AI Agent melakukan analisis dan mendeteksi anomali.',
  },
  {
    number: '03',
    title: 'Recommendation',
    description: 'Sistem menyusun draf rekomendasi pemeliharaan.',
  },
  {
    number: '04',
    title: 'Human Approval',
    description: 'Supervisor memeriksa dan menentukan tindakan.',
  },
]

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll('.home [data-reveal]')

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-label">
              <span className="status-dot"></span>
              AI-Powered Industrial Maintenance
            </div>

            <h1>
              Smarter Machines.
              <br />
              <span>Safer Decisions.</span>
            </h1>

            <p>
              MECHORA membantu industri memantau kondisi mesin,
              mendeteksi potensi gangguan, dan merencanakan
              pemeliharaan melalui kolaborasi manusia dan AI Agent.
            </p>

            <div className="hero-buttons">
              <Link to="/login" className="primary-btn">
                Get Started →
              </Link>

              <a href="#features" className="secondary-btn">
                Explore Features
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-grid"></div>

            <div className="machine-panel">
              <div className="panel-header">
                <span>Machine Monitoring</span>
                <span className="demo-label">Simulation</span>
              </div>

              <div className="machine-info">
                <small>Contoh status mesin</small>
                <h2>Motor MTR-001</h2>
                <span className="normal-status">
                  ● Normal
                </span>
              </div>

              <div className="sensor-grid">
                <div className="sensor-item">
                  <small>Temperature</small>
                  <strong>62°C</strong>
                </div>

                <div className="sensor-item">
                  <small>Rotation</small>
                  <strong>1450 RPM</strong>
                </div>

                <div className="sensor-item">
                  <small>Vibration</small>
                  <strong>1.8 mm/s</strong>
                </div>
              </div>
            </div>

            <div className="agent-panel">
              <span className="agent-indicator"></span>
              <div>
                <strong>AI Agent</strong>
                <small>Analisis kondisi mesin</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="problem-section">
        <div className="section-container problem-content" data-reveal>
          <div>
            <span className="section-label">Why MECHORA?</span>

            <h2>
              Kenali gangguan mesin
              <br />
              sebelum menjadi kerusakan.
            </h2>
          </div>

          <p>
            Kerusakan mesin yang tidak terencana dapat menghambat
            produksi dan meningkatkan biaya operasional. MECHORA
            membantu tim pemeliharaan mengidentifikasi indikasi
            gangguan lebih awal dan mengambil keputusan berdasarkan
            data.
          </p>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="section-label">Our Features</span>
            <h2>Intelligent Maintenance, Simplified.</h2>

            <p>
              Satu platform untuk pemantauan, analisis,
              dan pengelolaan pemeliharaan mesin industri.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article
                className="feature-card"
                key={feature.number}
                data-reveal
              >
                <span className="feature-number">
                  {feature.number}
                </span>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>

          <Link to="/features" className="text-link">
            Lihat semua fitur →
          </Link>
        </div>
      </section>

      <section className="workflow-section">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="section-label">How It Works</span>
            <h2>From Data to Action.</h2>

            <p>
              AI membantu proses analisis.
              Manusia tetap menentukan keputusan akhir.
            </p>
          </div>

          <div className="workflow-grid">
            {steps.map((step) => (
              <article
                className="workflow-card"
                key={step.number}
                data-reveal
              >
                <div className="step-number">
                  {step.number}
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container" data-reveal>
          <h2>Ready for Smarter Maintenance?</h2>

          <p>
            Jelajahi cara baru dalam memantau dan mengelola
            kondisi mesin bersama MECHORA.
          </p>

          <Link to="/login" className="primary-btn">
            Get Started →
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home