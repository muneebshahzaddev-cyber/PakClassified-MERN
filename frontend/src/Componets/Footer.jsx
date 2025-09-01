import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faMoneyBillWave , faCheck, faAngleRight} from '@fortawesome/free-solid-svg-icons';

import React from 'react'
import { Container, Row } from 'react-bootstrap'
import './styles/Footer.css'
const Footer = () => {
    return (
        <>

            <Container fluid >
                <Row className='d-flex justify-content-between  footer-fixed backgournd ' style={{ padding: "3rem 1rem 1rem 1rem" }} >
                    <div className='col-md-3 col-12 text-white'>
                        <h3>Company</h3> <br />
                        <p className='text' style={{ lineHeight: "2rem" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit labore asperiores doloremque quo, omnis unde quasi odio aliquam quidem nisi facere impedit doloribus. Id libero magni aspernatur veritatis a molestias?</p>
                    </div>
                    <div className='col-md-3 col-12 text-white' >
                        <h3 className='ps-4'>Quick Links</h3><br />
                        <ul style={{ listStyleType: 'none', lineHeight: "2rem" }}>
                            <li className='text'> <FontAwesomeIcon icon={faAngleRight} /> About us</li>
                            <li className='text'> <FontAwesomeIcon icon={faAngleRight} /> Contact us</li>
                            <li className='text'> <FontAwesomeIcon icon={faAngleRight} /> Privacy Policy</li>
                            <li className='text'> <FontAwesomeIcon icon={faAngleRight} /> Term & condition</li>
                        </ul>
                    </div>
                    <div className='col-md-3 col-12 text-white ' >
                        <h3 className='ps-4'>Contact</h3> <br />
                        <ul style={{ listStyleType: "none", lineHeight: "2rem" }}>
                            <li className='text' ><i className='fa fa-location-dot'></i> Ferzurpur Road,Gulberg III,Lahore</li>
                            <li className='text'><i className='fa fa-phone'></i> 0300 1 387 387 </li>
                            <li className='text'><i className="fa-solid fa-envelope"></i> evs@gmail.com</li>
                            <div className='d-flex flex-row gap-2 mt-3' >

                                <i className='fa-brands fa-square-facebook text-light text-center border rounded-2 pt-2' style={{ backgroundColor: '#2b3a41', width: '2.2rem', height: '2.2rem', border: '0.5rem solid white' }}></i>
                                <i className='fa-brands fa-twitter text-light text-center border rounded-2 pt-2' style={{ backgroundColor: '#2b3a41', width: '2.2rem', height: '2.2rem', border: '0.5rem solid white' }}></i>
                                <i className='fa-brands fa-youtube text-light text-center border rounded-2 pt-2' style={{ backgroundColor: '#2b3a41', width: '2.2rem', height: '2.2rem', border: '0.5rem solid white' }}></i>
                                <i className='fa-brands fa-linkedin-in text-light text-center border rounded-2 pt-2' style={{ backgroundColor: '#2b3a41', width: '2.2rem', height: '2.2rem', border: '0.5rem solid white' }}></i>

                            </div>
                        </ul>

                    </div>


                    <div className='col-md-3 col-12 text-white ' >
                        <h3>NewsLetter</h3>
                        <p style={{marginTop:"2.4rem"}} >Subscribe to our newsletter for the <br /> Latest updates and news</p>
                        <div>
                            <input type="text" style={{height:"2.8rem", paddingLeft:"0.4rem"}} placeholder='Your email' name="" id="" /><button style={{width:"6rem",height:"2.8rem",backgroundColor:"green",color:"white",border:"none"}}>SignUP</button>
                        </div>
                    </div>
                </Row>
            </Container>
            <hr className='bg-light m-0 ' style={{height:"0.1rem"}} />
            <Container fluid className='p-0'>
            <div  style={{ backgroundColor: '#2b3a41', width: '100%', height: '2.8rem',color:'white',padding:"1rem 1rem 2rem 1rem"}}>
           <span className='text'>&copy;</span> PakClassified <span className='text' >All Right Reserved Designed </span> By Team
            </div>
            </Container>

        </>
    )
}

export default Footer
