import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BookDetailPage from './pages/BookDetailPage'
import BookEditPage from './pages/BookEditPage'
import BookListPage from './pages/BookListPage'
import MainPage from './pages/MainPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/book/list" element={<BookListPage />} />
        <Route path="/book/:id" element={<BookDetailPage />} />
        <Route path="/book/:id/edit" element={<BookEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
