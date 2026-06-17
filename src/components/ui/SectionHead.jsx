export default function SectionHead({ accent, tag, title, hint }) {
  return (
    <div className="section__head">
      <span className={`tag tag--${accent}`}>{tag}</span>
      {title && <h2 className="section__title">{title}</h2>}
      {hint && <p className="section__hint">{hint}</p>}
    </div>
  )
}
