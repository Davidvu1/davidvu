import React from 'react'
import { Link } from 'react-router-dom'
import './NotFoundPage.css'

const NotFoundPage = () => {
  return (
    <main className="not-found-page">
      <h1>Page not found</h1>
      <p className="not-found-page-text">
        There is nothing at this address. Try the <Link to="/">home page</Link> or the <Link to="/blog">blog</Link>.
      </p>
    </main>
  )
}

export default NotFoundPage
