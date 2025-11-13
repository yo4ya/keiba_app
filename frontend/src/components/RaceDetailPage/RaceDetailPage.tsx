import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../common/Header'
import RaceInfo from './RaceInfo'
import PredictionTable from './PredictionTable'
import { mockRaceDetail } from '../../data/mockData'

const RaceDetailPage: React.FC = () => {
  const { raceId } = useParams<{ raceId: string }>()

  const pageStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: 'transparent'
  }

  const mainStyle: React.CSSProperties = {
    paddingTop: '0.25rem',
    paddingBottom: '2rem'
  }

  const backButtonContainerStyle: React.CSSProperties = {
    maxWidth: '600px',
    margin: '0 auto',
    paddingLeft: '1rem',
    paddingRight: '1rem',
    marginBottom: '0.25rem'
  }

  const backButtonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#3498db',
    textDecoration: 'none',
    fontSize: '0.9rem',
    padding: '0.5rem',
    borderRadius: '4px',
    transition: 'background-color 0.2s ease'
  }

  // 実際のアプリでは raceId に基づいてデータを取得
  // 今回はダミーデータを使用
  const raceData = mockRaceDetail

  // raceId が見つからない場合の処理
  if (!raceId) {
    return (
      <div style={pageStyle}>
        <Header />
        <main style={mainStyle}>
          <div style={{ 
            padding: '2rem', 
            textAlign: 'center',
            color: '#7f8c8d'
          }}>
            レースが見つかりません
          </div>
        </main>
      </div>
    )
  }

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>
        <div style={backButtonContainerStyle}>
          <Link 
            to="/" 
            style={backButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f8f9fa'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            ← ホームに戻る
          </Link>
        </div>
        <RaceInfo raceInfo={raceData.raceInfo} />
        <PredictionTable predictions={raceData.predictions} />
      </main>
    </div>
  )
}

export default RaceDetailPage