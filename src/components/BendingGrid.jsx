import { useEffect, useRef } from 'react'
import '../styles/BendingGrid.css'

function BendingGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width
    let height
    let animationId
    let time = 0

    const spacing = 48
    const resolution = 8

    const mouse = {
      x: window.innerWidth * 0.7,
      y: window.innerHeight * 0.5,
    }

    const target = { ...mouse }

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
    }

    function handleMouseMove(event) {
      target.x = event.clientX
      target.y = event.clientY
    }

    function distort(x, y) {
      const dx = x - mouse.x
      const dy = y - mouse.y

      const distance = Math.sqrt(dx * dx + dy * dy)

      const radius = Math.min(width * 0.4, 400)

      const influence =
        Math.exp(-(distance * distance) / (radius * radius))

      const strength = 0.65 + Math.sin(time) * 0.08

      return {
        x: x + dx * influence * strength,
        y: y + dy * influence * strength,
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      mouse.x += (target.x - mouse.x) * 0.045
      mouse.y += (target.y - mouse.y) * 0.045

      time += 0.012

      ctx.strokeStyle = 'rgba(23, 23, 23, 0.14)'
      ctx.lineWidth = 0.8

      ctx.beginPath()

      // Vertical grid lines
      for (let x = -spacing; x <= width + spacing; x += spacing) {
        for (let y = -spacing; y <= height + spacing; y += resolution) {
          const point = distort(x, y)

          if (y === -spacing) {
            ctx.moveTo(point.x, point.y)
          } else {
            ctx.lineTo(point.x, point.y)
          }
        }
      }

      // Horizontal grid lines
      for (let y = -spacing; y <= height + spacing; y += spacing) {
        for (let x = -spacing; x <= width + spacing; x += resolution) {
          const point = distort(x, y)

          if (x === -spacing) {
            ctx.moveTo(point.x, point.y)
          } else {
            ctx.lineTo(point.x, point.y)
          }
        }
      }

      ctx.stroke()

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

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="bending-grid"
      aria-hidden="true"
    />
  )
}

export default BendingGrid