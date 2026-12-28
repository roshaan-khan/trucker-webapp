
import { useState } from 'react'
import bookingsData from '../data/bookings'
import services from '../data/services'
import './BookingsPage.css'

function BookingRow({ name, phone, service, date, onDelete }) {
  return (
    <div className="booking-row">
      <div className="booking-name">
        <h2>{name}</h2>
        <p className="booking-phone">{phone}</p>
      </div>

      <p className="booking-service">{service}</p>
      <p className="booking-date">{date}</p>

      <button
        type="button"
        className="delete-button"
        aria-label={`Delete booking of ${name}`}
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  )
}

function BookingsPage() {
  const [bookings, setBookings] = useState(bookingsData)
  const [selectedService, setSelectedService] = useState('All services')

  function handleDelete(id) {
    setBookings((currentBookings) =>
      currentBookings.filter((booking) => booking.id !== id)
    )
  }

  const filteredBookings =
    selectedService === 'All services'
      ? bookings
      : bookings.filter((booking) => booking.service === selectedService)

  return (
    <main className="bookings-page">
      <div className="bookings-header">
        <h1>Bookings</h1>

        {filteredBookings.length > 0 && (
          <button type="button" className="book-service-button">
            Book a service
          </button>
        )}
      </div>

      <div className="bookings-filter">
        <label htmlFor="service-filter">Filter by service</label>

        <select
          id="service-filter"
          className="service-select"
          value={selectedService}
          onChange={(event) => setSelectedService(event.target.value)}
        >
          <option value="All services">All services</option>

          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      <section className="bookings-list">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <BookingRow
              key={booking.id}
              name={booking.name}
              phone={booking.phone}
              service={booking.service}
              date={booking.date}
              onDelete={() => handleDelete(booking.id)}
            />
          ))
        ) : (
          <div className="empty-state">
            <p>No bookings yet</p>
            <button type="button" className="book-service-button">
              Book a service
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default BookingsPage
