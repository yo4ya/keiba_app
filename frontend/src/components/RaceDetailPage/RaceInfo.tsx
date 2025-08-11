import React from 'react'
import type { Race } from '../../types'

interface RaceInfoProps {
  raceInfo: Race
}

const RaceInfo: React.FC<RaceInfoProps> = ({ raceInfo }) => {
  const containerStyle: React.CSSProperties = {
    padding: '1rem',
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '1rem'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '0.5rem'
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