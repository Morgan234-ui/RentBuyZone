import AmenitiesSection from '@/components/ingredients/AmenitiesSection'
import BookingSection from '@/components/ingredients/BookingSection'
import CityLivingSection from '@/components/ingredients/CityLivingSection'
import FeaturesGrid from '@/components/ingredients/FeaturesGrid'
import Header from '@/components/ingredients/Header'
import Hero from '@/components/ingredients/Hero'
import React from 'react'

const page = () => {
  return (
        <React.Fragment>
            <Header />
            <main>
            <Hero />
            <FeaturesGrid />
            <AmenitiesSection />
            <CityLivingSection />
            <BookingSection />
            </main>
        </React.Fragment>
  )
}

export default page