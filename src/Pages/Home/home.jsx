import React from 'react'
import HeroSection from './hero'
import AboutSection from './AboutSection'
import FeaturedProperties from './FeaturedProperties'
import RecentlyAdded from './recentlyAdded'
import HowItWorks from './HowItWorks'
import Testimonials from './testimonial'
import CommonFooter from '../../Component/commonFooter'

const Home = () => {
    return (
        <div>
            <HeroSection />
            <AboutSection />
            <FeaturedProperties />
            <RecentlyAdded />
            <HowItWorks />
            <Testimonials />
            <CommonFooter />
        </div>
    )
}

export default Home