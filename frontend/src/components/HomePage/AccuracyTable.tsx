import React from 'react'
import { mockAccuracyData } from '../../data/mockData'

const AccuracyTable: React.FC = () => {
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

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem'
  }

  const headerStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
    padding: '1rem 0.75rem',
    textAlign: 'center',
    borderBottom: '2px solid #667eea',
    fontWeight: 'bold',
    color: '#667eea'
  }

  const cellStyle: React.CSSProperties = {
    padding: '0.75rem 0.5rem',
    textAlign: 'center',
    borderBottom: '1px solid #dee2e6'
  }

  // 確率範囲内かどうかを判定する関数
  const isWithinRange = (range: string, accuracy: number): boolean => {
    const [minStr, maxStr] = range.split('-')
    const min = parseFloat(minStr)
    const max = parseFloat(maxStr)
    return accuracy >= min && accuracy <= max
  }

  // 確率範囲を百分率表示に変換する関数
  const formatRangeAsPercentage = (range: string): string => {
    const [minStr, maxStr] = range.split('-')
    const min = Math.round(parseFloat(minStr) * 100)
    const max = Math.round(parseFloat(maxStr) * 100)
    return `${min}-${max}%`
  }

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>🎯 予想精度分析</h3>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headerStyle}>確率範囲</th>
              <th style={headerStyle}>対象馬数</th>
              <th style={headerStyle}>的中馬数</th>
              <th style={headerStyle}>的中率</th>
            </tr>
          </thead>
          <tbody>
            {mockAccuracyData.map((data, index) => (
              <tr key={index}>
                <td style={cellStyle}>{formatRangeAsPercentage(data.range)}</td>
                <td style={cellStyle}>{data.totalHorses.toLocaleString()}頭</td>
                <td style={cellStyle}>{data.hitHorses.toLocaleString()}頭</td>
                <td style={{
                  ...cellStyle,
                  fontWeight: 'bold',
                  color: isWithinRange(data.range, data.accuracy) ? '#27ae60' : '#e74c3c'
                }}>
                  {(data.accuracy * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AccuracyTable