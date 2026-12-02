/**
 * Tiny WebGL1 helper for full-screen fragment shaders (no three.js, ~1 KB).
 * Used by the liquid backgrounds.
 */

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

export type Quad = {
  gl: WebGLRenderingContext
  set: (name: string, ...v: number[]) => void
  /** Resize the drawing buffer to the canvas' CSS size × scale. Returns true when it changed. */
  resize: (scale: number) => boolean
  draw: () => void
  dispose: () => void
}

export function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

export function createQuad(canvas: HTMLCanvasElement, frag: string, opts: { alpha?: boolean } = {}): Quad | null {
  const gl = canvas.getContext('webgl', {
    alpha: !!opts.alpha,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      if (process.env.NODE_ENV !== 'production') console.warn(gl.getShaderInfoLog(s))
      gl.deleteShader(s)
      return null
    }
    return s
  }
  const vs = compile(gl.VERTEX_SHADER, VERT)
  const fs = compile(gl.FRAGMENT_SHADER, frag)
  if (!vs || !fs) return null
  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const locs = new Map<string, WebGLUniformLocation | null>()
  const set = (name: string, ...v: number[]) => {
    if (!locs.has(name)) locs.set(name, gl.getUniformLocation(prog, name))
    const l = locs.get(name)
    if (!l) return
    if (v.length === 1) gl.uniform1f(l, v[0])
    else if (v.length === 2) gl.uniform2f(l, v[0], v[1])
    else if (v.length === 3) gl.uniform3f(l, v[0], v[1], v[2])
    else if (v.length === 4) gl.uniform4f(l, v[0], v[1], v[2], v[3])
    else gl.uniform1fv(l, v)
  }

  const resize = (scale: number) => {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale))
    const h = Math.max(1, Math.round(canvas.clientHeight * scale))
    if (canvas.width === w && canvas.height === h) return false
    canvas.width = w
    canvas.height = h
    gl.viewport(0, 0, w, h)
    set('uRes', w, h)
    return true
  }

  return {
    gl,
    set,
    resize,
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    dispose: () => {
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

/** '#136239' → [r, g, b] in 0..1 */
export const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
