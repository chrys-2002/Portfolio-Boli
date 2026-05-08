import { motion } from 'framer-motion'
import { useState } from 'react'

const competences = [
  { nom: 'React', niveau: 90, icone: '⚛️' },
  { nom: 'JavaScript', niveau: 85, icone: '🟨' },
  { nom: 'Node.js', niveau: 75, icone: '🟢' },
  { nom: 'UI/UX Design', niveau: 80, icone: '🎨' },
  { nom: 'MongoDB', niveau: 70, icone: '🍃' },
]

const APropos = () => {
  const [actif, setActif] = useState(null)

  return (
    <section id="a-propos" style={{
      minHeight: '100vh',
      padding: '100px 2rem',
      background: 'linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 100%)'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: '#00d4ff', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>QUI SUIS-JE</p>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800 }}>
            À <span style={{ color: '#00d4ff' }}>Propos</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p style={{ color: '#a0aec0', lineHeight: 1.9, marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              Passionné par le développement web et le design, je crée des expériences digitales modernes et performantes.
            </p>
            <p style={{ color: '#a0aec0', lineHeight: 1.9, fontSize: '1.05rem' }}>
              Mon objectif est de transformer des idées en produits concrets, alliant esthétique et fonctionnalité.
            </p>

            <motion.a
              href="#"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0,212,255,0.4)', backgroundColor: 'rgba(0,212,255,0.1)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'inline-block', marginTop: '2rem',
                padding: '0.9rem 2rem', background: 'transparent',
                border: '1px solid #00d4ff', color: '#00d4ff',
                borderRadius: '50px', fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Télécharger CV ↓
            </motion.a>
          </motion.div>

          {/* Compétences */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {competences.map((comp, i) => (
              <motion.div
                key={comp.nom}
                onHoverStart={() => setActif(comp.nom)}
                onHoverEnd={() => setActif(null)}
                style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                  <motion.span
                    animate={{ color: actif === comp.nom ? '#00d4ff' : '#ffffff' }}
                    transition={{ duration: 0.2 }}
                    style={{ fontWeight: 600, fontSize: '0.95rem' }}
                  >
                    {comp.icone} {comp.nom}
                  </motion.span>
                  <motion.span
                    animate={{
                      color: actif === comp.nom ? '#ffffff' : '#00d4ff',
                      scale: actif === comp.nom ? 1.2 : 1
                    }}
                    style={{ fontWeight: 700, fontSize: '0.9rem' }}
                  >
                    {comp.niveau}%
                  </motion.span>
                </div>

                {/* Barre de fond */}
                <div style={{ background: 'rgba(0,212,255,0.08)', borderRadius: '50px', height: '8px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${comp.niveau}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                    animate={{
                      boxShadow: actif === comp.nom ? '0 0 15px rgba(0,212,255,0.8)' : '0 0 5px rgba(0,212,255,0.3)'
                    }}
                    style={{
                      height: '100%', borderRadius: '50px',
                      background: 'linear-gradient(90deg, #00d4ff, #0099cc)',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default APropos