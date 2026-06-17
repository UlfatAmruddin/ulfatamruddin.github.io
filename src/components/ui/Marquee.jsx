const PALETTE = ['red', 'blue', 'green', 'yellow', 'pink', 'teal']

function Row({ items, reverse }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee__row ${reverse ? 'marquee__row--rev' : ''}`}>
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className={`marquee__item marquee__item--${PALETTE[i % PALETTE.length]}`} key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <Row items={items} />
      <Row items={[...items].reverse()} reverse />
    </div>
  )
}
