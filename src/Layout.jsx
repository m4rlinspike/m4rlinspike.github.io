import React from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand">
          archive
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <NavLink to="/" end>
            vault
          </NavLink>
          <NavLink to="/about">about</NavLink>
        </nav>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-foot">
        <span>unverified</span>
        <span>archive 01</span>
      </footer>
    </div>
  )
}