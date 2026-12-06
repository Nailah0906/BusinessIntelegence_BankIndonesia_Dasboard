
import { useEffect, useRef, useState } from 'react'
import './MusicPlayer.css'

export default function MusicPlayer() {
  const audioRef = useRef(null)

  const [isExpanded, setIsExpanded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.35)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error) {
        console.error('Audio gagal diputar:', error)
        setIsPlaying(false)
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return '0:00'

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)

    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleSeek = (event) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = Number(event.target.value)
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  return (
    <div className={`music-player ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <audio
        ref={audioRef}
        src="/music/hong-kong.mp3"
        loop
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {!isExpanded ? (
        <button
          className="music-floating-button"
          onClick={() => setIsExpanded(true)}
          aria-label="Open music player"
          title="Open music player"
        >
          <span className="music-note">♫</span>
          {isPlaying && <span className="music-playing-dot" />}
        </button>
      ) : (
        <div className="music-player-panel">
          <div className="music-player-top">
            <div className="music-cover">
              <span>♫</span>
            </div>

            <div className="music-track-info">
              <span className="music-eyebrow">
                {isPlaying ? 'NOW PLAYING' : 'BACKGROUND MUSIC'}
              </span>
              <strong>Hong Kong</strong>
              <span className="music-artist">The Weeknd</span>
            </div>

            <button
              className="music-close-button"
              onClick={() => setIsExpanded(false)}
              aria-label="Close music player"
              title="Close player"
            >
              ×
            </button>
          </div>

          <div className="music-progress">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={Math.min(currentTime, duration || 100)}
              onChange={handleSeek}
              aria-label="Music progress"
            />
            <span>{formatTime(duration)}</span>
          </div>

          <div className="music-player-bottom">
            <span className="music-volume-label">Background music</span>

            <div className="music-volume-control">
              <span>♫</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                aria-label="Volume"
              />
            </div>

            <button
              className="music-play-button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? 'Ⅱ' : '▶'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
