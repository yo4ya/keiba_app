import React from 'react'
import { Link } from 'react-router-dom'
import { mockRaces } from '../../data/mockData'

const RaceList: React.FC = () => {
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
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#2c3e50'
  }

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: '6px',
    padding: '1rem',
    marginBottom: '0.75rem',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
    transition: 'all 0.2s ease'
  }

  const venueStyle: React.CSSProperties = {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  }

  const detailsStyle: React.CSSProperties = {
    fontSize: '0.9rem',
    color: '#666',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem'
  }

  const raceInfoStyle: React.CSSProperties = {
    display: 'flex',
    gap: '0.5rem'
  }

  const horseCountStyle: React.CSSProperties = {
    color: '#888'
  }

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>📅 今日のレース</h3>
      
      {mockRaces.map((race) => (
        <Link
          key={race.raceId}
          to={`/race/${race.raceId}`}
          style={cardStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#e9ecef'
            e.currentTarget.style.borderColor = '#dee2e6'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#f8f9fa'
            e.currentTarget.style.borderColor = '#e9ecef'
          }}
        >
          <div style={venueStyle}>
            <span>🏟️ {race.venue} 第{race.raceNumber}R</span>
            {race.hasRecommendation && <span>⭐</span>}
          </div>
          
          <div style={detailsStyle}>
            <div style={raceInfoStyle}>
              <span>{race.raceTime}</span>
              <span>|</span>
              <span>{race.distance}m</span>
              <span>|</span>
              <span>{race.surface}</span>
            </div>
            <div style={horseCountStyle}>
              予想対象: {race.horseCount}頭
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default RaceList