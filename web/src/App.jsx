
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BookingsPage from './pages/BookingsPage'
import BookPage from './pages/BookPage'
import NotFoundPage from './pages/NotFoundPage'
import bookingsData from './data/bookings'

function App() {
  const [bookings, setBookings] = useState(bookingsData)

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <BookingsPage
              bookings={bookings}
              setBookings={setBookings}
            />
          }
        />

        <Route path="/book" element={<BookPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
