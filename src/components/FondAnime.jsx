import { useEffect, useRef } from 'react'

const FondAnime = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particules = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Création des particules
    for (let i = 0; i < 80; i++) {
      particules.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Orbes lumineux
      const time = Date.now() * 0.001
      const orbes = [
        { x: canvas.width * 0.2 + Math.sin(time * 0.3) * 150, y: canvas.height * 0.3 + Math.cos(time * 0.2) * 100, r: 400, color: 'rgba(0,212,255,0.06)' },
        { x: canvas.width * 0.8 + Math.cos(time * 0.25) * 120, y: canvas.height * 0.7 + Math.sin(time * 0.3) * 80, r: 350, color: 'rgba(0,80,255,0.05)' },
        { x: canvas.width * 0.5 + Math.sin(time * 0.4) * 80, y: canvas.height * 0.5 + Math.cos(time * 0.35) * 60, r: 250, color: 'rgba(0,150,255,0.04)' },
      ]

      orbes.forEach(o => {
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r)
        grad.addColorStop(0, o.color)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // Connexions entre particules proches
      particules.forEach((p, i) => {
        particules.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
      })

      // Particules
      particules.forEach(p => {
        p.pulse += 0.02
        const opacite = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,212,255,${opacite})`
        ctx.shadowBlur = 8
        ctx.shadowColor = '#00d4ff'
        ctx.fill()
        ctx.shadowBlur = 0

        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
      })

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        zIndex: 0, pointerEvents: 'none',
        opacity: 0.9
      }}
    />
  )
}

export default FondAnime