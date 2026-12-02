import art from '../art-layout.json'
import text from '../text-layout.json'
import ScrollReveal from './ScrollReveal.jsx'

const canvasWidth = 397
const canvasHeight = 559
const percent = (value) => `${value / canvasWidth * 100}cqw`
const imageNames = {
  'p3-portrait': 'Akira Elise asleep among lavender flowers',
  'p4-venue': 'Watercolor illustration of Fitzgerald’s Event Venue and Rental',
  'p7-outfits': 'Cream dress and beige menswear for the godparents',
  'p10-portrait': 'Akira Elise surrounded by pink roses',
  'p11-portrait': 'Akira Elise in a flower-shaped portrait',
}

export function ArtLayer({ layer, eager = false }) {
  const [name, left, top, width, height] = layer
  const y = percent(top / 100 * canvasHeight)
  return (
    <img
      className="art-image"
      style={{ left: `${left}%`, top: y, width: `${width}%`, height: percent(height / 100 * canvasHeight) }}
      src={`/layout/${name}.webp`}
      alt={imageNames[name] || ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'auto' : 'async'}
      draggable="false"
    />
  )
}

export function artFor(page) {
  return art[page]
}

export function DesignArtwork({ page }) {
  return artFor(page).map((layer, index) => {
    const name = layer[0]
    if (name.endsWith('-paper')) return <ArtLayer key={name} layer={layer} eager={page === 2} />

    const [, left, top, width, height] = layer
    const offset = page === 11 && (name.endsWith('-bottom') || name.endsWith('-portrait'))
    const y = percent(top / 100 * canvasHeight)
    const side = name.includes('flowers') ? (index % 2 ? 'left' : 'right') : undefined
    // Use the artwork bounds as the observer so reveals line up with its place on the page.
    return (
      <ScrollReveal
        key={name}
        className="page-art"
        style={{ left: `${left}%`, top: offset ? `calc(${y} + var(--extra-height))` : y, width: `${width}%`, height: percent(height / 100 * canvasHeight) }}
        side={side}
        delay={(index % 3) * .05}
      >
        <ArtLayer layer={[name, 0, 0, 100, height]} eager={page === 2} />
      </ScrollReveal>
    )
  })
}

function runStyle(run) {
  return {
    '--size': percent(run.fontSize),
    '--spacing': `${run.spacing ?? 0}em`,
    color: run.color,
    fontStyle: run.italic ? 'italic' : undefined,
    fontWeight: run.bold ? 700 : undefined,
    '--line-height': run.height,
  }
}

export function DesignText({ page, item, as: Tag = 'p', children, className = '', id, tabIndex, caps = false, delay = 0 }) {
  const { box, runs } = text[page][item]
  const [left, top, width] = box
  const multi = runs.length > 1
  return (
    <ScrollReveal
      className="text-position"
      style={{ left: `${left / canvasWidth * 100}%`, top: percent(top), width: `${width / canvasWidth * 100}%` }}
      delay={delay}
    >
      <Tag
        id={id}
        tabIndex={tabIndex}
        className={`design-text ${caps ? 'design-caps' : ''} ${!multi && runs[0].script ? 'design-script' : ''} ${className}`}
        style={runStyle(runs[0])}
      >
        {children ?? (multi ? runs.filter(run => run.text.trim()).map((run, i) => (
          <span key={i} className={`design-run ${run.script ? 'design-script' : ''}`} style={runStyle(run)}>{run.text}</span>
        )) : runs[0].text)}
      </Tag>
    </ScrollReveal>
  )
}
