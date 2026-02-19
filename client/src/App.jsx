import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'

export default function App() {
  return (
    <div>
      <Routes>

        <Route path='/'element={<HomePage />} />
      </Routes >
    </div>

  )
}
