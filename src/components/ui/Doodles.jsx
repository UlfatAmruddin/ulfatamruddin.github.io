export function Squiggle({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 24" fill="none" aria-hidden="true">
      <path d="M2 12c10-12 20 12 30 0s20-12 30 0 20 12 28 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 2c1 12 9 20 22 22-13 2-21 10-22 22-1-12-9-20-22-22 13-2 21-10 22-22Z" fill="currentColor" />
    </svg>
  )
}

export function Spark({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 0l3.2 12.8L32 16l-12.8 3.2L16 32l-3.2-12.8L0 16l12.8-3.2L16 0Z" fill="currentColor" />
    </svg>
  )
}

export function Arrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 40" fill="none" aria-hidden="true">
      <path d="M2 20c18 4 40 2 56-4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M44 4c6 5 10 8 14 12-6 2-11 5-16 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Blob({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <path
        fill="currentColor"
        d="M44.7,-58.1C56.3,-49.2,63.3,-34.2,66.9,-18.6C70.5,-3,70.7,13.2,64.3,26.5C57.9,39.8,44.9,50.2,30.6,57.6C16.3,65,0.6,69.4,-15.8,67.7C-32.2,66,-49.3,58.2,-59.6,45C-69.9,31.8,-73.4,13.2,-71,-4.2C-68.6,-21.6,-60.3,-37.8,-47.9,-46.9C-35.5,-56,-17.7,-58,0.3,-58.4C18.4,-58.8,36.7,-67,44.7,-58.1Z"
        transform="translate(100 100)"
      />
    </svg>
  )
}
