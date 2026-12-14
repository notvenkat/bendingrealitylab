import { useEffect, useRef } from 'react'

function ParticleNetwork() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width
    let height
    let particles = []
    let animationId

    const connectionDistance = 185
    const mouseRadius = 220

    const mouse = {
      x: null,
      y: null,
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    function resize() {
      width = window.innerWidth
      height = window.innerHeight

      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      createParticles()
    }

    function createParticles() {
      const count = Math.min(
        220,
        Math.max(45, Math.floor((width * height) / 14000))
      )

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,

        radius: Math.random() * 1.5 + 0.8,

        highlighted: Math.random() < 0.08,
      }))
    }

    function handleMouseMove(event) {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    function handleMouseLeave() {
      mouse.x = null
      mouse.y = null
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      // Update particle positions
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1
        }

        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1
        }
      })

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]

          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) * 0.22

            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)

            ctx.strokeStyle = `rgba(246, 245, 240, ${opacity})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      // Draw particles and cursor interactions
      particles.forEach((particle) => {
        let active = false

        if (mouse.x !== null && mouse.y !== null) {
          const dx = particle.x - mouse.x
          const dy = particle.y - mouse.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < mouseRadius) {
            active = true

            const opacity =
              (1 - distance / mouseRadius) * 0.55

            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(mouse.x, mouse.y)

            ctx.strokeStyle = `rgba(244, 93, 34, ${opacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        ctx.beginPath()

        ctx.arc(
          particle.x,
          particle.y,
          active ? particle.radius * 1.4 : particle.radius,
          0,
          Math.PI * 2
        )

        ctx.fillStyle =
          particle.highlighted || active
            ? 'rgba(244, 93, 34, 0.9)'
            : 'rgba(246, 245, 240, 0.45)'

        ctx.fill()
      })

      if (!reducedMotion.matches) {
        animationId = requestAnimationFrame(draw)
      }
    }

    function handleResize() {
      resize()

      if (reducedMotion.matches) {
        draw()
      }
    }

    resize()
    draw()

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handleMouseMove)
    document.addEventListener('pointerleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)

      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMouseMove)
      document.removeEventListener('pointerleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particle-network"
      aria-hidden="true"
    />
  )
}

export default ParticleNetwork