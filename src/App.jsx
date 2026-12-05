import { useLayoutEffect, useRef, useState } from 'react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Envelope from './components/Envelope.jsx'
import Countdown from './components/Countdown.jsx'
import FallingPetals from './components/FallingPetals.jsx'
import { useBackgroundMusic } from './components/BackgroundMusic.jsx'
import Rsvp from './components/Rsvp.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import { DesignArtwork, DesignText } from './components/DesignLayers.jsx'
import { eventDate, venueQuery, ninangs, ninongs } from './invitation.js'

const sections = new Map([
  [2, 'dedication'],
  [3, 'verse'],
  [4, 'location'],
  [5, 'ninangs'],
  [6, 'ninongs'],
  [7, 'dress-code'],
  [8, 'health-protocol'],
  [9, 'gift-guide'],
  ['monetary-gift', 'monetary-gift'],
  [10, 'countdown'],
  [11, 'rsvp'],
])
const pageOrder = [...sections.keys()]
const sectionIds = new Set(sections.values())

const stripedPages = new Set([2, 3, 5, 7, 9, 'monetary-gift', 11])

function changesPaper(from, to) {
  return sections.has(from) && sections.has(to) && stripedPages.has(from) !== stripedPages.has(to)
}

function Panel({ page, children }) {
  const id = sections.get(page)
  const index = pageOrder.indexOf(page)
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={stripedPages.has(page) ? 'striped-section' : undefined}>
      {changesPaper(pageOrder[index - 1], page) && <div className="paper-spacing" aria-hidden="true" />}
      <div className="design-page">
        {page === 11 && <div className="rsvp-paper" aria-hidden="true"><div /><div /><div /></div>}
        <DesignArtwork page={page} />
        {children}
      </div>
      {changesPaper(page, pageOrder[index + 1]) && <div className="paper-spacing" aria-hidden="true" />}
    </section>
  )
}

function Heading({ page, className = '' }) {
  return <DesignText as="h2" id={`${sections.get(page)}-title`} page={page} item="title" className={`page-heading ${className}`} />
}

function Dedication() {
  return (
    <Panel page={2}>
      <DesignText page={2} item="join" />
      <DesignText page={2} item="title" caps className="dedication-label" />
      <DesignText page={2} item="of" />
      <DesignText page={2} item="name" as="h1" id="dedication-title" tabIndex={-1} className="dedication-name" delay={.08} />
      <DesignText page={2} item="weekday" caps />
      <DesignText page={2} item="date" caps><time dateTime={eventDate}>December 21, 2026</time></DesignText>
      <DesignText page={2} item="time" caps />
      <DesignText page={2} item="venue" className="dedication-venue" delay={.11}>
        Fitzgerald Event Venue<br />and Rental<br /><span>Surigao City</span>
      </DesignText>
    </Panel>
  )
}

function Verse() {
  return (
    <Panel page={3}>
      <FallingPetals variant="verse" />
      <h2 id="verse-title" className="sr-only">Psalm 127:3</h2>
      <DesignText page={3} item="verse" as="blockquote" className="verse-copy">
        “Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.”<br />
        <cite>Psalm 127:3</cite>
      </DesignText>
    </Panel>
  )
}

function Location() {
  return (
    <Panel page={4}>
      <Heading page={4} />
      <DesignText page={4} item="venue" className="venue-heading" />
      <DesignText page={4} item="address" as="address">
        Purok 4, Barangay Lipata,<br />Surigao City, Philippines,<br />8400
      </DesignText>
      <DesignText page={4} item="map">
        <a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueQuery)}`} target="_blank" rel="noopener noreferrer">
          Google Maps
        </a>
      </DesignText>
    </Panel>
  )
}

function Sponsors({ page, names }) {
  return (
    <Panel page={page}>
      <DesignText page={page} item="eyebrow" />
      <Heading page={page} />
      <DesignText page={page} item="names" as="ul" caps className="sponsor-list" delay={.08}>
        {names.map(name => <li key={name}>{name}</li>)}
      </DesignText>
    </Panel>
  )
}

const dressLabels = ['godparents', 'palette', 'cloud', 'cream', 'guests', 'linen', 'greige', 'taupe']
const careItems = ['kisses', 'smoke', 'hands', 'mask']
const giftItems = ['formula', 'clothes', 'cash', 'mustela', 'toys', 'wipes', 'diapers']

function DressCode() {
  return (
    <Panel page={7}>
      <Heading page={7} />
      <DesignText page={7} item="intro" className="design-intro" />
      {dressLabels.map((item, index) => <DesignText page={7} item={item} className={item === 'godparents' ? 'attire-label godparents-label' : 'attire-label'} key={item} delay={(index % 3) * .04} />)}
    </Panel>
  )
}

function HealthProtocol() {
  return (
    <Panel page={8}>
      <Heading page={8} />
      <DesignText page={8} item="intro" className="design-intro" />
      {careItems.map((item, index) => <DesignText page={8} item={item} className="health-copy" key={item} delay={(index % 2) * .06} />)}
      <DesignText page={8} item="closing" className="design-intro" />
    </Panel>
  )
}

function GiftGuide() {
  return (
    <Panel page={9}>
      <Heading page={9} />
      <DesignText page={9} item="intro" className="design-intro" />
      {giftItems.map((item, index) => <DesignText page={9} item={item} className={index < 4 ? 'gift-label' : 'gift-label gift-label-lower'} key={item} delay={(index % 4) * .035} />)}
      <DesignText page={9} item="closing" className="design-intro gift-closing" />
    </Panel>
  )
}

function MonetaryGift() {
  return (
    <Panel page="monetary-gift">
      <Heading page="monetary-gift" />
      <ScrollReveal className="monetary-gift-position">
        <figure className="monetary-gift-card">
          <figcaption>
            <span className="monetary-gift-name">Krystal Dawn Laviña</span>
            <span className="monetary-gift-account">Maya · +63 *** *** 4779</span>
          </figcaption>
          <img
            className="monetary-gift-qr"
            src="/layout/monetary-gift-qr.png"
            alt="Maya and InstaPay QR code for a monetary gift"
            width="184"
            height="184"
            loading="lazy"
            decoding="async"
          />
          <p className="monetary-gift-fees">Transfer fees may apply</p>
        </figure>
      </ScrollReveal>
      <DesignText page="monetary-gift" item="message" className="monetary-gift-message" />
    </Panel>
  )
}

function EventCountdown() {
  return (
    <Panel page={10}>
      <Heading page={10} />
      <DesignText page={10} item="intro" className="design-intro" />
      <ScrollReveal className="countdown-position" delay={.07}><Countdown /></ScrollReveal>
      <DesignText page={10} item="blessing" className="design-intro" />
      <DesignText page={10} item="closing" className="design-intro" />
    </Panel>
  )
}

function InvitationRsvp() {
  return (
    <Panel page={11}>
      <Heading page={11} className="rsvp-heading" />
      <DesignText page={11} item="intro" className="design-intro" />
      <ScrollReveal className="rsvp-position" delay={.07}><Rsvp /></ScrollReveal>
    </Panel>
  )
}

function Invitation() {
  const music = useBackgroundMusic()
  const [phase, setPhase] = useState(() => sectionIds.has(window.location.hash.slice(1)) ? 'open' : 'closed')
  const openedFromCover = useRef(false)

  useLayoutEffect(() => {
    if (phase !== 'open') return
    if (openedFromCover.current) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('dedication-title')?.focus({ preventScroll: true })
      return
    }

    const hash = window.location.hash.slice(1)
    if (sectionIds.has(hash)) document.getElementById(hash)?.scrollIntoView()
  }, [phase])

  return (
    <main className="invitation">
      {music.player}
      {phase === 'open' && music.control}
      {phase !== 'open' ? (
        <Envelope
          opening={phase === 'opening'}
          onOpen={() => setPhase('opening')}
          onActivate={music.start}
          onOpened={() => {
            openedFromCover.current = true
            setPhase('open')
          }}
        />
      ) : (
        <>
          <Dedication />
          <Verse />
          <Location />
          <Sponsors page={5} names={ninangs} />
          <Sponsors page={6} names={ninongs} />
          <DressCode />
          <HealthProtocol />
          <GiftGuide />
          <MonetaryGift />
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
