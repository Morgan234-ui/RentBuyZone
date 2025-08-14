import React from 'react'

const Hero = () => {
  return (
        <React.Fragment>
            <main>
            {/* Hero Section */}
        <section className="hero">
          <div className="heroContent">
            <div className="heroText">
              <p className="subtitle">Unique stays and cozy apartments in cities around the world</p>
              <h1 className="heroTitle">
                Find Your Next<br />
                Home Away From<br />
                Home
              </h1>
              <div className="rating">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span>4.8 rated on Airbnb</span>
              </div>
              <p className="heroDescription">
                Discover handpicked apartments for every style and budget. Whether 
                you're planning a weekend escape or a month-long adventure, the 
                perfect stay is just a few clicks away.
              </p>
              <button className="ctaBtn">Explore All</button>
            </div>
          </div>
          <div className="heroImage">
            <div className="modernHouse">
              <img src="/assets/images/14.jpg" alt="" />
              <div className="poolArea">
                <img src="/assets/images/12.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>
        </main>
        </React.Fragment>
  )
}

export default Hero