import React from 'react'
import type { Prediction } from '../../types'

interface PredictionTableProps {
  predictions: Prediction[]
}

const PredictionTable: React.FC<PredictionTableProps> = ({ predictions }) => {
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

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.9rem'
  }

  const headerStyle: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    padding: '0.75rem 0.5rem',
    textAlign: 'center',
    borderBottom: '2px solid #dee2e6',
    fontWeight: 'bold',
    color: '#495057'
  }

  const cellStyle: React.CSSProperties = {
    padding: '0.75rem 0.5rem',
    textAlign: 'center',
    borderBottom: '1px solid #dee2e6'
  }

  const horseNameCellStyle: React.CSSProperties = {
    ...cellStyle,
    textAlign: 'left',
    maxWidth: '150px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }

  const probabilityCellStyle: React.CSSProperties = {
    ...cellStyle,
    fontWeight: 'bold'
  }

  // 馬番順にソート
  const sortedPredictions = [...predictions].sort((a, b) => a.horseNumber - b.horseNumber)

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>🎯 予想結果</h3>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headerStyle}>馬番</th>
              <th style={headerStyle}>馬名</th>
              <th style={headerStyle}>複勝確率</th>
            </tr>
          </thead>
          <tbody>
            {sortedPredictions.map((prediction) => (
              <tr key={prediction.horseNumber}>
                <td style={cellStyle}>{prediction.horseNumber}</td>
                <td style={horseNameCellStyle}>
                  {prediction.isRecommended && <span style={{ color: '#f39c12', marginRight: '0.25rem' }}>⭐</span>}
                  {prediction.horseName}
                </td>
                <td style={{
                  ...probabilityCellStyle,
                  color: prediction.isRecommended ? '#27ae60' : '#2c3e50'
                }}>
                  {(prediction.placeProbability * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PredictionTable