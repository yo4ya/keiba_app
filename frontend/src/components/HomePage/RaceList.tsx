import React from 'react'
import { Link } from 'react-router-dom'
import { mockRaces } from '../../data/mockData'

const RaceList: React.FC = () => {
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
    fontSize: '1.4rem',
    fontWeight: 'bold',
    marginBottom: '1.2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  }

  const cardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
    border: '2px solid transparent',
    backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
    borderRadius: '12px',
    padding: '1.2rem',
    marginBottom: '1rem',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.15)'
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
            e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)'
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.15)'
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