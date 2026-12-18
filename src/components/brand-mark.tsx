import { useOptions } from '@/components/site-options'
import { brand } from '@/config/brand'
import { useSite } from './theme-provider'

export function BrandMark({ size, decorative = false }: { size: number; decorative?: boolean }) {
  const { resolvedTheme } = useSite()
  const { s } = useOptions()
  const dark = resolvedTheme === 'dark'
  return (
    <img alt={decorative ? '' : s.organization || brand.name}
      src={dark ? s.darkLogo || s.logo || brand.darkLogo : s.logo || brand.logo}
      width={size} height={size}
      className={dark && !s.darkLogo && brand.darkLogo === brand.logo ? 'shrink-0 invert' : 'shrink-0'} />
  )
}
