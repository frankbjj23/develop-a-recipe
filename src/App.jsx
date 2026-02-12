import { Navigate, Route, Routes } from 'react-router-dom'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeListPage from './pages/RecipeListPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<RecipeListPage />} />
      <Route path="/recipe/:id" element={<RecipeDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
