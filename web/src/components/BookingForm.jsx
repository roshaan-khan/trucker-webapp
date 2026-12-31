
import { useState } from 'react'
import services from '../data/services'
import './BookingForm.css'

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    console.log(formData)
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h1>Book a service</h1>
      <p>Leave your details and we will contact you soon.</p>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Anna"
        value={formData.name}
        onChange={handleChange}
      />

      <label htmlFor="phone">Phone number</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        placeholder="+7 (___) ___ __ __"
        value={formData.phone}
        onChange={handleChange}
      />

      <label htmlFor="service">Service</label>
      <select
        id="service"
        name="service"
        value={formData.service}
        onChange={handleChange}
      >
        <option value="">Select a service</option>

        {services.map((service) => (
          <option key={service.id} value={service.title}>
            {service.title}
          </option>
        ))}
      </select>

      <label htmlFor="date">Date</label>
      <input
        id="date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  )
}

export default BookingForm
