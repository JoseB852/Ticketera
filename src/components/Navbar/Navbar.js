import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='nav-content'>
      <ul className="group-list">
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/">Tickets</Link>
        </li>

        <li>Usuarios</li>
        <li>Setting</li>
      </ul>
    </div>
  )
}
