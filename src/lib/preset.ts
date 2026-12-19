export const demo = process.env.SITE_PRESET === 'deltropy'
export const mediaDirectory = demo ? 'media' : 'media/prism'
export const siteUrl = () => (process.env.SITE_URL || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/+$/, '')
