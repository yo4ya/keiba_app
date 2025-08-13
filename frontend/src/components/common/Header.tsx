import React from 'react'

const Header: React.FC = () => {
  return (
    <header style={{
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '1rem',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{
        margin: '0',
        fontSize: '1.5rem',
        fontWeight: 'bold'
      }}>
        KeibaVision - 堅実投資へ導く競馬AI
      </h1>
    </header>
  )
}

export default Header