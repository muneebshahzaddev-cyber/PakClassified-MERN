

import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import './styles/About.css'
const About = () => {
    return (
        <>
            <div className='background d-flex align-items-center ' style={{ position: 'relative', paddingLeft: '5rem' }}>
                <h2 className='text-white fw-bold fs-1'>About</h2>
            </div>
            <Container fluid className='mt-5' style={{ marginBottom: '7rem' }}>
                <Row>
                    <Col className=' mb-5 mb-sm-0 ps-4 '>
                        <div className='d-flex'>
                            <div >
                            <img src="/images/about3.jpg " className='rounded-1 strech-image' style={{ width: '100%', height: '500px' }} alt="" />
                            </div>
                             <div className='pt-5'>
                            <img src="/images/about3.jpg" className='rounded-1 backgroundRemove strech-image' style={{ width: '100%', height: '500px' }} alt="" />
                            </div>
                            
                            </div>

                    </Col>
                    <Col className='col-sm-6 col-12'>

                        <div>
                            <h1 className='fw-bold'>PakClassified is a <br /> comprehensive online platform <br /> where users can browse,buy, <br />sell, and compare cars</h1>

                            <p className='mt-5  lead'>Welcome t o PakClassified ,your premier destination for all things to the well automotive in Pakistan Our Platform is designed to offer a seamless  or very experience for users looking to browse, buy, sell and compare cars.Whether you are a car enthusiast or a first-time buyer, PakClassified committed to making your card shopping journey smooth and hassie-free </p>

                            <ul className='ps-0' style={{ listStyleType: 'none', lineHeight: '3rem' }}>
                                <li className='lead' style={{ whiteSpace: "pre" }}><i className='  fa-solid fa-check text-success'></i>    Customer Support</li>
                                <li className='lead' style={{ whiteSpace: "pre" }}><i className='  fa-solid fa-check text-success'></i>    Technical Assistance</li>
                                <li className='lead' style={{ whiteSpace: "pre" }}><i className='  fa-solid fa-check text-success'></i>    FeedBack and suggestion</li>
                            </ul>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>


    )
}

export default About
