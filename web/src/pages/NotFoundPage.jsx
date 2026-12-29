
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="bookings-page">
      <h1>Page not found</h1>
      <Link to="/">Back to Bookings</Link>
    </main>
  )
}

export default NotFoundPage
