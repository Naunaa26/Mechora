import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Features.css'

const features = [
  {
    title: 'Machine Monitoring',
    subtitle: 'Understand Your Machines',
    description:
      'Pantau kondisi mesin industri melalui data operasional seperti suhu, kecepatan putaran, tekanan, dan getaran.',
    benefits: [
      'Pemantauan parameter mesin',
      'Visualisasi grafik kondisi mesin',
      'Indikator status kesehatan mesin',
      'Identifikasi perubahan kondisi operasional',
    ],
  },
  {
    title: 'Data Import & Simulation',
    subtitle: 'Start With Your Data',
    description:
      'Gunakan data historis mesin melalui file CSV atau jalankan skenario simulasi untuk menguji kemampuan sistem.',
    benefits: [
      'Import file CSV',
      'Validasi data operasional',
      'Simulasi kondisi normal dan anomali',
      'Pengolahan data terstruktur',
    ],
  },
  {
    title: 'AI Diagnostics',
    subtitle: 'Intelligence Behind Every Insight',
    description:
      'AI Agent membantu menganalisis data mesin, mengidentifikasi anomali, dan menyusun diagnosis awal berdasarkan bukti yang tersedia.',
    benefits: [
      'Deteksi indikasi anomali',
      'Analisis kondisi operasional',
      'Diagnosis awal penyebab gangguan',
      'Penjelasan berdasarkan data',
    ],
  },
  {
    title: 'Smart Maintenance',
    subtitle: 'Plan Before Failure',
    description:
      'Hasil analisis digunakan untuk menyusun draf rekomendasi pemeliharaan yang dapat diperiksa oleh teknisi.',
    benefits: [
      'Rekomendasi tindakan pemeliharaan',
      'Penentuan prioritas penanganan',
      'Draf permintaan pemeliharaan',
      'Usulan jadwal pemeliharaan',
    ],
  },
  {
    title: 'Human-in-the-Loop',
    subtitle: 'Human Control, AI Assistance',
    description:
      'Setiap rekomendasi penting dari AI memerlukan pemeriksaan dan persetujuan manusia sebelum menjadi perintah kerja resmi.',
    benefits: [
      'Persetujuan atau penolakan rekomendasi',
      'Validasi oleh supervisor',
      'Pencatatan alasan keputusan',
      'Riwayat aktivitas sistem dan AI',
    ],
  },
]

function Features() {
  const [activeFeature, setActiveFeature] = useState(0)

  const selectedFeature = features[activeFeature]

  return (
    <main className="home features-page">
      <section className="features-hero">
        <div className="section-container">
          <span className="section-label">MECHORA Features</span>

          <h1>
            Powerful Features.
            <br />
            <span>Smarter Maintenance.</span>
          </h1>

          <p>
            Jelajahi teknologi pemantauan mesin, analisis AI,
            dan pemeliharaan dalam satu platform terintegrasi.
          </p>
        </div>
      </section>

      <section className="feature-explorer">
        <div className="section-container explorer-grid">
          <div className="feature-menu">
            {features.map((feature, index) => (
              <button
                key={feature.title}
                type="button"
                aria-pressed={activeFeature === index}
                className={`feature-option ${
                  activeFeature === index ? 'selected' : ''
                }`}
                onClick={() => setActiveFeature(index)}
              >
                <span>{feature.title}</span>
                <span>→</span>
              </button>
            ))}
          </div>

          <div
            className="feature-detail"
            key={activeFeature}
          >
            <span className="section-label">
              {selectedFeature.subtitle}
            </span>

            <h2>{selectedFeature.title}</h2>

            <p>{selectedFeature.description}</p>

            <div className="feature-detail-divider"></div>

            <h3>Key Capabilities</h3>

            <div className="benefit-list">
              {selectedFeature.benefits.map((benefit) => (
                <div className="benefit-item" key={benefit}>
                  <span className="benefit-check">✓</span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Link to="/how-it-works" className="detail-link">
              Discover How It Works →
            </Link>
          </div>
        </div>
      </section>

      <section className="features-principle">
        <div className="section-container principle-grid">
          <div>
            <span className="section-label">
              Human-Centered Technology
            </span>

            <h2>AI Supports. Humans Decide.</h2>

            <p>
              MECHORA dirancang untuk mendukung pekerjaan
              teknisi, bukan menggantikan peran manusia
              dalam pengambilan keputusan penting.
            </p>
          </div>

          <div className="principle-list">
            <article>
              <h3>Transparency</h3>
              <p>
                Rekomendasi disertai alasan dan bukti
                pendukung dari data mesin.
              </p>
            </article>

            <article>
              <h3>Human Approval</h3>
              <p>
                Tindakan pemeliharaan membutuhkan
                persetujuan penanggung jawab.
              </p>
            </article>

            <article>
              <h3>Accountability</h3>
              <p>
                Hasil analisis dan keputusan pengguna
                dicatat dalam riwayat sistem.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container">
          <h2>Experience Intelligent Maintenance.</h2>

          <p>
            Temukan bagaimana MECHORA membantu
            pengelolaan kondisi mesin industri.
          </p>

          <Link to="/login" className="primary-btn">
            Get Started →
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Features