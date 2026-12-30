import naila from '../../assets/team/naila.png'
import amalia from '../../assets/team/amalia.png'
import alfian from '../../assets/team/alfian.png'
import naufal from '../../assets/team/naufal.png'
import './Team.css'

const teamMembers = [
  {
    name: 'Naila Istanti Muslimah',
    initials: 'NI',
    role: '',
    photo: naila,
  },
  {
    name: 'Amalia Faiza Ruthy Ramadhani',
    initials: 'AR',
    role: '',
    photo: amalia,
  },
  {
    name: 'Muhammad Alfian Rifki Firdaus',
    initials: 'MF',
    role: '',
    photo: alfian,
  },
  {
    name: 'Muhammad Naufal Trisliawan',
    initials: 'MT',
    role: '',
    photo: naufal,
  },
]

function Team() {
  return (
    <main className="home team-page">
      <section className="team-hero">
        <div className="section-container">
          <span className="section-label">
            WAYAHE TAMPIL
          </span>

          <h1>
            Meet the Minds
            <br />
            <span>Behind MECHORA.</span>
          </h1>

          <p>
            Tim mahasiswa yang berkolaborasi dalam mengembangkan
            solusi teknologi untuk mendukung transformasi
            pemeliharaan mesin industri.
          </p>
        </div>
      </section>

      <section className="team-members">
        <div className="section-container">
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <article
                className="team-card"
                key={member.name}
                style={{
                  animationDelay: `${index * 0.12}s`,
                }}
              >
                <div className="team-photo">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                    />
                  ) : (
                    <span>{member.initials}</span>
                  )}
                </div>

                <h3>{member.name}</h3>

                {member.role && (
                  <p className="team-role">
                    {member.role}
                  </p>
                )}

                <span className="team-university">
                  UIN Salatiga
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-story">
        <div className="section-container">
          <span className="section-label">
            Our Journey
          </span>

          <h2>Different Minds. One Vision.</h2>

          <p>
            MECHORA dikembangkan melalui kolaborasi tim
            WAYAHE TAMPIL dari Universitas Islam Negeri
            Salatiga. Proyek ini berfokus pada pemanfaatan
            AI Agent untuk mendukung pemeliharaan mesin
            industri dengan tetap mengutamakan kendali manusia.
          </p>

          <div className="competition-info">
            <h3>Tech League 2026</h3>

            <p>Software Development Competition</p>

            <span>
              Agentic Era: Human-AI Collaboration
              in the Digital Economy
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Team