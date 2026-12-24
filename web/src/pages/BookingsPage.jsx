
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
        <BookingRow
          name="Anna Ivanova"
          service="Truck and car wash"
          date="25.12.2026"
          phone="+7 (708) 555 12 34"
        />

        <BookingRow
          name="Bek Usupov"
          service="Used truck parts from Europe"
          date="26.12.2026"
          phone="+7 (700) 222 33 44"
        />

        <BookingRow
          name="Maria Petrova"
          service="Car oil change"
          date="27.12.2026"
          phone="+7 (708) 111 22 33"
        />

        <BookingRow
          name="Timur Asanov"
          service="Accessories shop"
          date="29.12.2026"
          phone="+7 (700) 999 88 77"
        />
      </section>
    </main>
  )
}

export default BookingsPage
