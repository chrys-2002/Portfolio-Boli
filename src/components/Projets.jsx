import { motion } from 'framer-motion'

const projets = [
  {
    titre: 'Projet 1',
    description: 'Une application web moderne avec React et Node.js.',
    tags: ['React', 'Node.js', 'MongoDB'],
    lien: '#',
    image: 'images/appli-web.jpg'  // ← mets le nom exact de ton fichier
  },
  {
    titre: 'Projet 2',
    description: 'Dashboard analytique avec visualisation de données.',
    tags: ['React', 'Chart.js', 'API'],
    lien: '#',
    image: 'images/dashboard.jpg'  // ← mets le nom exact de ton fichier
  },
  {
    titre: 'Projet 3',
    description: 'Application mobile cross-platform.',
    tags: ['React Native', 'Firebase'],
    lien: '#',
    image: 'images/cross-plateform.jpg'  // ← mets le nom exact de ton fichier
  },
]

const Projets = () => {
  return (
    <section id="projets" style={{
      minHeight: '100vh',
      padding: '100px 2rem',
      background: '#0a0a0f'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: '#00d4ff', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>MES RÉALISATIONS</p>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800 }}>
            Mes <span style={{ color: '#00d4ff' }}>Projets</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {projets.map((projet, i) => (
            <motion.div
              key={projet.titre}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8, boxShadow: '0 0 30px rgba(0,212,255,0.2)' }}
              style={{
                background: '#111122',
                border: '1px solid rgba(0,212,255,0.15)',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <img
                src={projet.image}
                alt={projet.titre}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover'
                }}
              />

              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.75rem' }}>{projet.titre}</h3>
                <p style={{ color: '#a0aec0', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{projet.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {projet.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '0.3rem 0.8rem',
                      background: 'rgba(0,212,255,0.1)',
                      color: '#00d4ff',
                      borderRadius: '50px',
                      fontSize: '0.8rem',
                      fontWeight: 500
                    }}>{tag}</span>
                  ))}
                </div>

                <motion.a
                  href={projet.lien}
                  whileHover={{ x: 5 }}
                  style={{ color: '#00d4ff', fontWeight: 600, fontSize: '0.9rem' }}
                >
                  Voir le projet →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projets