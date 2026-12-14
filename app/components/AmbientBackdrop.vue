<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)

let rafId = 0
let observer: IntersectionObserver | null = null
let resizeHandler: (() => void) | null = null
let isVisible = true
let gl: WebGLRenderingContext | null = null

const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG_SRC = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.14;

    // Slow warm amber light drift across deep roasted obsidian
    float n1 = noise(uv * 2.6 + vec2(t, -t * 0.6));
    float n2 = noise(uv * 5.2 - vec2(t * 0.8, t * 0.4));
    float drift = n1 * 0.65 + n2 * 0.35;

    // Diagonal morning sunbeam warmth
    float beam = smoothstep(0.15, 0.85, 1.0 - abs((uv.x * 0.75 + uv.y * 0.55) - (0.68 + sin(t) * 0.08)));

    // Fine tactile film/espresso grain
    float grain = (hash(gl_FragCoord.xy + fract(u_time * 12.0)) - 0.5) * 0.065;

    vec3 darkRoast = vec3(0.078, 0.063, 0.055);
    vec3 warmCrema = vec3(0.820, 0.580, 0.353);

    vec3 col = mix(darkRoast, warmCrema, drift * beam * 0.24);
    col += grain;

    gl_FragColor = vec4(col, 0.52);
  }
`

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || typeof window === 'undefined') return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  const setupSize = () => {
    const parent = canvas.parentElement
    if (!parent) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = Math.max(1, Math.floor(parent.clientWidth * dpr))
    const h = Math.max(1, Math.floor(parent.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      if (gl) gl.viewport(0, 0, w, h)
    }
  }

  gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
  setupSize()

  resizeHandler = () => setupSize()
  window.addEventListener('resize', resizeHandler, { passive: true })

  observer = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting)
    },
    { threshold: 0.02 },
  )
  observer.observe(canvas)

  if (gl) {
    const compile = (type: number, src: string) => {
      const sh = gl!.createShader(type)!
      gl!.shaderSource(sh, src)
      gl!.compileShader(sh)
      return sh
    }

    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    const start = performance.now()
    const render = (now: number) => {
      rafId = requestAnimationFrame(render)
      if (!isVisible || !gl) return
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, (now - start) * 0.001)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }
    rafId = requestAnimationFrame(render)
  } else {
    // Graceful 2D canvas warm light-drift fallback
    const ctx2d = canvas.getContext('2d')
    if (!ctx2d) return
    const start = performance.now()
    const render2d = (now: number) => {
      rafId = requestAnimationFrame(render2d)
      if (!isVisible) return
      const t = (now - start) * 0.0003
      const cx = canvas.width * (0.65 + Math.sin(t) * 0.1)
      const cy = canvas.height * (0.35 + Math.cos(t * 0.8) * 0.08)
      const grad = ctx2d.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.75)
      grad.addColorStop(0, 'rgba(209, 148, 90, 0.16)')
      grad.addColorStop(1, 'rgba(20, 16, 14, 0)')
      ctx2d.clearRect(0, 0, canvas.width, canvas.height)
      ctx2d.fillStyle = grad
      ctx2d.fillRect(0, 0, canvas.width, canvas.height)
    }
    rafId = requestAnimationFrame(render2d)
  }
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  observer?.disconnect()
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen opacity-75"
  />
</template>
