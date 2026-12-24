export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 36" width="72" height="36" fill="currentColor">
      <path d="M9 1H37L34.8 9.4H17.3L16.1 14H32L30 21.5H14.1L12.8 26.6H30.3L28 35H0Z" />
      <path d="M39 1H52.5L53.8 19.2L65.3 1H79.2L70.2 35H60.3L65.4 15.5L53.1 35H45.8L44.3 15.5L39.2 35H30Z" />
    </svg>
  )
}
export function Arrow({ angle = 0, size = 24 }: { angle?: number; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      style={{ rotate: angle + 'deg' }}
    >
      <path d="M2.5 12H21M13 3.5l8.5 8.5-8.5 8.5" />
    </svg>
  )
}
export function Star() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={'rotate(' + i * 30 + ' 16 16)'} d="M14 0h4v32h-4Z" />
      ))}
    </svg>
  )
}
export function Globe() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" />
      <path d="M2 12H22M4 6.5Q12 9 20 6.5 M4 17.5Q12 15 20 17.5" />
    </svg>
  )
}
