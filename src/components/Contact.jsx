import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <section id="contact" style={{
      minHeight: '100vh',
      padding: '100px 2rem',
      background: 'linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 100%)'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: '#00d4ff', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>TRAVAILLONS ENSEMBLE</p>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800 }}>
            Me <span style={{ color: '#00d4ff' }}>Contacter</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: '#111122',
            border: '1px solid rgba(0,212,255,0.15)',
            borderRadius: '20px',
            padding: '3rem'
          }}
        >
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', color: '#a0aec0', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Nom</label>
            <input
              type="text"
              placeholder="Ton nom"
              style={{
                width: '100%', padding: '0.9rem 1.2rem',
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: '10px', color: '#fff',
                fontSize: '1rem', outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={e => e.target.style.borderColor = '#00d4ff'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.2)'}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', color: '#a0aec0', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email</label>
            <input
              type="email"
              placeholder="ton@email.com"
              style={{
                width: '100%', padding: '0.9rem 1.2rem',
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: '10px', color: '#fff',
                fontSize: '1rem', outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={e => e.target.style.borderColor = '#00d4ff'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.2)'}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', color: '#a0aec0', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Message</label>
            <textarea
              placeholder="Ton message..."
              rows={5}
              style={{
                width: '100%', padding: '0.9rem 1.2rem',
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: '10px', color: '#fff',
                fontSize: '1rem', outline: 'none',
                resize: 'vertical', transition: 'border-color 0.3s'
              }}
              onFocus={e => e.target.style.borderColor = '#00d4ff'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.2)'}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(0,212,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              width: '100%', padding: '1rem',
              background: '#00d4ff', color: '#0a0a0f',
              border: 'none', borderRadius: '50px',
              fontWeight: 700, fontSize: '1rem', cursor: 'pointer'
            }}
          >
            Envoyer le message →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact