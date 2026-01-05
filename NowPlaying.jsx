import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function NowPlaying() {
  const { title } = useParams()
  const decoded = decodeURIComponent(title || '')

  return (
    <div className="now-playing">
      <h2>{decoded}</h2>
      <p>Now Playing: {decoded}</p>
      <p>
        <Link to="/">Back to Rentals</Link>
      </p>
    </div>
  )
}
