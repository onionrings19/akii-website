import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { domAnimation, LazyMotion, MotionConfig, useReducedMotion } from 'motion/react'
import Envelope from './components/Envelope.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import Countdown from './components/Countdown.jsx'
import Rsvp from './components/Rsvp.jsx'
import {
  eventDate, venueQuery, ninangs, ninongs, godparentColors, guestColors, healthReminders, gifts,
} from './invitation.js'

function Art({ name, alt = '', className = '' }) {
  return <img src={`/art/${name}.webp`} alt={alt} className={className} loading="lazy" decoding="async" />
}

const frameArt = {
  arch: [['lily-corner', 'top-left'], ['pink-blossoms', 'top-center'], ['flower-stem', 'bottom-right']],
  step: [['step-flowers', 'top-right'], ['pink-blossoms', 'top-center'], ['step-flowers', 'bottom-left']],
}

function Panel({ id, variant = 'arch', children, decoration = frameArt[variant] ?? [], className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`panel panel-${variant} ${className}`}>
      <div className="panel-frame" aria-hidden="true" />
      {decoration.map(([name, position], index) => (
        <ScrollReveal
          key={position}
          className={`panel-decoration decoration-${position}`}
          side={position.endsWith('left') ? 'left' : position.endsWith('right') ? 'right' : undefined}
          delay={index * 0.07}
        >
          <Art name={name} />
        </ScrollReveal>
      ))}
      <div className="panel-content">{children}</div>
    </section>
  )
}

function Heading({ id, children, kicker, green = false }) {
  return (
    <ScrollReveal className="panel-heading">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={`${id}-title`} className={green ? 'green-heading' : undefined}>{children}</h2>
      <div className="gold-line" aria-hidden="true" />
    </ScrollReveal>
  )
}

function Dedication() {
  return (
    <Panel
      id="dedication"
      variant="gold"
      decoration={[[ 'rose-corner', 'top-left' ], [ 'small-rose', 'mid-right' ], [ 'garden-wreath', 'bottom-center' ]]}
    >
      <ScrollReveal>
        <Art name="book" className="dedication-book" />
        <p className="kicker">Please join us for the</p>
        <p className="dedication-label">Dedication</p>
        <p className="kicker dedication-of">of</p>
        <h1 id="dedication-title" tabIndex={-1}>Akira Elise</h1>
      </ScrollReveal>
      <ScrollReveal delay={0.08}>
        <time className="dedication-time" dateTime={eventDate}>
          <span>Monday</span>
          <strong>December 21, 2026</strong>
          <span>at 3:30 PM</span>
        </time>
        <div className="gold-line" aria-hidden="true" />
        <p className="dedication-place"><strong>Fitzgerald Event Venue and Rental</strong><br />Surigao City</p>
      </ScrollReveal>
    </Panel>
  )
}

function Verse() {
  return (
    <Panel
      id="verse"
      variant="verse"
      decoration={[['pink-blossoms', 'top-center'], ['petals', 'scattered'], ['pink-flower', 'lower-left']]}
    >
      <h2 id="verse-title" className="sr-only">Psalm 127:3</h2>
      <ScrollReveal>
        <Art name="portrait-verse" alt="Akira Elise asleep in a lavender floral arrangement" className="verse-portrait" />
      </ScrollReveal>
      <ScrollReveal delay={0.09}>
        <blockquote>“Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.”</blockquote>
        <p className="verse-citation">Psalm 127:3</p>
      </ScrollReveal>
    </Panel>
  )
}

function Location() {
  return (
    <Panel id="location">
      <Heading id="location">Location</Heading>
      <ScrollReveal side="left" delay={0.05}>
        <Art name="venue" alt="Watercolor illustration of the venue and pool" className="venue-art" />
      </ScrollReveal>
      <ScrollReveal delay={0.09}>
        <p className="venue-name">Fitzgerald’s</p>
        <p className="venue-subtitle">Event Venue &amp; Rental</p>
        <address>Purok 4, Barangay Lipata<br />Surigao City, Philippines 8400</address>
        <a className="action map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueQuery)}`} target="_blank" rel="noopener noreferrer">
          Google Maps
        </a>
      </ScrollReveal>
    </Panel>
  )
}

function Sponsors({ id, title, names, variant, decoration }) {
  return (
    <Panel id={id} variant={variant} decoration={decoration} className="sponsor-panel">
      <Heading id={id} kicker="Our beloved">{title}</Heading>
      <ScrollReveal delay={0.08}>
        <ul className="sponsors">{names.map(name => <li key={name}>{name}</li>)}</ul>
      </ScrollReveal>
    </Panel>
  )
}

function Palette({ colors }) {
  return (
    <ul className="palette">
      {colors.map(([name, color]) => (
        <li key={name}>
          <span className="swatch" style={{ '--swatch': color }} aria-hidden="true" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

function DressCode() {
  return (
    <Panel id="dress-code" variant="step" decoration={[...frameArt.step, ['butterfly', 'upper-right'], ['butterfly', 'lower-left']]}>
      <Heading id="dress-code">Dress Code</Heading>
      <ScrollReveal>
        <p className="section-copy">As we celebrate our little one’s special day, we’d love for you to dress in these lovely shades.</p>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h3>For the Godparents</h3>
        <div className="godparent-attire">
          <div className="attire-art">
            <Art name="dress" alt="Cream dress" />
            <Art name="menswear" alt="Cream and beige menswear" />
          </div>
          <Palette colors={godparentColors} />
        </div>
      </ScrollReveal>
      <div className="heart-divider" aria-hidden="true">♡</div>
      <ScrollReveal delay={0.08}>
        <h3>For Guests</h3>
        <Palette colors={guestColors} />
      </ScrollReveal>
    </Panel>
  )
}

function HealthProtocol() {
  return (
    <Panel id="health-protocol">
      <Heading id="health-protocol">Health Protocol</Heading>
      <ScrollReveal>
        <p className="section-copy">Tiny hands, tiny feet, and a little one so sweet! Help us keep our precious blessing safe with these gentle reminders.</p>
      </ScrollReveal>
      <ul className="health-grid">
        {healthReminders.map(([art, title, description], index) => (
          <li key={art}>
            <ScrollReveal delay={(index % 2) * 0.06}>
              <Art name={art} />
              <h3>{title}</h3>
              <p>{description}</p>
            </ScrollReveal>
          </li>
        ))}
      </ul>
      <ScrollReveal>
        <p className="section-copy">Your love and understanding mean the world to us. Thank you for keeping our little one safe! ♡</p>
      </ScrollReveal>
    </Panel>
  )
}

function GiftGuide() {
  return (
    <Panel id="gift-guide" variant="wave" decoration={[[ 'gift-bow', 'top-center' ]]}>
      <ScrollReveal><Art name="gifts" className="gift-heading-art" /></ScrollReveal>
      <Heading id="gift-guide">Gift Guide</Heading>
      <ScrollReveal>
        <p className="section-copy">Your presence is the sweetest gift of all! But if you wish to bring a little something, here are a few thoughtful ideas for our baby girl.</p>
      </ScrollReveal>
      <ul className="gift-grid">
        {gifts.map(([art, title, detail], index) => (
          <li key={art}>
            <ScrollReveal delay={(index % 4) * 0.05}>
              <Art name={art} />
              <p>{title}{detail && <small>{detail}</small>}</p>
            </ScrollReveal>
          </li>
        ))}
      </ul>
      <ScrollReveal>
        <p className="section-copy">Every little gift is appreciated, but your love and prayers mean the most!</p>
      </ScrollReveal>
    </Panel>
  )
}

function EventCountdown() {
  return (
    <Panel id="countdown">
      <Heading id="countdown">Countdown</Heading>
      <ScrollReveal>
        <p className="section-copy">Counting down to our baby girl’s baptism</p>
        <Countdown />
      </ScrollReveal>
      <ScrollReveal delay={0.06}>
        <p className="section-copy">A precious little soul, a beautiful journey of faith, and a lifetime of blessings.</p>
      </ScrollReveal>
      <ScrollReveal delay={0.12}>
        <Art name="portrait-clock" alt="Portrait of Akira Elise surrounded by pink roses" className="countdown-portrait" />
        <p className="section-copy">We can’t wait to celebrate with you!</p>
      </ScrollReveal>
    </Panel>
  )
}

function InvitationRsvp() {
  return (
    <Panel id="rsvp" variant="step">
      <Heading id="rsvp" green>RSVP</Heading>
      <ScrollReveal>
        <p className="section-copy">Little blessings are even sweeter when shared with loved ones. We’d be honored to have you join us for this special celebration.</p>
      </ScrollReveal>
      <ScrollReveal delay={0.07}><Rsvp /></ScrollReveal>
      <ScrollReveal delay={0.08}>
        <Art name="portrait-rsvp" alt="Akira Elise in a flower-shaped portrait" className="rsvp-portrait" />
        <div className="heart-divider" aria-hidden="true">♡</div>
      </ScrollReveal>
    </Panel>
  )
}

const sectionIds = ['dedication', 'verse', 'location', 'ninangs', 'ninongs', 'dress-code', 'health-protocol', 'gift-guide', 'countdown', 'rsvp']

function Invitation() {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState(() => sectionIds.includes(window.location.hash.slice(1)) ? 'open' : 'closed')

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (sectionIds.includes(hash)) document.getElementById(hash)?.scrollIntoView()
  }, [])

  const openingRequested = useRef(false)

  function scrollToInvitation() {
    document.getElementById('dedication-title')?.focus({ preventScroll: true })
    document.getElementById('dedication')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }

  useLayoutEffect(() => {
    if (phase === 'open' && openingRequested.current) {
      openingRequested.current = false
      scrollToInvitation()
    }
  }, [phase, reduced])

  function goToInvitation() {
    if (phase === 'open') {
      scrollToInvitation()
      return
    }
    openingRequested.current = true
    setPhase('open')
  }

  return (
    <main className="invitation">
      <Envelope phase={phase} onOpen={() => setPhase('opening')} onOpened={goToInvitation} />
      {phase === 'open' && (
        <>
          <Dedication />
          <Verse />
          <Location />
          <Sponsors
            id="ninangs" title="Ninangs" names={ninangs} variant="wave"
            decoration={[
              ['yellow-bloom', 'upper-left'], ['yellow-bloom', 'upper-right'],
              ['blue-bloom', 'lower-left'], ['blue-bloom', 'lower-right'], ['wildflower-bunch', 'bottom-center'],
            ]}
          />
          <Sponsors
            id="ninongs" title="Ninongs" names={ninongs} variant="arch"
            decoration={[...frameArt.arch, ['orange-sprig', 'lower-left'], ['yellow-bloom', 'upper-right']]}
          />
          <DressCode />
          <HealthProtocol />
          <GiftGuide />
          <EventCountdown />
          <InvitationRsvp />
        </>
      )}
    </main>
  )
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user"><Invitation /></MotionConfig>
    </LazyMotion>
  )
}
