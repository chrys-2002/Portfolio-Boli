import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const Accueil = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const [texteIndex, setTexteIndex] = useState(0)
  const metiers = ['Développeur Full Stack', 'Designer UI/UX', "Créateur d'expériences", 'Passionné du web']

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [12, -12]), { stiffness: 120, damping: 25 })
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-12, 12]), { stiffness: 120, damping: 25 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTexteIndex(i => (i + 1) % metiers.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      ref={ref}
      id="accueil"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
    >
      <motion.div style={{ y, opacity, zIndex: 1, perspective: 1200, width: '100%', display: 'flex', justifyContent: 'center', padding: '0 2rem' }}>
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="glass"
          whileHover={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          sx={{
            textAlign: 'center',
            padding: '4rem 5rem',
            borderRadius: '30px',
            maxWidth: '800px',
            width: '100%',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{
            textAlign: 'center', padding: '4rem 5rem',
            borderRadius: '30px', maxWidth: '800px',
            width: '100%', position: 'relative', overflow: 'hidden'
          }}>

            {/* Ligne reflet haut */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)'
            }} />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ color: '#00d4ff', fontSize: '0.8rem', letterSpacing: '6px', marginBottom: '1.2rem' }}
            >
              BONJOUR, JE SUIS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
            >
              Bi Saint Chryst Fortune <br />
              <span style={{
                color: 'transparent', WebkitTextStroke: '2px #00d4ff',
                textShadow: '0 0 50px rgba(0,212,255,0.4)', display: 'inline-block'
              }}>
                Boli
              </span>
            </motion.h1>

            <div style={{ height: '2rem', marginBottom: '2.5rem', overflow: 'hidden' }}>
              <motion.p
                key={texteIndex}
                initial={{ y: 35, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -35, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ color: '#a0aec0', fontSize: '1.1rem' }}
              >
                {metiers[texteIndex]}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <motion.a href="#projets" className="btn-glass-primary" whileTap={{ scale: 0.95 }}>
                Voir mes projets ✦
              </motion.a>
              <motion.a href="#contact" className="btn-glass" whileTap={{ scale: 0.95 }}>
                Me contacter →
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Indicateur scroll */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}
      >
        <div style={{ width: '1px', height: '50px', background: 'linear-gradient(to bottom, #00d4ff, transparent)' }} />
      </motion.div>
    </section>
  )
}

export default Accueil