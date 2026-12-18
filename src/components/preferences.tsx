import { Globe, Monitor, Moon, Sun } from 'lucide-react'
import { LOCALES, LOCALE_LABELS, type LocalePreference, type ThemePreference } from '@/lib/i18n'
import { Choice } from './ui/choice'
import { useSite } from './theme-provider'

export function Preferences() {
  const { t, localePref, themePref, resolvedTheme, setLocalePref, setThemePref } = useSite()
  return <>
    <Choice<LocalePreference> label={t.language} value={localePref} onChange={setLocalePref}
      icon={<Globe size={18} />} options={[{ value: 'auto', label: t.auto, glyph: <Monitor size={15} /> },
        ...LOCALES.map(value => ({ value, label: LOCALE_LABELS[value], hint: value === 'zh-TW' ? '繁' : value === 'zh-CN' ? '简' : value.toUpperCase() }))]} />
    <Choice<ThemePreference> label={t.theme} value={themePref} onChange={setThemePref}
      icon={resolvedTheme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      options={[{ value: 'auto', label: t.auto, glyph: <Monitor size={17} /> }, { value: 'light', label: t.light, glyph: <Sun size={17} /> }, { value: 'dark', label: t.dark, glyph: <Moon size={17} /> }]} />
  </>
}
