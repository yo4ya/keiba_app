import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { mockProfitData } from '../../data/mockData'

const ProfitChart: React.FC = () => {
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
          <Line 
            type="monotone" 
            dataKey="profit" 
            stroke="#3498db" 
            strokeWidth={2}
            dot={{ fill: '#3498db', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProfitChart