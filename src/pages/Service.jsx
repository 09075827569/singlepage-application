import React from 'react'
import Login from './Login'
import { Link } from 'react-router-dom'
function Service() {
  return (
    <div>
      <h1>service</h1>
      <Link to="/login">Login</Link>
    </div>
  )
}

export default Service
