import { useRef } from 'react'
import { useInView } from 'motion/react'

const petals = [
  [8, 14, 7.3, -4.6, 8, -16, 143],
  [20, 9, 8.1, -2.6, 13, 11, -167],
  [32, 11, 6.7, -5.8, 6, -11, 185],
  [43, 16, 9.2, -1.5, 10, 18, -210],
  [53, 8, 7.8, -6.5, 14, -13, 146],
  [64, 12, 8.6, -3.1, 9, 12, -160],
  [75, 10, 7.4, -5.2, 7, 15, 213],
  [86, 15, 9.3, -2.9, 12, -18, -179],
  [95, 9, 6.8, -4.7, 8, -10, 150],
  [25, 13, 8, -6.9, 11, 17, -218],
  [67, 10, 7, -1.7, 12, -15, 197],
  [83, 8, 8.9, -7.2, 9, 14, -178],
]

export default function FallingPetals({ variant }) {
  const area = useRef(null)
  const visible = useInView(area, { amount: 0.18, margin: '-12px 0px -20px 0px' })

  return (
    <span ref={area} data-visible={visible} className={`falling-petals petals-${variant}`} aria-hidden="true">
      {petals.map(([left, size, duration, delay, drift, sway, spin], index) => (
        <span
          className="petal"
          key={index}
          style={{
            '--left': `${left}%`, '--petal-size': `${size / 3.97}cqw`,
            '--duration': `${duration}s`, '--delay': `${delay}s`,
            '--drift': `${drift}px`, '--sway': `${sway}px`, '--spin': `${spin}deg`,
          }}
        >
          <img src={`/layout/petal-${index % 8 + 1}.webp`} alt="" draggable="false" />
        </span>
      ))}
    </span>
  )
}
