
import { useState } from 'react'
import services from '../data/services'
import './BookingForm.css'

function validate(form) {
  const errors = {}

  if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  const phoneDigits = form.phone.replace(/\D/g, '')

  if (!/^[\d+ ]+$/.test(form.phone) || phoneDigits.length < 9) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!form.service) {
    errors.service = 'Please select a service.'
  }

  const today = new Date().toLocaleDateString('en-CA')

  if (!form.date) {
    errors.date = 'Please select a date.'
  } else if (form.date < today) {
    errors.date = 'Date cannot be in the past.'
  }

  return errors
}

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
  })

  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validate(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      console.log(formData)
    }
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
        value={formData.name}
        onChange={handleChange}
        aria-describedby="name-error"
        className={errors.name ? 'input-error' : ''}
      />
      {errors.name && <p id="name-error" className="error-message">{errors.name}</p>}

      <label htmlFor="phone">Phone number</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        aria-describedby="phone-error"
        className={errors.phone ? 'input-error' : ''}
      />
      {errors.phone && <p id="phone-error" className="error-message">{errors.phone}</p>}

      <label htmlFor="service">Service</label>
      <select
        id="service"
        name="service"
        value={formData.service}
        onChange={handleChange}
        aria-describedby="service-error"
        className={errors.service ? 'input-error' : ''}
      >
        <option value="">Select a service</option>

        {services.map((service) => (
          <option key={service.id} value={service.title}>
            {service.title}
          </option>
        ))}
      </select>
      {errors.service && <p id="service-error" className="error-message">{errors.service}</p>}

      <label htmlFor="date">Date</label>
      <input
        id="date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        aria-describedby="date-error"
        className={errors.date ? 'input-error' : ''}
      />
      {errors.date && <p id="date-error" className="error-message">{errors.date}</p>}

      <button type="submit">Submit</button>
    </form>
  )
}

export default BookingForm
