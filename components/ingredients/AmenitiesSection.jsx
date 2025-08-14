import React from 'react'

const AmenitiesSection = () => {
  return (
        <React.Fragment>
            <main>
            {/* Amenities Section */}
        <section className="amenitiesSection">
          <h2>Amenities Designed for Every Kind of Traveler</h2>
          <p>More than just a place to sleep, it's your home base designed to make your travels memorable</p>
          
          <div className="amenitiesGrid">
            <div className="amenityItem">
              <div className="amenityIcon">🏊‍♂️</div>
              <h4>Waterfront Access</h4>
              <p>Direct access to pristine waterfront</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">🎒</div>
              <h4>Adventure Ready</h4>
              <p>Gear and guides for outdoor activities</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">⛳</div>
              <h4>Nearby Golf Courses</h4>
              <p>Premium courses within minutes</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">✈️</div>
              <h4>Easy Airport Access</h4>
              <p>Quick connections to major airports</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">🏨</div>
              <h4>Hotel-Level Service</h4>
              <p>Concierge and housekeeping available</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">🏖️</div>
              <h4>Walk to the Beach</h4>
              <p>Just minutes from pristine shores</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">🍽️</div>
              <h4>Local Dining Spots</h4>
              <p>Curated restaurant recommendations</p>
            </div>
            <div className="amenityItem">
              <div className="amenityIcon">🗺️</div>
              <h4>Explore like a Local</h4>
              <p>Insider tips and hidden gems</p>
            </div>
          </div>
        </section>
        </main>
        </React.Fragment>
  )
}

export default AmenitiesSection