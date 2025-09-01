

import React from 'react'
import './styles/LatestPost.css'
const LuxuryCar = () => {
    return (
        <>

            <video controls width="100%" style={{ marginBottom: '1rem' }}>
                <source src="/images/videos/roll.mp4" type="video/mp4" autoPlay />
                Your browser does not support the video tag.
            </video>
            <div className=" text-dark py-4 text-center">
                <h2 className="fw-bold laxuryCar_heading">Experience the Majesty of Rolls-Royce</h2>
            </div>
            <div className='d-flex justify-content-center  '>
                <div>
                    <p className=" mt-2 px-4 px-sm-0 " style={{lineHeight:'2rem'}} >
                        <span className='padding-first'> Discover the unmatched elegance and engineering brilliance of Rolls-Royce. </span> In this video, explore the timeless design,flawless craftsmanship, and luxurious  comfort that define true automotive royalty.<br /> <span  className='padding-second' >is more than a car — it’s a statement.</span>
                    </p>
                </div>

            </div>

            <div className='text-center mb-5'>
                <button className='btn btn-success me-5' style={{ width: '15rem' }}>Coming Soon..</button>
               
            </div>
        </>
    )
}

export default LuxuryCar
