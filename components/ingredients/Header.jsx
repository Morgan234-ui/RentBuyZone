
import React from 'react'
// import { useState } from 'react'
// import styles from '../app/globals.css'
const Header = () => {
  return (
        
       <React.Fragment>
        
    <div className="container">
      
        <title>Ramons - Luxury Accommodation</title>
        <meta name="description" content="Find your next home away from home" />
        <link rel="icon" href="/favicon.ico" />
      

      {/* Header */}
      <header className="header">
        <div className="nav">
          <div className="logo">
            <span>🏠 RentBuyZone</span>
          </div>
          <nav className="navLinks">
            <a href="#facilities">Facilities</a>
            <a href="#location">Location</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <button className="bookBtn">Buy Now</button>
        </div>
      </header>
    </div>
     </React.Fragment>
  )
}

export default Header
       
  