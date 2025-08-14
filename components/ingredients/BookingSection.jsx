import React from 'react'

const BookingSection = () => {
  return (
        <React.Fragment>
             <main className="main">
        {/* Booking Section */}
        <section className="bookingSection">
          <div className="bookingContent">
            <div className="bookingForm">
              <h2>Ready to Book Your Stay?</h2>
              <p>Secure your dates and let us take care of everything for you</p>
              
              <form className="form">
                <div className="formRow">
                  <div className="inputGroup">
                    <label>Check-in</label>
                    <input type="date" className='dateInput' />
                  </div>
                  <div className="inputGroup">
                    <label>Check-out</label>
                    <input type="date" className='dateInput' />
                  </div>
                </div>
                <div className="formRow">
                  <div className="inputGroup">
                    <label>Guests</label>
                    <select className="selectInput">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="submitBtn">Book Now</button>
              </form>
            </div>
            <div className="bookingImage">
              <div className="sunlitRoom">
                <img src="/assets/images/8.jpg" alt="" />
              </div>
            </div>
          </div>
          
          <div className="finalSection">
            <div className="finalImage">
              <img src="/assets/images/6.jpg" alt="" />
            </div>
            <div className="finalText">
              <p>Your Perfect Oasis in the City</p>
              <h2>Stylish comfort with modern touches and peaceful vibes</h2>
              <p>
                Every element is thoughtfully designed to enhance your daily routine. 
                Your sanctuary awaits.
              </p>
            </div>
          </div>
        </section>
      </main>
        </React.Fragment>
  )
}

export default BookingSection