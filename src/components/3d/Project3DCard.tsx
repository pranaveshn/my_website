import React, { useRef } from 'react'

interface Project3DCardProps {
  children: React.ReactNode
  accentColor?: string
  intensity?: number
}

export default function Project3DCard({
  children,
  accentColor = '#1D4ED8',
  intensity = 6.5,
}: Project3DCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const glareRef = useRef<HTMLDivElement | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = -((y - centerY) / centerY) * intensity
    const rotateY = ((x - centerX) / centerX) * intensity

    containerRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`
    containerRef.current.style.boxShadow = `0 24px 48px -14px rgba(17, 19, 24, 0.16), 0 0 0 1px ${accentColor}30`

    if (glareRef.current) {
      const glareX = ((x / rect.width) * 100).toFixed(1)
      const glareY = ((y / rect.height) * 100).toFixed(1)
      glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, ${accentColor}16 0%, transparent 60%)`
      glareRef.current.style.opacity = '1'
    }
  }

  const handleMouseLeave = () => {
    if (!containerRef.current) return
    containerRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    containerRef.current.style.boxShadow = 'none'
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={containerRef}
      className="project-3d-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease',
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      <div ref={glareRef} className="project-3d-glare" />
      <div className="project-3d-content">{children}</div>
    </div>
  )
}
