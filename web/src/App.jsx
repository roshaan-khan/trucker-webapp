
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BookingsPage from './pages/BookingsPage'
import BookPage from './pages/BookPage'
import NotFoundPage from './pages/NotFoundPage'
import bookingsData from './data/bookings'

function App() {
  const [bookings, setBookings] = useState(() => {
    try {
      const savedBookings = localStorage.getItem('bookings')

      if (savedBookings) {
        const parsedBookings = JSON.parse(savedBookings)

        if (Array.isArray(parsedBookings)) {
          return parsedBookings
        }
      }
    } catch {
      return bookingsData
    }

    return bookingsData
  })

  // Save bookings whenever bookings change
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings))
  }, [bookings])

  // Add a new booking to the list
  function handleAddBooking(newBooking) {
    setBookings((currentBookings) => [newBooking, ...currentBookings])
  }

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

        <Route
          path="/book"
          element={<BookPage onAddBooking={handleAddBooking} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
