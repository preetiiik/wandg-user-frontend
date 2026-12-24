import React from 'react'
import Hero from './hero'
import InfoContact from './infoContact'
import HowItWorks from '../Home/HowItWorks'
import WhySellSection from './feature'
import Testimonials from './sell_testimonial'
import CommonFooter from '../../Component/commonFooter'

const Sell = () => {
    return (
        <div>
            <Hero />
            <InfoContact />
            <HowItWorks />
            <WhySellSection />
            <Testimonials />
            <CommonFooter />
        </div>
    )
}

export default Sell