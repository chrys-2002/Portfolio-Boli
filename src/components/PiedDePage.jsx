import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const PiedDePage = () => {
  const reseaux = [
    { icone: <FaGithub />, lien: 'https://github.com/' },
    { icone: <FaLinkedin />, lien: 'https://linkedin.com/' },
    { icone: <FaTwitter />, lien: 'https://twitter.com/' },
  ]

  return (
    <footer style={{
      padding: '3rem 2rem',
      background: '#0d0d1a',
      borderTop: '1px solid rgba(0,212,255,0.1)',
      textAlign: 'center'
    }}>

      <motion.span
        whileHover={{ textShadow: '0 0 15px #00d4ff' }}
        style={{ fontSize: '1.8rem', fontWeight: 900, color: '#00d4ff', cursor: 'pointer', display: 'block', marginBottom: '1.5rem' }}
      >
        Bi Chrys.
      </motion.span>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
        {reseaux.map((r, i) => (
          <motion.a
            key={i}
            href={r.lien}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4, color: '#00d4ff' }}
            style={{
              color: '#a0aec0', fontSize: '1.4rem',
              transition: 'color 0.3s'
            }}
          >
            {r.icone}
          </motion.a>
        ))}
      </div>

      <p style={{ color: '#4a5568', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} — Fait avec ❤️ par <span style={{ color: '#00d4ff' }}>BOLI</span>
      </p>

    </footer>
  )
}

export default PiedDePage