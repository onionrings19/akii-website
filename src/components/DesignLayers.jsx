import art from '../art-layout.json'
import text from '../text-layout.json'
import ScrollReveal from './ScrollReveal.jsx'

const canvasWidth = 397
const canvasHeight = 559
const percent = (value) => `${value / canvasWidth * 100}cqw`
const scaledTop = (fraction) => `calc(var(--layout-height) * ${fraction})`
const imageNames = {
  'p3-portrait': 'Akira Elise asleep among lavender flowers',
  'p4-venue': 'Watercolor illustration of Fitzgerald’s Event Venue and Rental',
  'p7-outfits': 'Cream dress and beige menswear for the godparents',
  'p10-portrait': 'Akira Elise surrounded by pink roses',
  'p11-portrait': 'Akira Elise in a flower-shaped portrait',
}

export function ArtLayer({ layer, eager = false, clipPath, fillHeight }) {
  const [name, left, top, width, height] = layer
  const y = percent(top / 100 * canvasHeight)
  return (
    <img
      className={name.startsWith('p7-butterfly-') ? `art-image page-butterfly ${name}` : 'art-image'}
      style={{ left: `${left}%`, top: y, width: `${width}%`, height: fillHeight ?? percent(height / 100 * canvasHeight), clipPath }}
      src={`/layout/${name}.webp`}
      alt={imageNames[name] || ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'auto' : 'async'}
      draggable="false"
    />
  )
}

// The artwork coordinates keep the butterflies in open areas on each panel.
const butterflyPositions = {
  3: [[18, 31], [74, 62]],
  4: [[79, 19], [8, 78]],
  5: [[16, 15], [72, 81]],
  6: [[77, 14], [6, 76]],
  8: [[84, 36], [7, 53]],
  9: [[7, 12], [78, 91]],
  'monetary-gift': [[7, 12], [78, 91]],
  10: [[76, 15], [8, 53]],
  11: [[82, 42], [8, 67]],
}
const butterflyLayers = art[7].filter(([name]) => name.startsWith('p7-butterfly-'))

export function artFor(page) {
  const positions = butterflyPositions[page]
  if (!positions) return art[page]
  return [...art[page], ...positions.map(([left, top], index) => {
    const [name, , , width, height] = butterflyLayers[index]
    return [name, left, top, width, height]
  })]
}

// The heading bouquets share sprites with the surrounding flowers.
const headingBouquets = {
  'p4-flowers': [36, 0, 65, 20],
  'p6-flowers': [35, 0, 64, 21],
  'p7-flowers-top': [0, 0, 42, 100],
  'p8-flowers': [33, 0, 64, 20],
  'p10-flowers': [36, 0, 66, 20],
  'p11-flowers-top': [30, 0, 65, 42],
}

function headingClips(bounds) {
  if (!bounds) return {}
  const [left, top, right, bottom] = bounds.map(coordinate => `${coordinate}%`)
  const bouquet = `${left} ${top}, ${right} ${top}, ${right} ${bottom}, ${left} ${bottom}, ${left} ${top}`
  return {
    still: `polygon(${bouquet})`,
    animated: `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${bouquet}, 0 0)`,
  }
}

// These artwork files contain multiple motifs separated by transparent rows.
// Give each band its own observer so the lower motifs reveal as guests reach them.
function artMotion(name) {
  if (name.includes('flowers') || name === 'p2-roses' || name === 'p2-wreath') return 'flower-sway'
  if (name === 'p9-gift-stack') return 'gift-wiggle'
  return ''
}

const bandCuts = {
  'p3-flowers': [0, .25, .6, 1],
  'p4-flowers': [0, .5, 1],
  'p5-flowers': [0, .3, .6, 1],
  'p6-flowers': [0, .25, .55, 1],
  'p7-swatches': [0, .5, 1],
  'p8-flowers': [0, .5, 1],
  'p9-gifts': [0, .55, 1],
  'p10-flowers': [0, .5, 1],
  'p11-flowers-top': [0, .45, 1],
  'p11-flowers-bottom': [0, .4, .7, 1],
}

export function DesignArtwork({ page }) {
  return artFor(page).flatMap((layer, index) => {
    const [name, left, top, width, height] = layer
    if (name.endsWith('-paper')) {
      // These exports include a thin white rim at the bottom. Extend them just past the clip.
      const fillHeight = ['p7-paper', 'p9-paper'].includes(name) ? '100.25%' : '100%'
      return <ArtLayer key={name} layer={layer} eager={page === 2} fillHeight={fillHeight} />
    }

    const offset = page === 11 && (name.endsWith('-bottom') || name.endsWith('-portrait'))
    const side = name.includes('flowers') ? (index % 2 ? 'left' : 'right') : undefined
    const cuts = bandCuts[name] ?? [0, 1]
    const clips = headingClips(headingBouquets[name])
    const animatedLayers = cuts.slice(0, -1).map((start, band) => {
      const bandTop = top + height * start
      const bandHeight = height * (cuts[band + 1] - start)
      const bandHeightCss = percent(bandHeight / 100 * canvasHeight)
      let y = scaledTop(bandTop / 100)
      if (name === 'p2-wreath') y = `calc(${top + height}% - ${bandHeightCss})`
      else if (page === 2) y = `${bandTop}%`
      return (
        <ScrollReveal
          key={`${name}-${band}`}
          className="page-art"
          style={{
            left: `${left}%`,
            top: offset ? `calc(${y} + var(--extra-height))` : name === 'p9-gifts' && band === 0
              ? `calc(${y} + var(--gift-top-row-offset))`
              : y,
            width: `${width}%`,
            height: bandHeightCss,
          }}
          side={side}
          delay={(index % 3) * .05}
        >
          <div className={`art-band ${cuts.length === 2 ? 'art-band--unclipped' : ''} ${artMotion(name)}`}>
            <ArtLayer layer={[name, 0, -height * start, 100, height]} eager={page === 2} clipPath={clips.animated} />
            {name === 'p10-portrait' && (
              <div className="portrait-frame">
                <ArtLayer layer={['p10-portrait-frame', 0, 0, 100, height]} />
              </div>
            )}
          </div>
        </ScrollReveal>
      )
    })
    if (clips.still) animatedLayers.push(<ArtLayer key={`${name}-heading`} layer={layer} clipPath={clips.still} />)
    return animatedLayers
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
      style={{ left: `${left / canvasWidth * 100}%`, top: page === 2 ? `${top / canvasHeight * 100}%` : scaledTop(top / canvasHeight), width: `${width / canvasWidth * 100}%` }}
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
