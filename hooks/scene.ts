// Berlin Night Pixel: the backdrop scene, built once when the module loads.
// A 640 by 360 pixel-art picture: sky, moon, Fernsehturm, Altbau blocks,
// an elevated U-Bahn with a passing train, and street life under the arches.
// Every moving part has a resting place in the plain markup, so with
// reduced motion the scene stands as a finished still picture.

const W = 640

// A small seeded random, so the city looks the same every time.
function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = seeded(1989)
const pick = <T,>(list: readonly T[]): T => list[Math.floor(rand() * list.length)] as T
const r = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`

const CSS = `
.tw1{animation:tw 5s ease-in-out infinite}
.tw2{animation:tw 7s ease-in-out infinite 1.5s}
.tw3{animation:tw 9s ease-in-out infinite 3s}
@keyframes tw{0%,100%{opacity:.95}50%{opacity:.2}}
.blink{animation:blink 2.6s steps(1) infinite}
@keyframes blink{0%{opacity:1}55%{opacity:.12}100%{opacity:1}}
.wa{animation:wa 19s steps(1) infinite}
.wb{animation:wa 27s steps(1) infinite 6s}
.wc{animation:wb 33s steps(1) infinite 2s}
.wd{animation:wb 41s steps(1) infinite 11s}
@keyframes wa{0%{opacity:1}62%{opacity:0}88%{opacity:1}}
@keyframes wb{0%{opacity:0}30%{opacity:1}80%{opacity:0}}
.train{animation:train 12s linear infinite}
@keyframes train{0%{transform:translateX(-220px)}62%{transform:translateX(${W + 20}px)}100%{transform:translateX(${W + 20}px)}}
.neon{animation:neon 11s linear infinite}
.n2{animation-delay:4s}
.n3{animation-delay:7.5s}
@keyframes neon{0%,90%,100%{opacity:1}91%{opacity:.45}93%{opacity:1}95%{opacity:.6}96%{opacity:1}}
.heart{animation:heart 5s ease-out infinite}
.h2{animation-delay:1.7s}
.h3{animation-delay:3.4s}
@keyframes heart{0%{transform:translate(0px,0px);opacity:0}15%{opacity:1}100%{transform:translate(2px,-20px);opacity:0}}
.boys{animation:boys 48s linear infinite}
@keyframes boys{0%{transform:translateX(${W + 60}px)}100%{transform:translateX(-120px)}}
.carA{animation:carA 9s linear infinite}
@keyframes carA{0%{transform:translateX(-80px)}55%{transform:translateX(${W + 20}px)}100%{transform:translateX(${W + 20}px)}}
.carB{animation:carB 13s linear infinite 3s}
@keyframes carB{0%{transform:translateX(${W + 20}px)}50%{transform:translateX(-80px)}100%{transform:translateX(-80px)}}
.carC{animation:carA 17s linear infinite 6s}
.police{animation:carB 21s linear infinite 9s}
.pa{animation:la 0.8s steps(1) infinite}
.pb{animation:lb 0.8s steps(1) infinite}
.breathe{animation:lean 6s ease-in-out infinite}
.peek{animation:peek 7s ease-in-out infinite}
.peek2{animation-delay:3s}
@keyframes peek{0%,40%,100%{transform:translateX(0px)}50%,80%{transform:translateX(1px)}}
.wsip{animation:wsip 6s ease-in-out infinite}
@keyframes wsip{0%,75%,100%{transform:translateY(0px)}82%,92%{transform:translateY(-2px)}}
.party{animation:party 4s ease-in-out infinite}
@keyframes party{0%,100%{fill:#ff3fa4}33%{fill:#b45cff}66%{fill:#2ef2ff}}
.smoke{animation:smoke 6s ease-out infinite}
.s2{animation-delay:2s}
.s3{animation-delay:4s}
@keyframes smoke{0%{transform:translate(0px,0px);opacity:0}15%{opacity:.55}100%{transform:translate(5px,-18px);opacity:0}}
.ember{animation:ember 4s ease-in-out infinite}
@keyframes ember{0%,100%{opacity:.6}50%{opacity:1}}
.sip{animation:sip 8s ease-in-out infinite}
.sip2{animation-delay:3.5s}
@keyframes sip{0%,78%,100%{transform:translateY(0px)}84%,94%{transform:translateY(-4px)}}
.sway{animation:sway 6s ease-in-out infinite}
.sway2{animation-delay:2.5s}
@keyframes sway{0%,100%{transform:translateX(0px)}50%{transform:translateX(1px)}}
.lean{animation:lean 7s ease-in-out infinite}
@keyframes lean{0%,100%{transform:translate(0px,0px)}50%{transform:translate(1px,1px)}}
.walk{animation:walk 75s linear infinite}
@keyframes walk{0%{transform:translateX(-60px)}100%{transform:translateX(${W + 40}px)}}
.la{animation:la 1s steps(1) infinite}
.lb{animation:lb 1s steps(1) infinite}
@keyframes la{0%{opacity:1}50%{opacity:0}}
@keyframes lb{0%{opacity:0}50%{opacity:1}}
.glow{animation:glow 8s ease-in-out infinite}
@keyframes glow{0%,100%{opacity:.9}50%{opacity:.75}}
@media (prefers-reduced-motion: reduce){*{animation:none !important}}
`

function sky(): string {
  // A banded 16-bit gradient, darkest at the top.
  const top = [5, 8, 26]
  const bottom = [30, 32, 82]
  let out = ''
  const bands = 13
  for (let i = 0; i < bands; i++) {
    const t = i / (bands - 1)
    const c = top.map((v, k) => Math.round(v + ((bottom[k] as number) - v) * t))
    out += r(0, i * 20, W, 21, `rgb(${c.join(',')})`)
  }
  return out
}

function stars(): string {
  let out = ''
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(rand() * W)
    const y = Math.floor(rand() * 190)
    if (x > 545 && y < 85) continue // leave the moon its own sky
    const size = rand() < 0.2 ? 2 : 1
    const cls = i % 4 === 0 ? ' class="tw1"' : i % 4 === 1 ? ' class="tw2"' : i % 4 === 2 ? ' class="tw3"' : ''
    out += r(x, y, size, size, rand() < 0.3 ? '#fff6d0' : '#dfe6ff', cls)
  }
  return out
}

function moon(): string {
  return (
    `<mask id="cres"><rect x="540" y="0" width="100" height="100" fill="#ffffff"/><circle cx="592" cy="40" r="12" fill="#000000"/></mask>` +
    `<circle cx="580" cy="48" r="30" fill="url(#moonglow)"/>` +
    `<g mask="url(#cres)">` +
    `<circle cx="584" cy="46" r="14" fill="#f3e9c6"/>` +
    r(575, 50, 2, 2, '#d9cfa8') +
    r(578, 42, 1, 1, '#d9cfa8') +
    `</g>`
  )
}

function farSkyline(): string {
  let out = ''
  let x = -10
  while (x < W) {
    const w = 18 + Math.floor(rand() * 34)
    const h = 34 + Math.floor(rand() * 50)
    out += r(x, 262 - h, w, h, '#111639')
    if (rand() < 0.4) out += r(x + 4, 262 - h + 8, 2, 3, '#5a4a3a')
    x += w - 2
  }
  return out
}

function fernsehturm(): string {
  const cx = 170
  const cy = 104
  let out = ''
  // antenna, red and white bands
  for (let y = 30; y < 70; y += 8) out += r(cx - 1, y, 2, 4, '#c94848') + r(cx - 1, y + 4, 2, 4, '#c8ccd8')
  // upper shaft
  out += r(cx - 3, 70, 6, 20, '#2b3366')
  // the sphere, stacked pixel rows
  const rad = 15
  for (let dy = -rad; dy < rad; dy += 2) {
    const mid = dy + 1
    const half = Math.round(Math.sqrt(rad * rad - mid * mid))
    out += r(cx - half, cy + dy, half * 2, 2, '#2e3770')
    out += r(cx - half, cy + dy, Math.max(2, Math.round(half * 0.5)), 2, '#3d4888')
  }
  // the restaurant ring of windows
  for (let x = cx - 12; x <= cx + 10; x += 4) out += r(x, cy - 1, 2, 2, '#ffcf7a')
  // lower shaft, widening at the foot
  out += r(cx - 4, cy + rad, 8, 262 - cy - rad, '#262d5c')
  out += r(cx - 4, cy + rad, 2, 262 - cy - rad, '#323b74')
  out += r(cx - 8, 236, 16, 26, '#20274f')
  // the red light on top, blinking
  out += `<circle class="blink" cx="${cx}" cy="28" r="6" fill="#ff3030" opacity="0.25"/>`
  out += r(cx - 2, 26, 4, 4, '#ff3b3b', ' class="blink"')
  return out
}

// Two blocks in the middle of the skyline that had too many dark windows.
const extra = seeded(2024)
const isBusy = (x: number, y: number) =>
  (x >= 250 && x <= 300 && y >= 168 && y <= 240) || (x >= 343 && x <= 382 && y >= 196 && y <= 248)

function altbau(): string {
  const walls = ['#1a2148', '#1d2552', '#181e44', '#20285a']
  const lit = ['#ffc46b', '#ff9f43', '#ffd98a']
  const flick = ['wa', 'wb', 'wc', 'wd']
  let out = ''
  let x = -6
  let n = 0
  while (x < W) {
    const w = 46 + Math.floor(rand() * 34)
    const h = 74 + Math.floor(rand() * 56)
    const top = 262 - h
    const wall = pick(walls)
    out += r(x, top, w, h, wall)
    // cornice and roof line
    out += r(x - 1, top, w + 2, 3, '#2a3366')
    if (rand() < 0.5) out += r(x + 6, top - 6, 6, 6, '#161b3e') // chimney
    // dark windows come from one shared pattern on a city-wide grid,
    // so only the lit ones cost a tag each
    const gx0 = Math.ceil((x + 5) / 11) * 11
    const gx1 = Math.floor((x + w - 10) / 11) * 11
    const gy0 = 10 + Math.ceil((top + 8 - 10) / 14) * 14
    if (gx1 >= gx0 && gy0 < 250) {
      out += r(gx0, gy0, gx1 - gx0 + 5, 248 - gy0, 'url(#win)')
      for (let wy = gy0; wy <= 241; wy += 14) {
        for (let wx = gx0; wx <= gx1; wx += 11) {
          if (rand() < 0.34) {
            n++
            const cls = n % 3 === 0 ? ` class="${flick[n % 4]}"` : ''
            out += r(wx, wy, 5, 7, pick(lit), cls)
          } else if (isBusy(wx, wy) && extra() < 0.55) {
            // more people home in these two blocks; a separate random keeps the rest of the city as it was
            out += r(wx, wy, 5, 7, lit[Math.floor(extra() * lit.length)] as string)
          }
        }
      }
    }
    x += w + 2 + Math.floor(rand() * 6)
  }
  return out
}

function viaduct(): string {
  let out = ''
  out += r(0, 270, W, 30, '#2a1f28') // brick under the deck
  for (let x = 0; x < W; x += 64) {
    // arch openings with stepped pixel tops
    out += r(x + 12, 282, 44, 18, '#0d1124')
    out += r(x + 16, 278, 36, 4, '#0d1124')
    out += r(x + 22, 276, 24, 2, '#0d1124')
    out += r(x, 270, 10, 30, '#33252f') // pillar
  }
  out += r(0, 262, W, 8, '#3d2c33') // deck
  out += r(0, 260, W, 2, '#6b5a5f') // rail
  out += r(0, 269, W, 1, '#1b141a')
  return out
}

function train(): string {
  let out = ''
  for (let c = 0; c < 3; c++) {
    const x = c * 62
    out += r(x, 244, 60, 16, '#FFD400')
    out += r(x, 244, 60, 2, '#ffe766')
    out += r(x, 256, 60, 4, '#c9a400')
    for (let wx = x + 5; wx < x + 55; wx += 9) out += r(wx, 247, 6, 5, '#fff3b8')
    out += r(x + 28, 247, 4, 9, '#b89600') // door
  }
  out += r(184, 250, 2, 3, '#fffbe0') // headlight
  out += `<circle cx="188" cy="251" r="5" fill="#fff4c0" opacity="0.25"/>`
  return `<g class="train" transform="translate(300 0)">${out}</g>`
}

function spati(): string {
  // a corner shop in one of the arches
  const x = 396
  let out = ''
  out += r(x + 12, 282, 44, 18, '#3a2416')
  out += r(x + 14, 286, 18, 12, '#ff9f43', ' opacity="0.9"')
  out += r(x + 36, 286, 18, 12, '#ffc46b', ' opacity="0.85"')
  out += r(x + 16, 290, 3, 8, '#7a4a1b') + r(x + 20, 291, 3, 7, '#3b7a3b') + r(x + 24, 290, 3, 8, '#7a4a1b')
  out += r(x + 14, 276, 40, 7, '#101530')
  out += `<text x="${x + 34}" y="282" font-family="monospace" font-size="6" font-weight="bold" fill="#FFD400" text-anchor="middle">SPÄTI</text>`
  out += `<ellipse cx="${x + 34}" cy="306" rx="34" ry="6" fill="#ff9f43" opacity="0.09"/>`
  return out
}

// A standing person, 7 pixels wide, feet at fy.
function person(x: number, fy: number, coat: string, hair: string, legs = '#1b1b2b'): string {
  return (
    r(x + 2, fy - 20, 4, 2, hair) +
    r(x + 2, fy - 18, 4, 4, '#e3b38a') +
    r(x + 1, fy - 14, 6, 8, coat) +
    r(x + 2, fy - 6, 2, 6, legs) +
    r(x + 5, fy - 6, 2, 6, legs)
  )
}

function puff(x: number, y: number, cls: string): string {
  return r(x, y, 2, 2, '#c9cedb', ` class="smoke ${cls}" opacity="0.3"`)
}

function smokers(): string {
  const fy = 316
  const people: [number, string, string][] = [[398, '#3d4a6b', '#2b1d14'], [410, '#5b3a4a', '#c9a066'], [458, '#2f5a4a', '#111111']]
  let out = ''
  for (const [x, coat, hair] of people) {
    out += person(x, fy, coat, hair)
    out += r(x + 7, fy - 12, 2, 1, '#e3b38a') // hand
    out += r(x + 9, fy - 12, 1, 1, '#ff6a2b', ' class="ember"')
    out += puff(x + 9, fy - 15, '') + puff(x + 9, fy - 15, 's2') + puff(x + 9, fy - 15, 's3')
  }
  return out
}

function beer(): string {
  const fy = 316
  let out = ''
  const people: [number, string, string, string, string][] = [
    [478, '#6b4a2a', '#3b2a1a', '#3b7a3b', 'sway'],
    [490, '#3a3f6e', '#d8d0c0', '#7a4a1b', 'sway sway2'],
  ]
  people.forEach(([x, coat, hair, bottle, sway], i) => {
    out += `<g class="${sway}">${person(x, fy, coat, hair)}`
    out += `<g class="sip${i ? ' sip2' : ''}">${r(x + 7, fy - 12, 2, 2, '#e3b38a')}${r(x + 8, fy - 17, 2, 6, bottle)}${r(x + 8, fy - 18, 2, 1, '#d8d0b0')}</g></g>`
  })
  return out
}

function bench(): string {
  const x = 252
  let out = ''
  out += r(x, 308, 34, 3, '#6a4630') + r(x, 300, 34, 3, '#6a4630') // seat and back
  out += r(x + 2, 311, 2, 5, '#3a2a22') + r(x + 30, 311, 2, 5, '#3a2a22')
  // two people sitting close
  const sit = (px: number, coat: string, hair: string, cls: string) =>
    `<g class="${cls}">${r(px + 1, 290, 4, 2, hair)}${r(px + 1, 292, 4, 4, '#e3b38a')}${r(px, 296, 6, 12, coat)}</g>` +
    r(px, 308, 8, 2, '#1b1b2b') + r(px + 7, 310, 2, 6, '#1b1b2b')
  out += sit(x + 9, '#7a3b5a', '#5a2a1a', 'lean')
  out += sit(x + 17, '#2f4f7a', '#111111', '')
  return out
}

function lamp(x: number): string {
  return (
    `<circle class="glow" cx="${x + 4}" cy="276" r="28" fill="url(#lampglow)"/>` +
    `<ellipse cx="${x + 4}" cy="317" rx="22" ry="4" fill="#ffb347" opacity="0.1"/>` +
    r(x, 276, 2, 42, '#2c3250') +
    r(x, 274, 8, 2, '#2c3250') +
    r(x + 2, 276, 6, 3, '#ffe7a8')
  )
}

function street(): string {
  let out = ''
  out += r(0, 300, W, 18, '#1a1f36') // pavement
  out += r(0, 318, W, 2, '#2c3252') // curb
  out += r(0, 320, W, 40, '#0f1326') // road
  for (let x = 4; x < W; x += 40) out += r(x, 340, 20, 2, '#363b58')
  return out
}

// A small pixel heart, 5 by 4, top left at x, y.
const heart = (x: number, y: number, fill: string, extra = '') =>
  `<path d="M${x} ${y}h2v1h1v-1h2v2h-1v1h-1v1h-1v-1h-1v-1h-1z" fill="${fill}"${extra}/>`

// Neon text: a soft wide stroke for the glow, then the tube itself.
function neonText(x: number, y: number, text: string, color: string, size: number, cls: string, anchor = 'middle'): string {
  const font = `font-family="monospace" font-size="${size}" font-weight="bold" text-anchor="${anchor}"`
  return (
    `<g class="neon ${cls}">` +
    `<text x="${x}" y="${y}" ${font} fill="none" stroke="${color}" stroke-width="2.5" opacity="0.3">${text}</text>` +
    `<text x="${x}" y="${y}" ${font} fill="${color}">${text}</text></g>`
  )
}

const neonStrip = (x: number, y: number, w: number, color: string, cls: string) =>
  `<g class="neon ${cls}">${r(x, y - 1, w, 3, color, ' opacity="0.25"')}${r(x, y, w, 1, color)}</g>`

function neonSigns(): string {
  let out = ''
  // a vertical HOTEL sign
  out += r(64, 162, 11, 58, '#0a0d22')
  'HOTEL'.split('').forEach((ch, i) => {
    out += neonText(69.5, 172 + i * 11, ch, '#ff3fa4', 9, '')
  })
  out += r(500, 180, 38, 13, '#0a0d22') + neonText(519, 190, 'KINO', '#b45cff', 9, 'n3')
  // a big neon heart
  out += `<g class="neon n3" transform="translate(588 206) scale(3)">${heart(0, 0, '#ff3fa4', ' opacity="0.3"')}</g>`
  out += `<g class="neon n3" transform="translate(591 208) scale(2)">${heart(0, 0, '#ff5fb8')}</g>`
  // neon strips along the facades above the viaduct
  out += neonStrip(0, 254, 120, '#2ef2ff', '')
  out += neonStrip(210, 254, 110, '#ff3fa4', 'n2')
  out += neonStrip(470, 254, 170, '#b45cff', 'n3')
  return out
}

// People in the windows. These six windows are drawn tall, like old Altbau windows,
// so a person fits: 7 by 10, over the grid window whose top left is x, y.
function windowPeople(): string {
  const skin = '#e3b38a'
  const room = (x: number, y: number, fill: string, extra = '') =>
    r(x - 1, y - 2, 7, 10, fill, extra) + r(x - 2, y + 8, 9, 1, '#3a4270')
  const person = (x: number, y: number, hair: string, shirt: string) =>
    r(x + 1, y - 1, 3, 1, hair) + r(x + 1, y, 3, 3, skin) + r(x, y + 3, 5, 5, shirt)
  let out = ''

  // looking out, arms folded on the sill
  const looker = (x: number, y: number, hair: string, shirt: string, cls: string) =>
    room(x, y, '#ffc46b') + `<g class="peek ${cls}">${person(x, y, hair, shirt)}</g>` + r(x - 1, y + 7, 7, 1, skin)
  out += looker(198, 192, '#3a2416', '#3d5a80', '') + looker(352, 220, '#c9a066', '#9b2335', 'peek2')

  // drinking a beer
  out += room(330, 206, '#ff9f43') + person(330, 206, '#111111', '#2f5a4a') +
    `<g class="wsip">${r(335, 205, 1, 4, '#3b7a3b')}${r(335, 204, 1, 1, '#d8d0b0')}${r(335, 209, 1, 1, skin)}</g>`

  // smoking, the smoke drifting out of the window
  out += room(396, 192, '#ffd98a') + person(396, 192, '#5a2a1a', '#6a4c93') +
    r(401, 195, 1, 1, skin) + r(401, 194, 1, 1, '#ff6a2b', ' class="ember"') +
    puff(401, 190, '') + puff(401, 190, 's2') + puff(401, 190, 's3')

  // on the phone, its screen glowing by the ear
  out += room(418, 234, '#ffc46b') + person(418, 234, '#2b1d14', '#e76f51') +
    r(422, 234, 1, 3, '#7fe8ff') + `<circle cx="422.5" cy="235.5" r="2.5" fill="#7fe8ff" opacity="0.3"/>`

  // dancing under party lights: a dark shape, two poses taking turns
  const S = '#24161c'
  out += r(207, 203, 9, 11, '#ff3fa4', ' class="party"') + r(206, 214, 11, 1, '#3a4270') +
    `<g class="sway">${r(210, 206, 3, 3, S)}${r(210, 209, 3, 3, S)}${r(210, 212, 1, 2, S)}${r(212, 212, 1, 2, S)}` +
    `<g class="la" opacity="1">${r(209, 209, 1, 1, S)}${r(208, 205, 1, 4, S)}${r(213, 209, 1, 1, S)}${r(214, 205, 1, 4, S)}</g>` +
    `<g class="lb" opacity="0">${r(208, 209, 2, 1, S)}${r(207, 210, 1, 1, S)}${r(213, 209, 1, 1, S)}${r(214, 205, 1, 4, S)}</g></g>`
  return out
}

// Tags sprayed along the side of the viaduct deck.
function viaductTags(): string {
  const font = 'font-family="sans-serif" font-weight="900" text-anchor="middle"'
  let out = ''
  out += `<text x="38" y="268" ${font} font-size="5" fill="#f2f2f2" opacity="0.8">BLN</text>`
  out += `<text x="166" y="268" ${font} font-size="5" fill="#ff8fd8" opacity="0.8">SK8</text>`
  out += heart(323, 264, '#ff3b3b', ' opacity="0.8"')
  out += `<text x="545" y="268" ${font} font-size="5" fill="#4dff88" opacity="0.8">LOVE</text>`
  return out
}

// A shop built into a viaduct arch. ax is the arch's left edge.
function archShop(ax: number, sign: string, signColor: string, glass: string, inside: string, cls: string): string {
  const x = ax + 12
  return (
    r(x, 282, 44, 18, '#2a1c16') +
    r(x + 2, 286, 40, 12, glass, ' opacity="0.85"') +
    inside +
    r(x + 2, 276, 40, 7, '#0a0d22') +
    neonText(x + 22, 282, sign, signColor, 6, cls) +
    `<ellipse cx="${x + 22}" cy="306" rx="30" ry="5" fill="${glass}" opacity="0.08"/>`
  )
}

function shops(): string {
  let out = ''
  // Döner: a turning spit and a grill glow
  out += archShop(128, 'DÖNER', '#ff5a3a', '#ffb35c',
    r(148, 287, 6, 10, '#8a4a22') + r(148, 289, 6, 1, '#b8743a') + r(148, 292, 6, 1, '#b8743a') + r(148, 295, 6, 1, '#b8743a') +
    r(150, 285, 2, 2, '#c8ccd8') + r(160, 293, 14, 5, '#ff6a2b', ' opacity="0.6"'), '')
  // Vietnamese: red lanterns
  out += archShop(512, 'PHỞ 88', '#2ef2ff', '#ffd98a',
    r(539, 288, 12, 6, '#d9a066', ' opacity="0.7"') +
    `<circle cx="531" cy="289" r="3" fill="#ff3b3b"/><circle cx="561" cy="289" r="3" fill="#ff3b3b"/>` +
    r(530, 292, 2, 2, '#ffd400') + r(560, 292, 2, 2, '#ffd400'), 'n2')
  // thrift shops: racks of clothes
  const rack = (x: number, colors: string[]) =>
    r(x, 287, 22, 1, '#3a3a4a') + colors.map((c, i) => r(x + 1 + i * 4, 288, 3, 8, c)).join('')
  out += archShop(0, '2ND HAND', '#ff3fa4', '#ffcf9a', rack(16, ['#c0392b', '#2a9d8f', '#e9c46a', '#6a4c93', '#f4a261']), 'n3')
  out += archShop(576, 'VINTAGE', '#4dff88', '#e8c9ff', rack(592, ['#264653', '#e76f51', '#f1fa8c', '#8ecae6', '#ff99c8']), '')
  // café: an espresso machine and cups on the counter
  out += archShop(64, 'CAFÉ', '#ff8fd8', '#f3c98b',
    r(80, 287, 10, 8, '#b8bcc8') + r(82, 289, 6, 2, '#5a5f70') + r(84, 293, 2, 2, '#3a2416') +
    r(94, 293, 3, 3, '#f2f2f2') + r(99, 293, 3, 3, '#f2f2f2') + r(104, 293, 3, 3, '#f2f2f2') +
    r(110, 287, 8, 9, '#1c2a22') + r(111, 289, 6, 1, '#e8e0d0') + r(111, 292, 4, 1, '#e8e0d0'), 'n2')
  // Turkish tea house: a double teapot and tulip glasses of red tea
  out += archShop(192, 'ÇAY EVİ', '#ff3b3b', '#ffbf80',
    r(210, 291, 8, 6, '#c8ccd8') + r(211, 287, 6, 4, '#dfe3ec') + r(213, 286, 2, 1, '#9aa0b8') +
    [222, 228, 234, 240].map(x => r(x, 293, 2, 3, '#b3261e') + r(x, 292, 2, 1, '#f2e6d0')).join(''), 'n3')
  // Korean restaurant: a table grill with smoke and a paper lantern
  out += archShop(256, 'SEOUL', '#7aa7ff', '#ffd9a0',
    r(276, 293, 14, 3, '#3a2a22') + r(280, 291, 6, 2, '#ff6a2b') +
    r(282, 288, 2, 2, '#c9cedb', ' class="smoke" opacity="0.3"') + r(285, 288, 2, 2, '#c9cedb', ' class="smoke s2" opacity="0"') +
    r(300, 286, 5, 6, '#ff5a5a') + r(301, 292, 3, 1, '#ffd400'), '')
  // Imbiss: currywurst on paper plates
  out += archShop(448, 'IMBISS', '#ffd400', '#ffe1a8',
    r(466, 292, 10, 3, '#f2f2f2') + r(467, 291, 8, 2, '#b8451f') +
    r(480, 292, 10, 3, '#f2f2f2') + r(481, 291, 8, 2, '#b8451f') + r(494, 287, 6, 8, '#c0392b'), 'n2')
  return out
}

function coupleHearts(): string {
  return (
    heart(264, 283, '#ff4f8b', ' class="heart" opacity="0.9"') +
    heart(268, 283, '#ff7aa8', ' class="heart h2" opacity="0"') +
    heart(262, 283, '#ff4f8b', ' class="heart h3" opacity="0"')
  )
}

// Three lads walking right to left along the pavement.
function boys(): string {
  const fy = 316
  const lad = (x: number, hoodie: string, top: string, isCap: boolean, hasPhone: boolean) =>
    (isCap ? r(x, fy - 20, 6, 2, top) + r(x - 2, fy - 19, 2, 1, top) : r(x + 1, fy - 20, 4, 2, top)) +
    r(x + 1, fy - 18, 4, 4, '#d9a57a') +
    r(x, fy - 14, 7, 8, hoodie) +
    (hasPhone ? r(x - 1, fy - 13, 2, 3, '#7fe8ff') + `<circle cx="${x}" cy="${fy - 14}" r="3" fill="#7fe8ff" opacity="0.18"/>` : '') +
    `<g class="la" opacity="1">${r(x + 1, fy - 6, 2, 6, '#22253a')}${r(x + 4, fy - 6, 2, 6, '#22253a')}</g>` +
    `<g class="lb" opacity="0">${r(x, fy - 6, 2, 6, '#22253a')}${r(x + 5, fy - 6, 2, 6, '#22253a')}</g>` +
    r(x, fy - 1, 3, 1, '#f2f2f2') + r(x + 4, fy - 1, 3, 1, '#f2f2f2')
  return (
    `<g class="boys" transform="translate(318 0)">` +
    lad(0, '#3d5a80', '#111111', true, false) +
    lad(11, '#9b2335', '#3a2416', false, true) +
    lad(22, '#2a2a2a', '#e9c46a', true, false) +
    `</g>`
  )
}

// A pixel car facing right with its wheels on y = g.
function car(body: string, roof: string, g: number): string {
  return (
    `<path d="M36 ${g - 8}L72 ${g - 13}V${g - 2}Z" fill="#ffe08a" opacity="0.06"/>` +
    r(0, g - 9, 36, 6, body) +
    r(8, g - 14, 18, 5, body) +
    r(10, g - 13, 7, 3, '#2a3555') + r(18, g - 13, 6, 3, '#2a3555') +
    roof +
    r(5, g - 4, 6, 4, '#0b0b12') + r(25, g - 4, 6, 4, '#0b0b12') +
    r(7, g - 3, 2, 2, '#5a5f70') + r(27, g - 3, 2, 2, '#5a5f70') +
    r(34, g - 8, 2, 2, '#fff6c0') + r(0, g - 8, 1, 2, '#ff3030')
  )
}

function cars(): string {
  const flip = (inner: string) => `<g transform="matrix(-1 0 0 1 36 0)">${inner}</g>`
  return (
    `<g class="carA" transform="translate(420 0)">${car('#2a9d8f', '', 334)}</g>` +
    `<g class="carC" transform="translate(40 0)">${car('#c0392b', r(9, 333 - 14 + 1, 16, 1, '#e8e0d0'), 334)}</g>` +
    `<g class="carB" transform="translate(150 0)">${flip(car('#f2e2b8', r(14, 352 - 17, 8, 3, '#FFD400'), 352))}</g>`
  )
}

// A Polizei van, white and blue, facing right with its wheels on y = g.
function policeVan(g: number): string {
  return (
    `<path d="M46 ${g - 9}L80 ${g - 14}V${g - 3}Z" fill="#ffe08a" opacity="0.06"/>` +
    r(0, g - 16, 44, 12, '#e8ecf2') +
    r(36, g - 13, 8, 9, '#e8ecf2') + r(44, g - 9, 2, 5, '#e8ecf2') +
    r(37, g - 14, 6, 4, '#2a3555') +
    r(4, g - 13, 7, 3, '#2a3555') + r(14, g - 13, 7, 3, '#2a3555') + r(24, g - 13, 7, 3, '#2a3555') +
    r(0, g - 8, 46, 2, '#2b5cff') +
    r(0, g - 6, 46, 2, '#c8ccd8') +
    r(5, g - 4, 6, 4, '#0b0b12') + r(33, g - 4, 6, 4, '#0b0b12') +
    r(44, g - 8, 2, 2, '#fff6c0') + r(0, g - 10, 1, 3, '#ff3030') +
    // light bar: two blue lamps taking turns
    r(16, g - 18, 12, 2, '#3a3f5a') +
    `<g class="pa" opacity="1"><circle cx="18" cy="${g - 18}" r="5" fill="#3d7bff" opacity="0.35"/>${r(16, g - 19, 4, 2, '#5d9bff')}</g>` +
    `<g class="pb" opacity="0"><circle cx="26" cy="${g - 18}" r="5" fill="#3d7bff" opacity="0.35"/>${r(24, g - 19, 4, 2, '#5d9bff')}</g>`
  )
}

function police(): string {
  return `<g class="police" transform="translate(470 0)"><g transform="matrix(-1 0 0 1 46 0)">${policeVan(352)}</g></g>`
}

// A homeless man sitting against the arch wall with his bags and a cup.
function homeless(): string {
  const x = 336
  const fy = 316
  return (
    r(x - 2, fy - 2, 22, 2, '#8a6a44') + // cardboard to sit on
    `<g class="breathe">` +
    r(x + 2, fy - 18, 5, 3, '#4a4a52') + // beanie
    r(x + 2, fy - 15, 5, 4, '#c99a74') +
    r(x + 2, fy - 12, 2, 2, '#6a5a4a') + // beard
    r(x + 1, fy - 11, 8, 9, '#4a4636') + // coat
    `</g>` +
    r(x + 6, fy - 4, 10, 2, '#2e2e3a') + r(x + 15, fy - 4, 3, 2, '#1b1b22') + // legs out, shoes
    r(x - 1, fy - 3, 3, 3, '#c8ccd8') + r(x - 1, fy - 3, 3, 1, '#9aa0b8') + // cup
    r(x + 9, fy - 12, 9, 6, '#b8946a') + r(x + 10, fy - 10, 7, 1, '#3a2a22') + // cardboard sign
    // bags of his things beside him
    r(x + 20, fy - 8, 8, 8, '#1e1e26') + r(x + 23, fy - 10, 2, 2, '#1e1e26') +
    r(x + 26, fy - 6, 7, 6, '#3a6a8a') + r(x + 28, fy - 7, 3, 1, '#2a4a6a') +
    r(x + 33, fy - 4, 4, 4, '#e8e0d0') + r(x + 34, fy - 5, 2, 1, '#c8c0b0')
  )
}

function dogWalker(): string {
  const fy = 318
  const x = 0
  let out = ''
  out += r(x + 2, fy - 20, 4, 2, '#3a2416') + r(x + 2, fy - 18, 4, 4, '#e3b38a') + r(x + 1, fy - 14, 6, 8, '#4a5a3a')
  out += `<g class="la" opacity="1">${r(x + 2, fy - 6, 2, 6, '#1b1b2b')}${r(x + 5, fy - 6, 2, 6, '#1b1b2b')}</g>`
  out += `<g class="lb" opacity="0">${r(x + 1, fy - 6, 2, 6, '#1b1b2b')}${r(x + 6, fy - 6, 2, 6, '#1b1b2b')}</g>`
  out += r(x + 7, fy - 12, 2, 2, '#e3b38a')
  // leash to the dog ahead
  out += `<line x1="${x + 9}" y1="${fy - 11}" x2="${x + 24}" y2="${fy - 7}" stroke="#9aa0b8" stroke-width="0.6"/>`
  const d = x + 22
  out += r(d, fy - 7, 11, 4, '#8a5a32') + r(d + 10, fy - 10, 4, 4, '#8a5a32') + r(d + 13, fy - 9, 2, 2, '#6a4024')
  out += r(d - 2, fy - 8, 2, 1, '#8a5a32') // tail
  out += `<g class="la" opacity="1">${r(d + 1, fy - 3, 1, 3, '#6a4024')}${r(d + 8, fy - 3, 1, 3, '#6a4024')}</g>`
  out += `<g class="lb" opacity="0">${r(d + 2, fy - 3, 1, 3, '#6a4024')}${r(d + 9, fy - 3, 1, 3, '#6a4024')}</g>`
  return `<g class="walk" transform="translate(90 0)">${out}</g>`
}

export const SCENE =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 360" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">` +
  `<style>${CSS}</style>` +
  `<defs><radialGradient id="lampglow"><stop offset="0" stop-color="#ffcf7a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="moonglow"><stop offset="0.35" stop-color="#f6eed0" stop-opacity="0.18"/><stop offset="1" stop-color="#f6eed0" stop-opacity="0"/></radialGradient>` +
  `<pattern id="win" x="0" y="10" width="11" height="14" patternUnits="userSpaceOnUse"><rect width="5" height="7" fill="#0c1130"/></pattern></defs>` +
  sky() +
  stars() +
  moon() +
  farSkyline() +
  fernsehturm() +
  altbau() +
  windowPeople() +
  neonSigns() +
  train() +
  viaduct() +
  viaductTags() +
  street() +
  spati() +
  shops() +
  [66, 192, 360, 578].map(lamp).join('') +
  cars() +
  police() +
  homeless() +
  smokers() +
  beer() +
  bench() +
  coupleHearts() +
  boys() +
  dogWalker() +
  `</svg>`
