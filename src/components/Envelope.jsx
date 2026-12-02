import { m, useReducedMotion } from 'motion/react'
import { ArtLayer, artFor } from './DesignLayers.jsx'
import FallingPetals from './FallingPetals.jsx'

const ease = [0.2, 0.75, 0.25, 1]
const openingDuration = 2
const [paper, back, cards, front, butterflies] = artFor(1)

export default function Envelope({ opening, onOpen, onOpened, onActivate }) {
  const reduced = useReducedMotion()

  return (
    <m.section
      className="cover"
      aria-label="Invitation cover"
      initial={false}
      animate={opening ? { opacity: [1, 1, 1, 0] } : { opacity: 1 }}
      transition={reduced ? { duration: 0 } : { duration: openingDuration, times: [0, .42, .67, 1], ease }}
      onAnimationComplete={() => { if (opening) onOpened() }}
    >
      <button
        className="envelope-button"
        type="button"
        disabled={opening}
        onClick={() => {
          onActivate()
          if (reduced) onOpened()
          else onOpen()
        }}
        aria-label="Open Akira Elise’s invitation"
      >
        <ArtLayer layer={paper} eager />
        <FallingPetals variant="cover" />
        <ArtLayer layer={back} eager />
        <m.span
          className="cover-art-slot"
          animate={opening ? { y: ['0cqw', '-11cqw', '-20cqw'] } : { y: '0cqw' }}
          transition={{ duration: openingDuration * .79, ease }}
        >
          <ArtLayer layer={cards} eager />
        </m.span>
        <m.span
          className="cover-art-slot"
          animate={opening ? { y: '8cqw', opacity: 0 } : { y: '0cqw', opacity: 1 }}
          transition={{ duration: openingDuration * .62, ease }}
        >
          <ArtLayer layer={front} eager />
        </m.span>
        <span className="cover-art-slot envelope-butterflies">
          <ArtLayer layer={butterflies} eager />
        </span>
        <span className="envelope-instruction">Click the envelope<br />to open</span>
      </button>
    </m.section>
  )
}
