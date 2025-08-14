import React from 'react'

const FeaturesGrid = () => {
  return (
    <React.Fragment>
        <main>
         {/* Features Grid */}
        <section className="featuresSection">
          <div className="featuresGrid">
            <div className="featureCard">
              <h3>Everything You Need for a Comfortable Stay</h3>
              <p>Carefully curated features to enhance every moment of your stay</p>
              <div className="featureImages">
                <div className="featureImg1">
                  <img src="/assets/images/4.jpg" alt="" />
                </div>
                <div className="featureImg2">
                  <img src="/assets/images/5.jpg" alt="" />
                </div>
                <div className="featureImg3">
                  <img src="/assets/images/11.jpg" alt="" />
                </div>
              </div>
              <div className="featureLabels">
                <span>Thoughtful Design</span>
                <span>Prime Location</span>
                <span>Fast, Reliable Wi-Fi</span>
              </div>
            </div>
          </div>
        </section>
        </main>
    </React.Fragment>
  )
}

export default FeaturesGrid