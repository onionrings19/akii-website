import { useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'

const springEase = [0.2, 0.75, 0.25, 1]

function Layer({ name, className = '', ...props }) {
  return <img alt="" draggable="false" src={`/art/${name}.webp`} className={className} {...props} />
}

export default function Envelope({ phase, onOpen, onOpened }) {
  const reduced = useReducedMotion()
  const started = useRef(false)
  const opening = phase === 'opening'
  const settled = phase === 'open'

  function open() {
    if (started.current) return
    started.current = true
    onOpen()
    if (reduced) onOpened()
  }

  return (
    <m.section
      className="cover stripes"
      aria-label="Invitation cover"
      initial={false}
      animate={opening && !reduced ? { opacity: [1, 1, 1, 0] } : { opacity: 1 }}
      transition={{ duration: 1.03, times: [0, 0.50, 0.67, 1], ease: springEase }}
      onAnimationComplete={() => { if (opening && !reduced) onOpened() }}
    >
      <button
        className="envelope-button"
        type="button"
        disabled={opening}
        onClick={settled ? onOpened : open}
        aria-label={settled ? 'Go to the invitation' : 'Open Akira Elise’s invitation'}
      >
        <span className="envelope-art" aria-hidden="true">
          <Layer name="petals" className="envelope-petals" />
          <Layer name="white-flowers" className="envelope-flowers flowers-left" />
          <Layer name="white-flowers" className="envelope-flowers flowers-right" />
          <Layer name="envelope-back" className="envelope-back" />
          <m.span
            className="envelope-inserts"
            animate={opening && !reduced ? { y: [0, -58, -76], rotate: [0, -2, 0] } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.8, ease: springEase }}
          >
            <span className="invite-note">
              <Layer name="lace-card" />
              <span>You’re<br />invited!</span>
            </span>
            <Layer name="portrait-a" className="polaroid polaroid-first" />
            <Layer name="portrait-b" className="polaroid polaroid-second" />
          </m.span>
          <Layer name="envelope-front" className="envelope-front" />
          <m.span
            className="envelope-trim"
            animate={opening && !reduced ? { y: 34, opacity: 0, rotate: 4 } : { y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.63, ease: springEase }}
          >
            <Layer name="bow" className="envelope-bow" />
            <Layer name="yellow-sprig" className="envelope-sprig sprig-yellow" />
            <Layer name="cream-sprig" className="envelope-sprig sprig-cream" />
            <Layer name="seal" className="envelope-seal" />
          </m.span>
          <Layer name="butterflies" className="envelope-butterflies" />
        </span>
        <span className="envelope-instruction">
          {settled ? 'View the invitation' : 'Click the envelope to open'}
        </span>
      </button>
    </m.section>
  )
}
