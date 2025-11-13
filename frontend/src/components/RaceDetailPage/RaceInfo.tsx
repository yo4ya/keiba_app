import React from 'react'
import type { Race } from '../../types'

interface RaceInfoProps {
  raceInfo: Race
}

const RaceInfo: React.FC<RaceInfoProps> = ({ raceInfo }) => {
  const containerStyle: React.CSSProperties = {
    padding: '1.5rem',
    maxWidth: '600px',
    margin: '0 auto',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    marginBottom: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.3)'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '0.75rem'
  }

  const detailsStyle: React.CSSProperties = {
    fontSize: '1rem',
    color: '#7f8c8d',
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap'
  }

  return (
    <div style={containerStyle}>
      <div style={titleStyle}>
        🏟️ {raceInfo.venue} 第{raceInfo.raceNumber}R
      </div>
      
      <div style={detailsStyle}>
        <span>{raceInfo.distance}m</span>
        <span>|</span>
        <span>{raceInfo.surface}</span>
        <span>|</span>
        <span>{raceInfo.raceTime}</span>
      </div>
    </div>
  )
}

export default RaceInfo