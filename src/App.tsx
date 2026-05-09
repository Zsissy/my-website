import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Study from './pages/Study'
import Love from './pages/Love'
import LoveNotes from './pages/LoveNotes'
import LoveExpenses from './pages/LoveExpenses'
import LoveTravel from './pages/LoveTravel'
import Showcase from './pages/Showcase'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/study" element={<Study />} />
        <Route path="/love" element={<Love />} />
        <Route path="/love/notes" element={<LoveNotes />} />
        <Route path="/love/expenses" element={<LoveExpenses />} />
        <Route path="/love/travel" element={<LoveTravel />} />
        <Route path="/showcase" element={<Showcase />} />
      </Routes>
    </Layout>
  )
}
