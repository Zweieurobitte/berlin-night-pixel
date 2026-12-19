import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Berlin Night Pixel: a dark navy look with U-Bahn yellow and warm window orange,
// over a pixel-art Berlin night.
const { theme, problems } = makeColors({
  label: 'Berlin Night Pixel',
  only: 'dark',
  roles: { accent: '#FFD400', warning: '#FF9F43', danger: '#ff5c57', success: '#7bd88f', pro: '#b79cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0B1020',
        'surface-1': '#10172b',
        'surface-2': '#141c34',
        'surface-3': '#18213b',
        'text-primary': '#EDEDED',
        'text-secondary': '#c8cad6',
        'text-muted': '#9ea3ba',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  // The scene stays dim and frosted behind the chat so words read first.
  backdrop: { scene: 'berlin-night', glass: { blur: 12, tint: '#0B1020', opacity: 0.72 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { color: '#EDEDED' },
    // Headings get the pixel feel: monospaced, spaced out, U-Bahn yellow.
    Heading: { color: '#FFD400', fontFamily: ['mono'], fontWeight: 'bold', letterSpacing: 1 },
    UserMessage: { backgroundColor: '#18203e', borderColor: '#FFD400', borderWidth: 1, radius: 2, padding: 12 },
    AssistantMessage: { backgroundColor: '#0e1428', borderColor: '#232c52', borderWidth: 1, radius: 2, padding: 12 },
    ToolUse: { color: '#FF9F43', backgroundColor: '#10172b', radius: 2, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An older build that refuses `style` still gets the colours and the scene.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)
    return (
      <Svg
        source={SCENE}
        alt="A pixel-art Berlin night: the TV tower with its blinking red light, old apartment blocks with lit windows, a yellow U-Bahn crossing a viaduct, people smoking and drinking outside a corner shop, a couple on a bench and someone walking a dog."
        isInteractive
      />
    )
  })
}
