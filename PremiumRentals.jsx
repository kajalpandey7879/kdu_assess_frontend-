import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const movies = [
  'The Last Horizon',
  'Midnight Echoes',
  'Solaris Rising'
]

function MovieCard({ title }) {
  const [timeLeft, setTimeLeft] = useState(10)
  const [isRunning, setIsRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const intervalRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1)
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  useEffect(() => {
    if (timeLeft <= 0 && isRunning) {
      clearInterval(intervalRef.current)
      setIsRunning(false)
      setFinished(true)
    }
  }, [timeLeft, isRunning])

  function handleStart() {
    if (finished) return
    setIsRunning(true)
  }

  function handleReset() {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setFinished(false)
    setTimeLeft(10)
  }

  function handleWatch() {
    navigate(`/play/${encodeURIComponent(title)}`)
  }

  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <div className="controls">
        <div className="timer">{timeLeft}s</div>
        {!finished && (
          <>
            {!isRunning && (
              <button onClick={handleStart}>Start Countdown</button>
            )}
            {isRunning && <button onClick={handleReset}>Reset</button>}
            {!isRunning && timeLeft < 10 && (
              <button onClick={handleReset}>Reset</button>
            )}
          </>
        )}
        {finished && (
          <button onClick={handleWatch} className="watch-now">Watch Now</button>
        )}
      </div>
    </div>
  )
}

export default function PremiumRentals() {
  return (
    <div className="rentals">
      <p>Exclusive Premium Rentals — start the countdown to unlock watching.</p>
      <div className="movie-list">
        {movies.map((m) => (
          <MovieCard key={m} title={m} />
        ))}
      </div>
    </div>
  )
}
