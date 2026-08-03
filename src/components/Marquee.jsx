/**
 * Logo wall. Two rows scrolling in opposite directions, each row rendered
 * twice so translateX(-100%) loops seamlessly. Hovering or tab-focusing a row
 * pauses it, so the marks are readable rather than just decorative motion.
 */
function Tile({ item }) {
  return (
    <div className="logo-tile" title={item.name ?? undefined}>
      <picture>
        <source srcSet={`/logos/${item.file}.webp`} type="image/webp" />
        <img
          src={`/logos/${item.file}.webp`}
          alt={item.name ? `${item.name} logo` : 'Product broken down by Arthakram'}
          /* Not lazy: these tiles are permanently in horizontal motion, so a
             lazy image only starts loading as it animates into the mask and
             the tile visibly pops in blank. They are a few KB each. */
          loading="eager"
          fetchPriority="low"
          decoding="async"
        />
      </picture>
    </div>
  )
}

function Row({ items, reverse, duration }) {
  return (
    <div
      className={`marquee${reverse ? ' marquee--reverse' : ''}`}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className="marquee__track">
        {items.map((item) => (
          <Tile item={item} key={item.file} />
        ))}
      </div>
      <div className="marquee__track" aria-hidden="true">
        {items.map((item) => (
          <Tile item={item} key={`${item.file}-clone`} />
        ))}
      </div>
    </div>
  )
}

export default function Marquee({ items }) {
  const mid = Math.ceil(items.length / 2)
  return (
    <div>
      <Row items={items.slice(0, mid)} duration={58} />
      <Row items={items.slice(mid)} duration={64} reverse />
    </div>
  )
}
