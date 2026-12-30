import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, MousePointer2, Box } from 'lucide-react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export type ViewMode = 'assembly' | 'exploded' | 'heat'
export type SensorFocus = 'temperature' | 'rpm' | 'vibration'

type Props = {
  id: string
  color: string
  name: string
  temperature: number
  mode: ViewMode
  focus: SensorFocus
  onFocus: (sensor: SensorFocus) => void
}

function MonitoringScene({ id, color, name, temperature, mode, focus, onFocus }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<OrbitControls | null>(null)
  const spinning = useRef(false)
  const view = useRef({ mode, temperature, reducedMotion: false })
  const hotspots = useRef<Record<SensorFocus, HTMLButtonElement | null>>({ temperature: null, rpm: null, vibration: null })
  const [autoRotate, setAutoRotate] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReducedMotion(media.matches)
      if (media.matches) setAutoRotate(false)
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    view.current = { mode, temperature, reducedMotion }
  }, [mode, temperature, reducedMotion])

  useEffect(() => {
    spinning.current = autoRotate && !reducedMotion
    if (controlsRef.current) controlsRef.current.autoRotate = spinning.current
  }, [autoRotate, reducedMotion])

  useEffect(() => {
    const container = host.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      setUnavailable(true)
      return
    }
    setUnavailable(false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.32
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.set(5.6, 4.1, 8.5)

    const controls = new OrbitControls(camera, renderer.domElement)
    controlsRef.current = controls
    controls.target.set(0, 1.05, 0)
    controls.enableDamping = true
    controls.dampingFactor = 0.075
    controls.enablePan = false
    controls.minDistance = 6
    controls.maxDistance = 18
    controls.maxPolarAngle = Math.PI / 2 - 0.06
    controls.autoRotate = spinning.current
    controls.autoRotateSpeed = 0.75
    controls.update()
    controls.saveState()

    scene.add(new THREE.HemisphereLight(0xc3e7ff, 0x132032, 2.5))
    const light = new THREE.DirectionalLight(0xe4f1ff, 3.5)
    light.position.set(5, 8, 6)
    scene.add(light)
    const rim = new THREE.DirectionalLight(0x00e8d7, 3)
    rim.position.set(-6, 3, -5)
    scene.add(rim)
    const fill = new THREE.DirectionalLight(0x648bdc, 1.3)
    fill.position.set(0, 4, -5)
    scene.add(fill)

    const metal = new THREE.MeshStandardMaterial({ color: 0x738b9c, metalness: 0.68, roughness: 0.3 })
    const edge = new THREE.MeshStandardMaterial({ color: 0xb6cbd7, metalness: 0.72, roughness: 0.26 })
    const dark = new THREE.MeshStandardMaterial({ color: 0x22394b, metalness: 0.55, roughness: 0.42 })
    const teal = new THREE.MeshStandardMaterial({ color: 0x087e84, metalness: 0.55, roughness: 0.33 })
    const rubber = new THREE.MeshStandardMaterial({ color: 0x101b27, metalness: 0.15, roughness: 0.75 })
    const signal = new THREE.MeshBasicMaterial({ color })
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x1a8c98, transparent: true, opacity: 0.32 })

    const model = new THREE.Group()
    scene.add(model)

    function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = model) {
      const part = new THREE.Mesh(geometry, material)
      part.position.set(x, y, z)
      parent.add(part)
      return part
    }
    function box(w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, parent: THREE.Object3D = model) {
      return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent)
    }
    function cylinder(radius: number, length: number, x: number, y: number, z: number, mat: THREE.Material, axis: 'x' | 'y' | 'z' = 'x', segments = 48, parent: THREE.Object3D = model) {
      const part = mesh(new THREE.CylinderGeometry(radius, radius, length, segments), mat, x, y, z, parent)
      if (axis === 'x') part.rotation.z = Math.PI / 2
      if (axis === 'z') part.rotation.x = Math.PI / 2
      return part
    }
    function ring(radius: number, tube: number, x: number, y: number, z: number, mat: THREE.Material, axis: 'x' | 'y' | 'z' = 'x', parent: THREE.Object3D = model) {
      const part = mesh(new THREE.TorusGeometry(radius, tube, 10, 64), mat, x, y, z, parent)
      if (axis === 'x') part.rotation.y = Math.PI / 2
      if (axis === 'y') part.rotation.x = Math.PI / 2
      return part
    }
    function bolts(x: number, y: number, radius: number, count = 8, parent: THREE.Object3D = model) {
      for (let i = 0; i < count; i++) {
        const a = i / count * Math.PI * 2
        cylinder(0.067, 0.13, x, y + Math.cos(a) * radius, Math.sin(a) * radius, edge, 'x', 6, parent)
      }
    }

    box(5.7, 0.18, 2.36, 0, 0.27, 0, dark)
    box(5.5, 0.075, 2.18, 0, 0.39, 0, metal)
    for (const z of [-0.94, 0.94]) {
      box(5.35, 0.13, 0.15, 0, 0.49, z, dark)
      for (const x of [-2.46, -0.83, 0.83, 2.46]) {
        cylinder(0.09, 0.1, x, 0.52, z, edge, 'y', 6)
      }
    }
    for (const x of [-1.82, -0.72, 1.45, 2.04]) {
      box(0.42, 0.48, 1.24, x, 0.66, 0, metal)
      box(0.59, 0.1, 1.62, x, 0.46, 0, dark)
    }

    const motorStart = model.children.length
    cylinder(0.81, 1.72, -1.32, 1.36, 0, teal)
    cylinder(0.85, 0.16, -2.25, 1.36, 0, metal)
    cylinder(0.74, 0.18, -2.4, 1.36, 0, dark)
    cylinder(0.88, 0.2, -0.42, 1.36, 0, metal)
    cylinder(0.74, 0.13, -0.28, 1.36, 0, edge)
    ring(0.76, 0.035, -0.17, 1.36, 0, teal)
    bolts(-0.15, 1.36, 0.68)
    bolts(-2.46, 1.36, 0.63)

    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2
      const fin = box(1.54, 0.19, 0.075, -1.33, 1.36 + Math.cos(a) * 0.85, Math.sin(a) * 0.85, metal)
      fin.rotation.x = a
    }
    box(0.85, 0.26, 0.64, -1.4, 2.24, 0, dark)
    box(0.94, 0.07, 0.72, -1.4, 2.4, 0, edge)
    box(0.31, 0.14, 0.2, -1.4, 2.45, 0.17, teal)
    for (let i = 0; i < 5; i++) box(0.095, 0.075, 0.76, -1.72 + i * 0.16, 2.46, 0, dark)

    const motorEnd = model.children.length
    cylinder(0.18, 1.04, 0.24, 1.36, 0, edge)
    const moving = new THREE.Group()
    moving.position.set(0.36, 1.36, 0)
    model.add(moving)
    cylinder(0.34, 0.3, -0.06, 0, 0, dark, 'x', 32, moving)
    cylinder(0.36, 0.11, -0.12, 0, 0, edge, 'x', 32, moving)
    cylinder(0.36, 0.11, 0.13, 0, 0, edge, 'x', 32, moving)
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2
      cylinder(0.065, 0.25, 0.02, Math.cos(a) * 0.27, Math.sin(a) * 0.27, rubber, 'x', 6, moving)
    }

    const couplingEnd = model.children.length
    const identity = (id + ' ' + name).toLowerCase()
    const type = /fan|blower/.test(identity) || id.startsWith('FAN') ? 'FAN'
      : /pump/.test(identity) || id.startsWith('PMP') ? 'PMP'
      : /compressor/.test(identity) || id.startsWith('CMP') ? 'CMP'
      : 'MTR'
    const wheel = new THREE.Group()
    wheel.position.set(1.7, 1.36, 0)
    model.add(wheel)

    if (type === 'FAN') {
      ring(0.98, 0.16, 1.7, 1.36, 0, dark)
      ring(0.98, 0.05, 1.93, 1.36, 0, edge)
      cylinder(0.25, 0.43, 0, 0, 0, edge, 'x', 32, wheel)
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2
        const blade = box(0.13, 0.7, 0.27, 0, Math.cos(a) * 0.55, Math.sin(a) * 0.55, metal, wheel)
        blade.rotation.x = a + 0.27
      }
      bolts(1.97, 1.36, 0.98, 10)
      box(0.28, 0.65, 1.38, 1.7, 0.62, 0, dark)
    } else if (type === 'PMP') {
      cylinder(0.84, 0.64, 1.45, 1.36, 0, teal)
      cylinder(0.93, 0.14, 1.86, 1.36, 0, metal)
      cylinder(0.7, 0.15, 1.99, 1.36, 0, dark)
      ring(0.76, 0.055, 2.0, 1.36, 0, edge)
      bolts(2.05, 1.36, 0.76, 10)
      cylinder(0.35, 0.56, 2.27, 1.36, 0, metal)
      cylinder(0.46, 0.14, 2.58, 1.36, 0, edge)
      cylinder(0.25, 0.02, 2.66, 1.36, 0, rubber)
      ring(0.33, 0.024, 2.68, 1.36, 0, edge)
      cylinder(0.34, 0.84, 1.44, 2.23, -0.12, metal, 'y')
      cylinder(0.47, 0.14, 1.44, 2.69, -0.12, edge, 'y')
      cylinder(0.23, 0.025, 1.44, 2.77, -0.12, rubber, 'y')
    } else if (type === 'CMP') {
      box(1.43, 1.42, 1.35, 1.52, 1.37, 0, teal)
      box(1.54, 0.17, 1.48, 1.52, 2.13, 0, metal)
      cylinder(0.58, 0.22, 2.3, 1.36, 0, edge)
      bolts(2.47, 1.36, 0.46)
      for (let i = 0; i < 5; i++) box(1.16, 0.07, 1.4, 1.52, 0.87 + i * 0.2, 0, metal)
      cylinder(0.26, 0.52, 1.42, 2.48, -0.14, dark, 'y')
      cylinder(0.39, 0.1, 1.42, 2.78, -0.14, edge, 'y')
    } else {
      cylinder(0.72, 1.25, 1.46, 1.36, 0, dark)
      cylinder(0.76, 0.14, 0.76, 1.36, 0, metal)
      cylinder(0.78, 0.17, 2.18, 1.36, 0, metal)
      cylinder(0.56, 0.14, 2.34, 1.36, 0, edge)
      bolts(2.45, 1.36, 0.49)
      cylinder(0.19, 0.57, 2.62, 1.36, 0, edge)
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2
        const fin = box(1.13, 0.12, 0.09, 1.46, 1.36 + Math.cos(a) * 0.74, Math.sin(a) * 0.74, metal)
        fin.rotation.x = a
      }
    }

    const pieces = [...model.children]
    const motorSection = new THREE.Group()
    const couplingSection = new THREE.Group()
    const loadSection = new THREE.Group()
    model.add(motorSection, couplingSection, loadSection)
    pieces.slice(motorStart, motorEnd).forEach((part) => motorSection.add(part))
    pieces.slice(motorEnd, couplingEnd).forEach((part) => couplingSection.add(part))
    pieces.slice(couplingEnd).forEach((part) => loadSection.add(part))

    const heatMaterial = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.18, roughness: 0.55 })
    const heatedParts: { part: THREE.Mesh; material: THREE.Material | THREE.Material[] }[] = []
    ;[motorSection, couplingSection, loadSection].forEach((section) => {
      section.traverse((object) => {
        if (object instanceof THREE.Mesh) heatedParts.push({ part: object, material: object.material })
      })
    })
    const coldColor = new THREE.Color('#377aff')
    const middleColor = new THREE.Color('#18d9be')
    const hotColor = new THREE.Color('#ff452e')
    let lastMode: ViewMode | undefined
    let lastTemp = NaN

    const alertRing = ring(0.97, 0.012, -0.01, 1.36, 0, signal, 'x', couplingSection)
    const outerRing = ring(1.05, 0.012, -0.04, 1.36, 0, signal, 'x', couplingSection)
    const sensorPositions: { key: SensorFocus; parent: THREE.Group; point: THREE.Vector3 }[] = [
      { key: 'temperature', parent: motorSection, point: new THREE.Vector3(-1.35, 2.65, 0.14) },
      { key: 'rpm', parent: couplingSection, point: new THREE.Vector3(0.34, 1.78, 0.42) },
      { key: 'vibration', parent: loadSection, point: new THREE.Vector3(1.8, 2.05, 0.78) },
    ]
    const probeMaterial = new THREE.MeshBasicMaterial({ color: '#8ffbf3' })
    sensorPositions.forEach(({ parent, point }) => {
      mesh(new THREE.SphereGeometry(0.055, 12, 8), probeMaterial, point.x, point.y, point.z, parent)
    })
    const sensorLight = new THREE.PointLight(color, 1.8, 2.4)
    sensorLight.position.set(-0.52, 2.05, 0.77)
    motorSection.add(sensorLight)

    const grid = new THREE.GridHelper(14, 28, 0x286371, 0x1b4654)
    grid.position.y = 0.02
    scene.add(grid)
    for (const r of [3.05, 3.24]) {
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= 96; i++) {
        const a = i / 96 * Math.PI * 2
        points.push(new THREE.Vector3(Math.cos(a) * r, 0.065, Math.sin(a) * r))
      }
      scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial))
    }

    const resize = () => {
      const width = Math.max(1, container.clientWidth)
      const height = Math.max(1, container.clientHeight)
      camera.aspect = width / height
      camera.fov = width / height < 1.2 ? 40 : 35
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    resize()
    let visible = true
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(container)
    let frame = 0
    let last = performance.now()
    let elapsed = 0

    const projected = new THREE.Vector3()
    const orbitPosition = new THREE.Spherical()
    const orbitOffset = new THREE.Vector3()
    renderer.domElement.tabIndex = 0
    renderer.domElement.removeAttribute('aria-hidden')
    renderer.domElement.setAttribute('aria-label', '3D machine. Arrow keys rotate, plus and minus zoom.')
    const onKeyDown = (event: KeyboardEvent) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-'].includes(event.key)) return
      event.preventDefault()
      orbitOffset.copy(camera.position).sub(controls.target)
      orbitPosition.setFromVector3(orbitOffset)
      if (event.key === 'ArrowLeft') orbitPosition.theta -= 0.12
      if (event.key === 'ArrowRight') orbitPosition.theta += 0.12
      if (event.key === 'ArrowUp') orbitPosition.phi -= 0.10
      if (event.key === 'ArrowDown') orbitPosition.phi += 0.10
      if (event.key === '+' || event.key === '=') orbitPosition.radius *= 0.9
      if (event.key === '-') orbitPosition.radius *= 1.1
      orbitPosition.phi = THREE.MathUtils.clamp(orbitPosition.phi, 0.1, controls.maxPolarAngle)
      orbitPosition.radius = THREE.MathUtils.clamp(orbitPosition.radius, controls.minDistance, controls.maxDistance)
      camera.position.copy(orbitOffset.setFromSpherical(orbitPosition).add(controls.target))
      controls.update()
    }
    renderer.domElement.addEventListener('keydown', onKeyDown)

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate)
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible || document.hidden) return
      const state = view.current
      const exploded = state.mode === 'exploded'
      const animation = state.reducedMotion ? 1 : 1 - Math.exp(-delta * 5)
      motorSection.position.x = THREE.MathUtils.lerp(motorSection.position.x, exploded ? -1.02 : 0, animation)
      loadSection.position.x = THREE.MathUtils.lerp(loadSection.position.x, exploded ? 1.10 : 0, animation)
      couplingSection.position.y = THREE.MathUtils.lerp(couplingSection.position.y, exploded ? 0.50 : 0, animation)
      if (state.mode !== lastMode || state.temperature !== lastTemp) {
        const heat = THREE.MathUtils.clamp(state.temperature / 100, 0, 1)
        heatMaterial.color.copy(heat < 0.5 ? coldColor : middleColor).lerp(heat < 0.5 ? middleColor : hotColor, heat < 0.5 ? heat * 2 : (heat - 0.5) * 2)
        heatMaterial.emissive.copy(heatMaterial.color).multiplyScalar(0.12)
        heatedParts.forEach(({ part, material }) => { part.material = state.mode === 'heat' ? heatMaterial : material })
        lastMode = state.mode
        lastTemp = state.temperature
      }
      if (spinning.current) {
        elapsed += delta
        moving.rotation.x += delta * 1.2
        if (type === 'FAN') wheel.rotation.x += delta * 1.9
        const scale = 1 + Math.sin(elapsed * 2) * 0.035
        alertRing.scale.setScalar(scale)
        outerRing.scale.setScalar(2 - scale)
        sensorLight.intensity = 1.5 + Math.sin(elapsed * 2) * 0.55
      }
      controls.update()
      scene.updateMatrixWorld(true)
      camera.updateMatrixWorld(true)
      for (const { key, parent, point } of sensorPositions) {
        const element = hotspots.current[key]
        if (!element) continue
        projected.copy(point)
        parent.localToWorld(projected)
        projected.project(camera)
        const visible = Math.abs(projected.x) < 0.89 && Math.abs(projected.y) < 0.81 && projected.z >= -1 && projected.z <= 1
        element.style.visibility = visible ? 'visible' : 'hidden'
        if (visible) {
          element.style.left = (projected.x * 0.5 + 0.5) * 100 + '%'
          element.style.top = (-projected.y * 0.5 + 0.5) * 100 + '%'
        }
      }
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(animate)

    const onContextLost = (event: Event) => {
      event.preventDefault()
      setUnavailable(true)
      cancelAnimationFrame(frame)
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.domElement.removeEventListener('keydown', onKeyDown)
      controls.dispose()
      controlsRef.current = null
      const materials = new Set<THREE.Material>()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose()
          const mats = Array.isArray(object.material) ? object.material : [object.material]
          mats.forEach((mat) => materials.add(mat))
        }
      })
      heatedParts.forEach(({ material }) => {
        if (Array.isArray(material)) material.forEach((mat) => materials.add(mat))
        else materials.add(material)
      })
      materials.add(heatMaterial)
      materials.forEach((mat) => mat.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [id, color, name])

  return (
    <>
      <div className="mmx-canvas" ref={host} aria-label={`Illustrative 3D model of ${name}`} />
      {unavailable ? (
        <div className="mmx-webgl-fallback"><Box size={42} /><strong>3D preview unavailable</strong><span>Your browser or device cannot render this model. Sensor data is still available.</span></div>
      ) : (
        <>
        <div className="mmx-hotspots">
          {(['temperature', 'rpm', 'vibration'] as const).map((sensor) => (
            <button
              key={sensor}
              ref={(element) => { hotspots.current[sensor] = element }}
              type="button"
              className={`mmx-hotspot mmx-hotspot-${sensor} ${focus === sensor ? 'mmx-hotspot-active' : ''}`}
              onClick={() => onFocus(sensor)}
              aria-label={`Inspect ${sensor}`}
              aria-pressed={focus === sensor}
              title={`Inspect ${sensor}`}
            ><i />{sensor === 'temperature' ? 'TEMP' : sensor === 'rpm' ? 'RPM' : 'VIB'}</button>
          ))}
        </div>
        <div className="mmx-view-controls">
          <span className="mmx-view-tip"><MousePointer2 size={14} /> Drag to orbit · scroll / pinch to zoom</span>
          <div>
            <button type="button" aria-label={autoRotate ? 'Pause model animation' : 'Play model animation'} title={autoRotate ? 'Pause animation' : 'Play animation'} disabled={reducedMotion} onClick={() => setAutoRotate((value) => !value)}>{autoRotate ? <Pause size={16} /> : <Play size={16} />}</button>
            <button type="button" aria-label="Reset camera" title="Reset camera" onClick={() => controlsRef.current?.reset()}><RotateCcw size={16} /></button>
          </div>
        </div>
        </>
      )}
    </>
  )
}

export default MonitoringScene
