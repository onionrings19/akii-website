import { useCallback, useEffect, useRef, useState } from 'react'

import track from '../assets/background-music.mp3?url'

export function useBackgroundMusic() {
  const audioRef = useRef(null)
  const enabled = useRef(false)
  const suspended = useRef(false)
  const [playing, setPlaying] = useState(false)

  const sync = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (enabled.current && !suspended.current && document.visibilityState === 'visible') {
      audio.play().catch(error => {
        if (error.name !== 'AbortError') setPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    function pauseForPageHide() {
      suspended.current = true
      sync()
    }
    function resumeForPageShow() {
      suspended.current = false
      sync()
    }

    document.addEventListener('visibilitychange', sync)
    document.addEventListener('freeze', pauseForPageHide)
    document.addEventListener('resume', resumeForPageShow)
    window.addEventListener('pagehide', pauseForPageHide)
    window.addEventListener('pageshow', resumeForPageShow)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      document.removeEventListener('freeze', pauseForPageHide)
      document.removeEventListener('resume', resumeForPageShow)
      window.removeEventListener('pagehide', pauseForPageHide)
      window.removeEventListener('pageshow', resumeForPageShow)
      audio.pause()
    }
  }, [sync])

  function start() {
    enabled.current = true
    sync()
  }

  function toggle() {
    enabled.current = audioRef.current.paused
    sync()
  }

  return {
    start,
    player: (
      <audio
        ref={audioRef}
        src={track}
        preload="none"
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
    ),
    control: (
      <button type="button" className="music-control" onClick={toggle} aria-label={playing ? 'Pause background music' : 'Play background music'}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
      </button>
    ),
  }
}
