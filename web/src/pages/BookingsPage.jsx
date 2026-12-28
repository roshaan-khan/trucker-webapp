import { useState } from 'react'
import bookingsData from '../data/bookings'
import './BookingsPage.css'

function BookingRow({ name, phone, service, date }) {
  return (
    <div className="booking-row">
      <div className="booking-name">
        <h2>{name}</h2>
        <p className="booking-phone">{phone}</p>
      </div>

      <p className="booking-service">{service}</p>
      <p className="booking-date">{date}</p>

      <button type="button" className="delete-button">
        Delete
      </button>
    </div>
  )
}

function BookingsPage() {
  const [bookings] = useState(bookingsData)

  return (
    <main className="bookings-page">
      <div className="bookings-header">
        <h1>Bookings</h1>

        <button type="button" className="book-service-button">
          Book a service
        </button>
      </div>

      <div className="bookings-filter">
        <label>Filter by service</label>

        <div className="service-select">
          <span>All services</span>
          <span className="select-arrow">⌄</span>
        </div>
      </div>

      <section className="bookings-list">
        {bookings.map((booking) => (
          <BookingRow
            key={booking.id}
            name={booking.name}
            phone={booking.phone}
            service={booking.service}
            date={booking.date}
          />
        ))}
      </section>
    </main>
  )
}

export default BookingsPage