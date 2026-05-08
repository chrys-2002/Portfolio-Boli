import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const Curseur = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = e => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)

    const addHover = () => setHovered(true)
    const removeHover = () => setHovered(false)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <motion.div
        animate={{ x: pos.x - 6, y: pos.y - 6 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '12px', height: '12px',
          background: '#00d4ff', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 9999,
          boxShadow: '0 0 10px #00d4ff'
        }}
      />
      <motion.div
        animate={{ x: pos.x - 20, y: pos.y - 20, scale: hovered ? 1.8 : 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '40px', height: '40px',
          border: '1px solid rgba(0,212,255,0.5)',
          borderRadius: '50%', pointerEvents: 'none',
          zIndex: 9999
        }}
      />
    </>
  )
}

export default Curseur