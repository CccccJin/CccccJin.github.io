import { useEffect, useRef } from 'react'

// Match the triangle field at nathanchen.me. Distances are in CSS pixels,
// except for the minimum radius and repulsion step, which use device pixels.
const ink = (alpha: number) => `rgba(166,128,166,${alpha})` // #a680a6
const BASE_COUNT = 8
const DENSITY_AREA = 300_000
const LINK_DISTANCE = 150
const REPEL_DISTANCE = 200
const MAX_RADIUS = 5
const MAX_OPACITY = 0.8
const SPEED = 1.4

type Point = { x: number; y: number }
type Particle = Point & {
  vx: number
  vy: number
  radius: number
  growth: number
  opacity: number
  fade: number
}

function inset(position: number, extent: number, radius: number) {
  if (position > extent - 2 * radius) return position - radius
  if (position < 2 * radius) return position + radius
  return position
}

function particle(width: number, height: number, at?: Point): Particle {
  const radius = Math.random() * MAX_RADIUS
  return {
    radius,
    growth: -Math.random() * 0.04,
    x: inset(at?.x ?? Math.random() * width, width, radius),
    y: inset(at?.y ?? Math.random() * height, height, radius),
    opacity: Math.random() * MAX_OPACITY,
    fade: -Math.random() * 0.01,
    vx: (Math.random() - 0.5) * SPEED / 2,
    vy: (Math.random() - 0.5) * SPEED / 2,
  }
}

function advance(p: Particle, width: number, height: number, scale: number, mouse?: Point) {
  p.x += p.vx
  p.y += p.vy

  const { radius, opacity } = p
  p.radius = Math.max(0, radius + p.growth)
  p.opacity = Math.max(0, opacity + p.fade)
  if (radius <= 0.3 / scale) p.growth = Math.abs(p.growth)
  if (radius >= MAX_RADIUS) p.growth = -Math.abs(p.growth)
  if (opacity <= 0.1) p.fade = Math.abs(p.fade)
  if (opacity >= MAX_OPACITY) p.fade = -Math.abs(p.fade)

  // A window resize can put a particle entirely outside the new viewport.
  if (p.x - p.radius > width || p.x + p.radius < 0) {
    p.x = p.x > width ? p.radius : width
    p.y = Math.random() * height
  }
  if (p.y - p.radius > height || p.y + p.radius < 0) {
    p.y = p.y > height ? p.radius : height
    p.x = Math.random() * width
  }
  if (p.x + p.radius > width || p.x < p.radius) p.vx *= -1
  if (p.y + p.radius > height || p.y < p.radius) p.vy *= -1

  if (!mouse) return
  const dx = p.x - mouse.x
  const dy = p.y - mouse.y
  const distance = Math.sqrt(dx * dx + dy * dy)
  if (!distance || distance >= REPEL_DISTANCE) return
  const push = Math.min(50, 100 * (1 - (distance / REPEL_DISTANCE) ** 2)) / scale
  const x = p.x + (dx / distance) * push
  const y = p.y + (dy / distance) * push
  if (x > p.radius && x < width - p.radius) p.x = x
  if (y > p.radius && y < height - p.radius) p.y = y
}

function triangle(ctx: CanvasRenderingContext2D, p: Particle, scale: number) {
  const side = 2 * p.radius * scale
  ctx.fillStyle = ink(p.opacity)
  ctx.save()
  ctx.translate((p.x - p.radius) * scale, (p.y + p.radius / 1.66) * scale)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  // Two trips round the outline and two fills reproduce the reference's
  // edge coverage, particularly as a triangle shrinks below one pixel.
  for (let edge = 0; edge < 6; edge++) {
    ctx.lineTo(side, 0)
    ctx.translate(side, 0)
    ctx.rotate(-2 * Math.PI / 3)
  }
  ctx.fill()
  ctx.restore()
  ctx.closePath()
  ctx.fill()
}

function animate(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active), print')
  let width = canvas.clientWidth
  let height = canvas.clientHeight
  let scale = 0
  let mouse: Point | undefined
  let frame = 0
  const particles = Array.from({ length: BASE_COUNT }, () => particle(width, height))

  function draw() {
    const moving = !still.matches
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      if (moving) advance(p, width, height, scale, mouse)
      // Connect each pair just once, before advancing the next particle.
      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j]
        const dx = p.x - other.x
        const dy = p.y - other.y
        const squared = dx * dx + dy * dy
        if (squared >= LINK_DISTANCE ** 2) continue
        ctx.strokeStyle = ink(0.4 * (1 - Math.sqrt(squared) / LINK_DISTANCE))
        ctx.beginPath()
        ctx.moveTo(p.x * scale, p.y * scale)
        ctx.lineTo(other.x * scale, other.y * scale)
        ctx.stroke()
      }
    }
    for (const p of particles) triangle(ctx, p, scale)
    if (moving) frame = requestAnimationFrame(draw)
  }

  function sync() {
    cancelAnimationFrame(frame)
    frame = 0
    mouse = undefined
    if (!document.hidden) draw()
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas
    const ratio = Math.max(1, window.devicePixelRatio)
    if (width === clientWidth && height === clientHeight && scale === ratio) return
    width = clientWidth
    height = clientHeight
    scale = ratio
    canvas.width = width * scale
    canvas.height = height * scale
    ctx.lineWidth = scale

    // particles.js normalizes high-DPI canvas area by twice the pixel ratio.
    const area = (canvas.width * canvas.height) / (scale > 1 ? 2 * scale : 1)
    const count = Math.ceil((area * BASE_COUNT) / DENSITY_AREA)
    if (particles.length > count) particles.splice(0, particles.length - count)
    while (particles.length < count) {
      particles.push(particle(width, height, { x: Math.random() * width, y: Math.random() * height }))
    }
    // A pending frame will paint at the new size. Avoid an extra motion step
    // on every resize event, including the one sent on mobile startup.
    if (!frame) sync()
  }

  function move(event: MouseEvent) {
    mouse = { x: event.offsetX, y: event.offsetY }
  }
  function leave() {
    mouse = undefined
  }
  function add(event: MouseEvent) {
    if (still.matches) return
    const at = { x: event.offsetX, y: event.offsetY }
    for (let i = 0; i < 4; i++) particles.push(particle(width, height, at))
  }

  const listeners = new AbortController()
  const { signal } = listeners
  resize()
  canvas.addEventListener('mousemove', move, { signal })
  canvas.addEventListener('mouseleave', leave, { signal })
  canvas.addEventListener('click', add, { signal })
  window.addEventListener('resize', resize, { signal })
  document.addEventListener('visibilitychange', sync, { signal })
  still.addEventListener('change', sync, { signal })
  return () => {
    cancelAnimationFrame(frame)
    listeners.abort()
  }
}

export function ParticleBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) return animate(canvas, ctx)
  }, [])

  return <canvas ref={ref} className="particle-backdrop" aria-hidden="true" />
}
