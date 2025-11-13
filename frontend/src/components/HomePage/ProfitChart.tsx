import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { mockProfitData } from '../../data/mockData'

const ProfitChart: React.FC = () => {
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

  const chartData = mockProfitData.map(data => ({
    date: new Date(data.date).toLocaleDateString('ja-JP', { 
      month: 'numeric', 
      day: 'numeric' 
    }),
    profit: data.cumulativeProfit
  }))

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>📈 収支シミュレーション</h3>
      
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            fontSize={12}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            fontSize={12}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `¥${value.toLocaleString()}`}
          />
          <Tooltip 
            formatter={(value: number) => [`¥${value.toLocaleString()}`, '累積収支']}
            labelStyle={{ color: '#333' }}
            contentStyle={{ 
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <defs>
            <linearGradient id="colorProfit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="profit"
            stroke="url(#colorProfit)"
            strokeWidth={3}
            dot={{ fill: '#667eea', r: 5, strokeWidth: 2, stroke: 'white' }}
            activeDot={{ r: 8, fill: '#764ba2', strokeWidth: 2, stroke: 'white' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProfitChart