import BookingForm from '../components/BookingForm'

function BookPage({ onAddBooking }) {
  return (
    <main className="book-page">
      <BookingForm onAddBooking={onAddBooking} />
    </main>
  )
}

export default BookPage