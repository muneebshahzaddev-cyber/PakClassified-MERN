
import React from 'react'
import { useRef } from 'react';

import Carousel from 'react-bootstrap/Carousel';
import { Button } from 'react-bootstrap'
import './styles/FinalCarasouel.css'
import PostAdvertisment from './PostAdvertisment';
const FinalCarasouel = () => {
  const carsouelRef = useRef(null);
  return (

    <>

      <Carousel data-bs-theme="dark" ref={carsouelRef}  >
        <Carousel.Item>
          <img
            className="d-block w-100 img-height"
            src="/images/img1.jpeg"
            alt="Test slide"
          />

          <div style={{
            position: "absolute",
            top: '42%',
            right: '10%'
          }} className='d-flex flex-column gap-2 backgroundRemove'>
            <Button className='bg-light text-dark backgroundRemove'  onClick={() => { carsouelRef.current.prev() }}> <i className='fa fa-arrow-left'></i> </Button>
            <Button className='bg-light text-dark backgroundRemove'  onClick={() => { carsouelRef.current.next() }}> <i className='fa fa-arrow-right'></i> </Button>
          </div>


          <Carousel.Caption className="text-start" style={{
            top: '50%',
            transform: 'translateY(-50%)',
            left: '5%',       // thoda margin from left
            right: 'auto',    // remove right alignment
            bottom: 'auto',   // remove default bottom positioning
          }} >
            <div  >
              <h5 className='text-white fw-bold font-carsouel'>
                Shift Into Gear: <br /> Your Destination<br />for Car Excellence
              </h5>
              <p className='lead text-white fw-semibold'>Where Every Journey Begins with the Right Car</p>
              <Button className='btn btn-success btn-lg responsive-btn'>Search A Car</Button>{' '}
              <Button className='btn btn-primary btn-lg responsive-btn'><PostAdvertisment/></Button>
              
            </div>

          </Carousel.Caption>



        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block img-height img-height "
            src="/images/img2.png"
            alt="Second slide"
          />
          <div   style={{
            position: "absolute",
            top: '42%',
            right: '10%'
          }} className='d-flex flex-column gap-2  backgroundRemove'>
            <Button className='bg-light text-dark backgroundRemove '  onClick={() => { carsouelRef.current.prev() }}> <i className='fa fa-arrow-left'></i> </Button>
            <Button className='bg-light text-dark backgroundRemove'  onClick={() => { carsouelRef.current.next() }}> <i className='fa fa-arrow-right'></i> </Button>
          </div>
          <Carousel.Caption className='text-start ' style={{
            top: '50%',
            transform: 'translateY(-50%)',
            left: '5%',       // thoda margin from left
            right: 'auto',    // remove right alignment
            bottom: 'auto',
            lineHeight: '2.8rem'
          }}>
            <h5 className='text-white fw-bold font-carsouel '>
              Shift Into Gear: <br /> Your Destination<br />for Car Excellence
            </h5>
            <p className='lead text-white  fw-semibold'>Where Every Journey Begins with the Right Car</p>
            <Button className='btn btn-success btn-lg responsive-btn'>Search A Car</Button>{' '}
            <Button className='btn btn-primary btn-lg responsive-btn'>Post Advertisement</Button>

          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>
    </>
  )
}

export default FinalCarasouel
