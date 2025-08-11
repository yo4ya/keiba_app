import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage/HomePage'
import RaceDetailPage from './components/RaceDetailPage/RaceDetailPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/race/:raceId" element={<RaceDetailPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
