export const presets = {
  deltropy: {
    name: 'Deltropy',
    logo: '/logo.svg',
    darkLogo: '/logo-dark.svg',
    icon: '/favicon.svg',
    darkIcon: '/favicon-dark.svg',
    touch: '/apple-touch-icon.png',
    font: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    light: { accent: '#234bd8', panel: '#edf3ff', end: '#dee8ff' },
    dark: { accent: '#91aeff', panel: '#151b26', end: '#1d2944' },
  },
  deltarag: {
    name: 'DeltaRAG Studio',
    logo: '/deltarag.svg',
    darkLogo: '/deltarag.svg',
    icon: '/deltarag.svg',
    darkIcon: '/deltarag.svg',
    touch: '/deltarag-touch.png',
    font: 'Georgia, "Songti SC", serif',
    light: { accent: '#086757', panel: '#eaf7f4', end: '#d3eee7' },
    dark: { accent: '#68debe', panel: '#112c2a', end: '#173a34' },
  },
}

export function selectBrand(key = 'deltropy') {
  if (!Object.hasOwn(presets, key)) throw new Error(`Unknown brand preset: ${key}`)
  return presets[key as keyof typeof presets]
}

export const brand = selectBrand(process.env.NEXT_PUBLIC_BRAND)
