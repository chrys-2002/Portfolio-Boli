import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const liens = ['Accueil', 'A Propos', 'Projets', 'Contact']

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 1000,
        padding: '1rem 2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: scrolled ? 'rgba(10,10,15,0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(25px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(25px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,212,255,0.1)' : 'none',
        transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }}
    >
      <motion.span
        whileHover={{ textShadow: '0 0 20px #00d4ff', scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        style={{ fontSize: '1.5rem', fontWeight: 900, color: '#00d4ff' }}
      >
        Bi Chrys.
      </motion.span>

      <ul style={{ display: 'flex', gap: '0.5rem', listStyle: 'none' }}>
        {liens.map((lien) => (
          <motion.li key={lien} whileHover={{ y: -1 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            <motion.a
              href={`#${lien.toLowerCase().replace(' ', '-')}`}
              whileHover={{ color: '#00d4ff' }}
              style={{
                color: '#a0aec0', fontSize: '0.9rem', fontWeight: 500,
                padding: '0.5rem 1rem', borderRadius: '50px',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(0,212,255,0.08)'
                e.currentTarget.style.backdropFilter = 'blur(10px)'
                e.currentTarget.style.border = '1px solid rgba(0,212,255,0.2)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.backdropFilter = 'none'
                e.currentTarget.style.border = '1px solid transparent'
              }}
            >
              {lien}
            </motion.a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  )
}

export default Navigation