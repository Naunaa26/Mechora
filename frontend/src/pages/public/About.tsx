import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <main className="home about-page">
      <section className="about-hero">
        <div className="section-container">
          <span className="section-label">About MECHORA</span>

          <h1>
            Transforming Industrial
            <br />
            <span>Maintenance with AI.</span>
          </h1>

          <p>
            Membangun masa depan pemeliharaan mesin industri
            yang lebih cerdas melalui teknologi, data, dan
            kolaborasi manusia bersama AI Agent.
          </p>
        </div>
      </section>

      <section className="about-introduction">
        <div className="section-container about-grid">
          <div className="about-intro">
            <span className="section-label">Who We Are</span>

            <h2>Apa itu MECHORA?</h2>

            <p>
              MECHORA merupakan platform pemantauan kondisi
              dan pemeliharaan mesin industri berbasis AI Agent
              yang dirancang untuk membantu teknisi dalam
              mendeteksi indikasi gangguan mesin sejak dini.
            </p>

            <p>
              Dengan memanfaatkan data operasional seperti
              suhu, kecepatan putaran, dan getaran, MECHORA
              membantu proses analisis serta penyusunan
              rekomendasi pemeliharaan secara terstruktur.
            </p>
          </div>

          <div className="about-highlight">
            <h2>Human × AI</h2>

            <p>
              Teknologi membantu manusia bekerja lebih cerdas,
              tanpa mengambil alih keputusan penting.
            </p>

            <div className="collaboration">
              <div className="collaboration-item">
                <strong>AI Agent</strong>
                <span>Analyze & Recommend</span>
              </div>

              <span className="collaboration-arrow">↔</span>

              <div className="collaboration-item">
                <strong>Human</strong>
                <span>Review & Decide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-label">Our Purpose</span>

            <h2>What Drives Us?</h2>

            <p>
              Menghadirkan solusi pemeliharaan industri yang
              berorientasi pada data dan kendali manusia.
            </p>
          </div>

          <div className="values-grid">
            <article className="value-card">
              <h3>Our Vision</h3>

              <p>
                Mendorong transformasi pemeliharaan mesin
                industri menuju sistem yang lebih cerdas,
                efisien, dan bertanggung jawab.
              </p>
            </article>

            <article className="value-card">
              <h3>Our Mission</h3>

              <p>
                Membantu teknisi mengidentifikasi indikasi
                gangguan, memahami kondisi mesin, dan
                merencanakan pemeliharaan berdasarkan data.
              </p>
            </article>

            <article className="value-card">
              <h3>Our Principles</h3>

              <p>
                Mengutamakan transparansi analisis,
                keamanan data, dan pengawasan manusia
                dalam setiap rekomendasi AI.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-target">
        <div className="section-container">
          <span className="section-label">Who Is It For?</span>

          <h2>Designed for Industrial Teams.</h2>

          <div className="target-grid">
            <article className="target-card">
              <h3>Maintenance Technicians</h3>

              <p>
                Membantu teknisi memahami kondisi mesin dan
                meninjau rekomendasi tindakan pemeliharaan.
              </p>
            </article>

            <article className="target-card">
              <h3>Production Supervisors</h3>

              <p>
                Membantu supervisor melakukan validasi dan
                persetujuan terhadap rekomendasi AI.
              </p>
            </article>

            <article className="target-card">
              <h3>Manufacturing Companies</h3>

              <p>
                Mendukung pengelolaan pemeliharaan mesin
                berdasarkan data operasional yang tersedia.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container">
          <h2>Discover the Power of MECHORA.</h2>

          <p>
            Pelajari bagaimana teknologi MECHORA membantu
            proses pemeliharaan mesin industri.
          </p>

          <Link to="/features" className="primary-btn">
            Explore Features →
          </Link>
        </div>
      </section>
    </main>
  )
}

export default About