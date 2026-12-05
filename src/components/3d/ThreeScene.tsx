import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0, 8.5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Primary architectural 3D cluster positioned to frame content cleanly
    const cluster = new THREE.Group()
    cluster.position.set(2.4, 0.2, 0)
    scene.add(cluster)

    // Outer geodesic icosahedron in Signal Cobalt
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      roughness: 0.25,
      metalness: 0.7,
    })
    const outerMesh = new THREE.Mesh(outerGeo, outerMat)
    cluster.add(outerMesh)

    // Solid inner faceted core with subtle metallic sheen
    const coreGeo = new THREE.OctahedronGeometry(0.95, 0)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.12,
      roughness: 0.2,
      metalness: 0.85,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    cluster.add(coreMesh)

    // Inner wireframe cage in Carbon Ink
    const cageGeo = new THREE.OctahedronGeometry(1.18, 0)
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x111318,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    })
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    cluster.add(cageMesh)

    // Dual precision orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.65, 0.018, 16, 120)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.28,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI / 2.5
    ring1.rotation.y = Math.PI / 6
    cluster.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.15, 0.012, 16, 120)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.2,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI / 3
    ring2.rotation.y = -Math.PI / 5
    cluster.add(ring2)

    // Subtle secondary 3D node on the opposite side for spatial balance
    const secondaryGeo = new THREE.TetrahedronGeometry(0.75, 0)
    const secondaryMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    })
    const secondaryMesh = new THREE.Mesh(secondaryGeo, secondaryMat)
    secondaryMesh.position.set(-4.2, -1.6, -1.5)
    scene.add(secondaryMesh)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0x1d4ed8, 1.8)
    keyLight.position.set(5, 6, 5)
    scene.add(keyLight)

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let scrollProgress = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 0.9
      mouse.targetY = (event.clientY / window.innerHeight - 0.5) * 0.9
    }

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress = window.scrollY / maxScroll
    }

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      cluster.position.x = w < 768 ? 0 : 2.4
    }

    handleResize()
    handleScroll()

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    let animationFrameId: number
    const animate = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.06
      mouse.y += (mouse.targetY - mouse.y) * 0.06

      outerMesh.rotation.y += 0.0022
      outerMesh.rotation.x += 0.001
      coreMesh.rotation.y -= 0.0035
      cageMesh.rotation.y -= 0.0035
      cageMesh.rotation.z += 0.0018
      ring1.rotation.z += 0.0018
      ring2.rotation.z -= 0.0014

      secondaryMesh.rotation.x += 0.003
      secondaryMesh.rotation.y += 0.002

      // Scroll-driven 3D spatial choreography
      cluster.rotation.y = mouse.x + scrollProgress * Math.PI * 1.4
      cluster.rotation.x = mouse.y + scrollProgress * 0.65
      cluster.position.y = 0.2 - scrollProgress * 1.1
      camera.position.z = 8.5 - Math.sin(scrollProgress * Math.PI) * 1.2

      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      outerGeo.dispose()
      outerMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      secondaryGeo.dispose()
      secondaryMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="three-global-canvas"
      aria-hidden="true"
    />
  )
}
