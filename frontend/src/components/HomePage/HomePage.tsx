import React from 'react'
import Header from '../common/Header'
import ProfitChart from './ProfitChart'
import AccuracyTable from './AccuracyTable'
import RaceList from './RaceList'

const HomePage: React.FC = () => {
  const pageStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: 'transparent'
  }

  const mainStyle: React.CSSProperties = {
    paddingTop: '1.5rem',
    paddingBottom: '2rem'
  }

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>
        <RaceList />
        <ProfitChart />
        <AccuracyTable />
      </main>
    </div>
  )
}

export default HomePage