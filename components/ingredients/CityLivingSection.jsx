import React from 'react'

const CityLivingSection = () => {
  return (
        <React.Fragment>
            <main>
            {/* City Living Section */}
        <section className="citySection">
          <div className="cityContent">
            <div className="cityText">
              <p className="citySubtitle">A charming apartment tucked into a vibrant neighborhood</p>
              <h2>Live Like a Local in the Heart of the City</h2>
              <p>
                Wake up to the sounds of city life, explore nearby coffee shops, walk to local markets, 
                and experience the authentic culture of vibrant downtown living.
              </p>
            </div>
            <div className="cityImage">
              <div className="apartmentInterior">
                <img src="/assets/images/13.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>
        </main>
        </React.Fragment>
  )
}

export default CityLivingSection