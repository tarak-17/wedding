// Flowers are painted once onto canvases and reused as plain images,
// which is far cheaper on phones than animating complex SVGs.
const PALETTES = {
  blush: ['#c9727f', '#f3c3c6', '#fdeeec'],
  cream: ['#d9a78f', '#f8e3d6', '#fffaf4'],
  wine: ['#5e1527', '#a8405a', '#dd8d9c'],
}

function canvas(w, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

function drawRose(ctx, x, y, size, [dark, mid, light]) {
  ctx.save()
  ctx.translate(x, y)
  const rings = [[5, 0.235, 0.25], [5, 0.185, 0.215], [4, 0.125, 0.18], [3, 0.075, 0.14], [3, 0.035, 0.085]]
  rings.forEach(([n, radius, petal], ring) => {
    for (let i = 0; i < n; i++) {
      const s = petal * size
      ctx.save()
      ctx.rotate((i / n) * Math.PI * 2 + ring * 0.55)
      ctx.translate(radius * size, 0)
      ctx.rotate(0.22)
      ctx.shadowColor = 'rgba(80,20,35,.38)'
      ctx.shadowBlur = size * 0.035
      const g = ctx.createRadialGradient(-s, 0, s * 0.1, -s * 0.5, 0, s * 1.6)
      g.addColorStop(0, dark)
      g.addColorStop(0.5, mid)
      g.addColorStop(1, light)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(-s, 0)
      ctx.bezierCurveTo(-s * 0.7, -s * 1.5, s * 0.8, -s * 1.35, s, -s * 0.25)
      ctx.quadraticCurveTo(s * 0.86, 0, s, s * 0.25)
      ctx.bezierCurveTo(s * 0.8, s * 1.35, -s * 0.7, s * 1.5, -s, 0)
      ctx.fill()
      ctx.restore()
    }
  })
  ctx.fillStyle = dark
  ctx.globalAlpha = 0.75
  ctx.beginPath()
  ctx.arc(0, 0, size * 0.028, 0, 7)
  ctx.fill()
  ctx.restore()
}

function drawLeaf(ctx, x, y, len, angle, tone = '#8fa585') {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  const g = ctx.createLinearGradient(0, -len * 0.2, 0, len * 0.2)
  g.addColorStop(0, '#c3d0b6')
  g.addColorStop(0.5, tone)
  g.addColorStop(1, '#657d5f')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(len * 0.45, -len * 0.36, len, 0)
  ctx.quadraticCurveTo(len * 0.45, len * 0.36, 0, 0)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,.45)'
  ctx.lineWidth = len * 0.015
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(len * 0.9, 0)
  ctx.stroke()
  ctx.restore()
}

function rose(palette, size = 260) {
  const [c, ctx] = canvas(size)
  drawRose(ctx, size / 2, size / 2, size * 0.95, PALETTES[palette])
  return c
}

// Halving, then doubling back, softens a picture smoothly without the CSS blur filter.
function soften(source, to = 22) {
  const resize = (img, w) => {
    const [c, ctx] = canvas(Math.round(w), Math.round((w * img.height) / img.width))
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, 0, 0, c.width, c.height)
    return c
  }
  let c = source
  while (c.width / 2 > to) c = resize(c, c.width / 2)
  while (c.width < 280) c = resize(c, c.width * 1.6)
  return c
}

function bouquet(size = 520) {
  const [c, ctx] = canvas(size)
  const m = size / 2
  for (const [a, l] of [[0.15, 0.46], [0.75, 0.44], [1.35, 0.47], [2.2, 0.4], [3.3, 0.4], [4.4, 0.4], [5.5, 0.44]]) {
    drawLeaf(ctx, m, m, size * l, a)
  }
  // baby's breath
  for (let i = 0; i < 34; i++) {
    const a = i * 2.4
    const r = size * (0.3 + ((i * 7) % 10) / 60)
    ctx.fillStyle = i % 3 ? '#fffdf9' : '#f3d9b4'
    ctx.beginPath()
    ctx.arc(m + Math.cos(a) * r, m + Math.sin(a) * r, size * 0.011, 0, 7)
    ctx.fill()
  }
  drawRose(ctx, m + size * 0.21, m - size * 0.13, size * 0.36, PALETTES.cream)
  drawRose(ctx, m - size * 0.13, m + size * 0.22, size * 0.34, PALETTES.cream)
  drawRose(ctx, m + size * 0.2, m + size * 0.19, size * 0.3, PALETTES.wine)
  drawRose(ctx, m - size * 0.05, m - size * 0.05, size * 0.52, PALETTES.blush)
  return c
}

function garland(beads = 11) {
  const u = 26
  const [c, ctx] = canvas(56, beads * u + 50)
  ctx.strokeStyle = '#c9a35c'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(28, 0)
  ctx.lineTo(28, c.height - 30)
  ctx.stroke()
  const bead = (y, r, [d, l]) => {
    for (let ring = 3; ring > 0; ring--) {
      const rr = (r * ring) / 3
      for (let i = 0; i < 6 + ring * 3; i++) {
        const a = (i / (6 + ring * 3)) * Math.PI * 2 + ring
        ctx.fillStyle = i % 2 ? d : l
        ctx.beginPath()
        ctx.arc(28 + Math.cos(a) * rr * 0.72, y + Math.sin(a) * rr * 0.72, r * 0.32, 0, 7)
        ctx.fill()
      }
    }
  }
  const tones = [['#e08a1e', '#f7b23c'], ['#e9ae2c', '#fbd766'], ['#efe2cf', '#fffaf0']]
  for (let i = 0; i < beads; i++) bead(14 + i * u, 12, tones[i % 3])
  drawRose(ctx, 28, c.height - 27, 52, PALETTES.blush)
  return c
}

function petal([dark, mid, light]) {
  const [c, ctx] = canvas(40)
  const g = ctx.createLinearGradient(6, 34, 32, 6)
  g.addColorStop(0, dark)
  g.addColorStop(0.45, mid)
  g.addColorStop(1, light)
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(8, 34)
  ctx.bezierCurveTo(-2, 14, 14, 0, 32, 5)
  ctx.bezierCurveTo(38, 22, 26, 36, 8, 34)
  ctx.fill()
  return c
}

export function makeArt() {
  const blush = rose('blush')
  const cream = rose('cream')
  const wine = rose('wine')
  return {
    blush: blush.toDataURL(),
    cream: cream.toDataURL(),
    wine: wine.toDataURL(),
    softBlush: soften(blush).toDataURL(),
    softCream: soften(cream).toDataURL(),
    bouquet: bouquet().toDataURL(),
    garlandLong: garland(15).toDataURL(),
    garlandShort: garland(10).toDataURL(),
    petals: [petal(PALETTES.blush), petal(PALETTES.cream), petal(PALETTES.wine)],
  }
}

export function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

// A soft copy of the hero photo, made once.
export function softPhoto(img) {
  if (!img) return ''
  try {
    const w = img.naturalWidth || 600
    const h = img.naturalHeight || 900
    const [c, ctx] = canvas(300, Math.round((300 * h) / w))
    ctx.drawImage(img, 0, 0, c.width, c.height)
    return soften(c, 70).toDataURL('image/jpeg', 0.85)
  } catch {
    return img.src
  }
}
