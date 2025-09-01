
import React from 'react'
import { Col, Container, Form, Row, FormGroup, FormFloating } from 'react-bootstrap'
import './styles/Contact.css'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import MapComponent from './MapComponent';
import { useForm } from "react-hook-form"
const Contact = () => {
    const {
        register,
        handleSubmit,

        watch,
        formState: { errors, isSubmitting },
    } = useForm();
    const onSubmit = async (data) => {
        try {
            const res = await fetch("http://localhost:3000/api/contactPage/", {
                method: "POST",
                body: JSON.stringify(data),
                headers: { "Content-type": "application/json; charset=UTF-8" }
            });
            if (res.status == 200) {
                alert('added successfully data')
            }

        } catch (err) {
            alert("Error: " + err.message);
        }
    }
    return (
        <>

            <div className='background d-flex align-items-center ' style={{ position: 'relative', paddingLeft: '5rem' }}>
                <h2 className='text-white fw-bold fs-1'>Contact</h2>
            </div>

            <div className='text-center mt-3 fw-bold fs-2'>
                Contact For Any Query
            </div>
            <Container fluid className='mt-5'>
                <Row className="g-3 px-3">
                    <Col className='col-md-4 col-12'>
                        <div className='d-flex gap-2 align-items-center p-3  box-color rounded-1' >
                            <i className='fa-solid fa-location-dot text-success text-center border rounded-2 pt-2' style={{ backgroundColor: 'whitesmoke', width: '2.2rem', height: '2.2rem' }}></i>
                            <p className='mb-0'>Gulberg III,Lahore</p>
                        </div>
                    </Col>
                    <Col className='col-md-4 col-12'>
                        <div className='d-flex gap-2 align-items-center p-3  box-color rounded-1' >
                            <i className='fa-solid fa-envelope-open text-success text-center border rounded-2 pt-2' style={{ backgroundColor: 'whitesmoke', width: '2.2rem', height: '2.2rem' }}></i>
                            <p className='mb-0'>@evs-gmail.com</p>
                        </div>
                    </Col>
                    <Col className='col-md-4 col-12'>
                        <div className='d-flex gap-2 align-items-center p-3  box-color rounded-1' >
                            <i className='fa-solid fa-phone text-success text-center border rounded-2 pt-2' style={{ backgroundColor: 'whitesmoke', width: '2.2rem', height: '2.2rem' }}></i>
                            <p className='mb-0'>+92 321 42 15 077</p>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container fluid style={{ marginBottom: '7rem', marginTop: "2rem" }}>
                <Row>
                    <Col className='col-md-6 col-12 mt-5 ps-4'>
                        <MapComponent />
                    </Col>
                    <Col className='col-md-6 col-12 mt-5 '>
                        <p>For any inquries, assistande or feedback, please fill out our contactfrom below.Our team is committed to responding pomptly to ensure your experience with PakClassifiedis exceptionalExplore our wide range of well-maintained and certified cars available at unbeatable prices, offering you reliability, comfort, and peace of mind — whether you're buying your first car or upgrading to something better, we have the perfect option waiting for you!.</p>
                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <div className='row '>
                                <div className='col'>
                                    <FloatingLabel className='mb-3' controlId="floatingInput" label="Your name" >
                                        <Form.Control {...register("Name", { required: { value: true, message: "this field is required" } })} type='text' placeholder='name'></Form.Control>
                                        {errors.Name && <div className="text-danger">{errors.Name.message}</div>}
                                    </FloatingLabel>
                                </div>
                                <div className='col'>
                                    <FloatingLabel className='mb-3' controlId="floatingInput" label="Your Email" >
                                        <Form.Control {...register("Email", { required: { value: true, message: "this field is required" } })} type='email' placeholder='name'></Form.Control>
                                        {errors.Email && <div className="text-danger">{errors.Email.message}</div>}
                                    </FloatingLabel>
                                </div>
                            </div>

                            <div>
                                <FloatingLabel className='mb-3' controlId='floatingInput' label="Subject">
                                    <Form.Control {...register("Subject", { required: { value: true, message: "this field is required" } })} type='text' placeholder='subject'></Form.Control>
                                    {errors.Subject && <div className="text-danger">{errors.Subject.message}</div>}
                                </FloatingLabel>
                            </div>
                            <div>
                                <FloatingLabel className='mb-3' label='Leave a message here' controlId='floatingTextarea2'>
                                    <Form.Control {...register("Description", { required: { value: true, message: "this field is required" } })} placeholder="Leave a comment here"
                                        style={{ height: '150px' }}>

                                    </Form.Control>
                                    {errors.Description && <div className="text-danger">{errors.Description.message}</div>}
                                </FloatingLabel>
                            </div>
                            <div>
                                <button disabled={isSubmitting} className='btn btn-success mb-3' type='submit' style={{ width: '100%', height: '3rem' }}>Send Message</button>
                            </div>
                        </Form>

                    </Col>
                </Row>

            </Container>

        </>
    )
}



export default Contact
