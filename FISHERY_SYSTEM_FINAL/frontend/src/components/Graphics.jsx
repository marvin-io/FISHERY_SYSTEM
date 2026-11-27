/** Small inline SVG pieces used across the interface. */

/** A bangka: the double-outrigger boat seen all around Bantayan. */
export function Bangka({ size = 40, hull = '#ffffff', accent = '#f08a4b' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="35" cy="14" r="5" fill={accent} />
      <path d="M13 29 L11 21 M35 29 L37 21" stroke={hull} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M3 21 H45" stroke={hull} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2 21 q4 -2 8 0 M38 21 q4 -2 8 0" stroke={hull} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M9 29 H39 q-2 9 -9 9 H18 q-7 0 -9 -9 Z" fill={hull} />
      <path d="M0 43 q6 -4 12 0 t12 0 t12 0 t12 0" stroke={hull} strokeOpacity=".55" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** A repeating wave band. `fill` is the colour of the water. */
export function Waves({ fill = '#f2f7f6', className = '' }) {
  return (
    <svg className={className} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 30 C100 6 200 6 300 30 S500 54 600 30 S800 6 900 30 S1100 54 1200 30 V60 H0 Z"
        fill={fill}
      />
    </svg>
  )
}

const icon = (path) =>
  function Icon({ size = 22 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {path}
      </svg>
    )
  }

export const IconSearch = icon(<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>)
export const IconPrint = icon(<><path d="M7 9V4h10v5" /><rect x="4" y="9" width="16" height="8" rx="2" /><path d="M7 14h10v6H7z" /></>)
export const IconPlus = icon(<path d="M12 5v14M5 12h14" />)
export const IconSort = icon(<><path d="M8 5v14M4.5 15.5L8 19l3.5-3.5" /><path d="M16 19V5M12.5 8.5L16 5l3.5 3.5" /></>)
export const IconMenu = icon(<><path d="M4 6h16M4 12h16M4 18h16" /></>)
export const IconX = icon(<><path d="M6 6l12 12M18 6L6 18" /></>)
export const IconUser = icon(<><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></>)
export const IconLogout = icon(<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></>)
export const IconHome = icon(<><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>)
export const IconList = icon(<><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>)
export const IconSettings = icon(<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.61.87 1.03 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>)
export const IconEye = icon(<><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></>)
export const IconEyeOff = icon(<><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94" /><path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.77 21.77 0 0 1-2.16 3.19" /><path d="M1 1l22 22" /><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" /></>)
