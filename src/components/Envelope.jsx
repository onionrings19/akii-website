import { m, useReducedMotion } from 'motion/react'
import { ArtLayer, artFor } from './DesignLayers.jsx'
import FallingPetals from './FallingPetals.jsx'

const ease = [0.2, 0.75, 0.25, 1]
const extractEase = [0.42, 0, 0.22, 1]
const openingDuration = 2
const [paper, back, cards, front, butterflies] = artFor(1)

export default function Envelope({ opening, onOpen, onOpened, onActivate }) {
  const reduced = useReducedMotion()
  const envelopeMotion = {
    animate: { y: opening ? '29cqw' : '0cqw' },
    transition: { duration: 1.18, delay: opening ? .26 : 0, ease: extractEase },
  }

  return (
    <section className="cover" aria-label="Invitation cover">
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
        <m.span
          className="cover-art-slot"
          initial={false}
          animate={opening ? { opacity: [1, 1, 0] } : { opacity: 1 }}
          transition={{ duration: openingDuration, times: [0, .79, 1], ease }}
          onAnimationComplete={() => { if (opening) onOpened() }}
        >
          <m.span className="cover-art-slot" {...envelopeMotion}>
            <ArtLayer layer={back} eager />
          </m.span>
          <m.span
            className="cover-art-slot"
            animate={{ y: opening ? '-27.5cqw' : '0cqw' }}
            transition={{ duration: 1.5, ease: extractEase }}
          >
            <ArtLayer layer={cards} eager />
          </m.span>
          <m.span className="cover-art-slot" {...envelopeMotion}>
            <ArtLayer layer={front} eager />
          </m.span>
          <span className="cover-art-slot envelope-butterflies">
            <ArtLayer layer={butterflies} eager />
          </span>
        </m.span>
        <m.span
          className="envelope-instruction"
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: .22 }}
        >
          Click the envelope<br />to open
        </m.span>
      </button>
    </section>
  )
}
