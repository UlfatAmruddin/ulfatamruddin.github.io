export default function CircleBadge({ text = 'OPEN TO WORK • AVAILABLE 2026 • ' }) {
  return (
    <div className="circlebadge" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="circlebadge__svg">
        <defs>
          <path id="cb-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="circlebadge__text">
          <textPath href="#cb-path" startOffset="0" textLength="276" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="circlebadge__star">★</span>
    </div>
  )
}
