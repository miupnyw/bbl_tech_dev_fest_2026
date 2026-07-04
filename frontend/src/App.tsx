import { Routes, Route } from 'react-router-dom'
import ItemList from './components/ItemList'
import ItemForm from './components/ItemForm'

function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 640 }}>
      <Routes>
        <Route path="/" element={<ItemList />} />
        <Route path="/items/new" element={<ItemForm />} />
      </Routes>
    </main>
  )
}

export default App
