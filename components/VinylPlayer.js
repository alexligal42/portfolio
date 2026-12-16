'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export default function VinylPlayer({ tracks = [] }) {
  const availableTracks = tracks.filter((track) => track?.title && track?.audioUrl)
  const [activeIndex, setActiveIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState('')
  const audioRef = useRef(null)
  const autoPlayRef = useRef(false)
  const firstTrackRef = useRef(true)
  const track = availableTracks[activeIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.load()
    const shouldAutoPlay = firstTrackRef.current || autoPlayRef.current
    firstTrackRef.current = false
    autoPlayRef.current = false
    if (!shouldAutoPlay) return
    audio.play().catch((playError) => {
      setPlaying(false)
      setError(
        playError?.name === 'NotAllowedError'
          ? 'Autoplay was blocked. Press play to listen.'
          : 'This track could not be played. Check its audio URL.',
      )
    })
  }, [activeIndex, track?.audioUrl])

  function togglePlayback() {
    const audio = audioRef.current
    if (!audio || !track) return
    setError('')
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    audio.play().catch(() => {
      setPlaying(false)
      setError('This track could not be played. Check its audio URL.')
    })
  }

  function changeTrack(index) {
    if (!availableTracks.length) return
    const nextIndex = (index + availableTracks.length) % availableTracks.length
    autoPlayRef.current = playing
    setPlaying(false)
    setError('')
    setActiveIndex(nextIndex)
  }

  return (
    <div className={`hero-orbit vinyl-player${playing ? ' is-playing' : ''}`} role="group" aria-label="Vinyl music player">
      <div className="record-disc" aria-label={track ? `Vinyl record: ${track.title}` : 'Vinyl record'}>
        <span className="record-grooves" aria-hidden="true" />
        <span className="record-center">
          <Image src="/monogram.svg" alt="Alex Ligal monogram" width={112} height={112} preload />
        </span>
        <span className="record-spindle" aria-hidden="true" />
      </div>

      <div className="vinyl-console">
        <div className="vinyl-controls" aria-label="Playback controls">
          <button
            type="button"
            className="vinyl-play"
            aria-label={playing ? 'Pause track' : 'Play track'}
            aria-pressed={playing}
            disabled={!track}
            onClick={togglePlayback}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {playing
                ? <path d="M8 5h3v14H8zM15 5h3v14h-3z" />
                : <path d="M7 4.8v14.4L19 12 7 4.8Z" />}
            </svg>
          </button>
          {availableTracks.length > 1 && (
            <button type="button" className="vinyl-skip" aria-label="Play next track" onClick={() => changeTrack(activeIndex + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5v14l10-7L5 5Zm11 0v14h3V5h-3Z" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className={`vinyl-mute${muted ? ' is-muted' : ''}`}
            aria-label={muted ? 'Unmute track' : 'Mute track'}
            aria-pressed={muted}
            disabled={!track}
            onClick={() => setMuted((value) => !value)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4Z" />
              {muted
                ? <path d="m16 9 5 6m0-6-5 6" className="vinyl-icon-stroke" />
                : <path d="M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" className="vinyl-icon-stroke" />}
            </svg>
          </button>
        </div>
      </div>
      {error && <p className="vinyl-error" role="status">{error}</p>}

      {track && (
        <audio
          ref={audioRef}
          src={track.audioUrl}
          muted={muted}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setPlaying(false)
            setError('Could not load this track. Check its audio URL.')
          }}
        />
      )}
    </div>
  )
}
