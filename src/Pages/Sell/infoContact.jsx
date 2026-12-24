import React from 'react'

const InfoContact = () => {
    return (
        <>
            <div className='bg-[#F1F1F6] py-6'>
                <div className='flex items-center justify-center gap-12 max-w-7xl mx-auto'>
                    <div>
                        <p className='text-lg text-[#2C3C55] font-semibold'>Get In Touch With Us</p>
                    </div>
                    <div className="h-8 w-[1px] bg-[#C4C4C4]"></div>
                    <div>
                        <p className='text-lg text-[#2C3C55] font-semibold'>Call Us : <a href="tel:+919845724333">+91 9845724333</a></p>
                    </div>
                    <div className="h-8 w-[1px] bg-[#C4C4C4]"></div>
                    <div>
                        <p className='text-lg text-[#2C3C55] font-semibold'>Mail : <a href="mailto:connect@wandgindia.com">connect@wandgindia.com</a></p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default InfoContact