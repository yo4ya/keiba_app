import React from 'react'
import { mockAccuracyData } from '../../data/mockData'

const AccuracyTable: React.FC = () => {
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