import React from 'react'
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faMoneyBillWave, faCheck, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { profileContext } from "../context/ProfileContext";
const LatestProfileAd = () => {
    const { profilead } = useContext(profileContext);
    const [ad, setAd] = useState(profilead);
    const { id } = useParams();

    useEffect(() => {
        const storedAd = localStorage.getItem("profilead");
        if (storedAd) {
            setAd(JSON.parse(storedAd));
        } else if (id) {
            fetch(`http://localhost:3000/api/advertisment/${id}`)
                .then(res => res.json())
                .then(data => {
                    setAd(data);
                    localStorage.setItem("selectedAd", JSON.stringify(data));
                })
                .catch(err => console.error(err));
        }
    }, [id]); // only run when id changes



    if (!ad) {
        return <h2 className='text-center my-5'>No Car Selected</h2>;
    }

    return (
        <>
            <Container fluid className="px-0 catagories-container">
                <div className='background d-flex align-items-center ' style={{ position: 'relative', paddingLeft: '5rem' }}>
                    <h2 className='text-white fw-bold fs-1'>Car Details</h2>
                </div>
            </Container>

            <Container fluid className='my-5 px-4 ' id='car-box'>
                <Row>
                    <Col className="col-lg-8 col-md-12 col-sm-12 col-12">
                        <Row>
                            <Col xs={12} sm={12} md={3} className='pe-0 me-0'>
                                <img src={ad.Img || "/images/none.png"} className='w-75' height={"70%"} alt={ad.Name} />
                            </Col>
                            <Col className='ps-0 ms-0'>
                                <h3 className="ps-md-0 ps-3 text-success fw-bold mb-md-0 mb-2 ">{ad.Name}</h3>
                                <p className="ps-md-0 ps-3">
                                    <span>
                                        <FontAwesomeIcon icon={faLocationDot} className='text-primary ' />  {ad.City_ID?.Name || "N/A"}
                                    </span>
                                    <span> <FontAwesomeIcon icon={faMoneyBillWave} className='text-primary' /> {ad.Price || "N/A"}</span>
                                </p>
                            </Col>
                        </Row>

                        <h2 className='my-3 text-success fw-bold'>Car Description</h2>
                        <p>{ad.Description || "No description available"}</p>

                        <h2 className='text-success fw-bold'>Features</h2>
                        {ad.Feature && ad.Feature.split(",").map((feature, index) => (
                            <p key={index}><FontAwesomeIcon icon={faCheck} className='text-success fw-bold' /> {feature}</p>
                        ))}
                    </Col>

                    <Col className=' col-lg-4 col-md-12 col-sm-12 col-12'>
                        <div style={{ backgroundColor: 'azure' }} className='py-3 ps-3 border border-1 rounded-2'>
                            <h3 className='my-3'>Advertisement Summary</h3>
                            <p className='w-50'><FontAwesomeIcon icon={faAngleRight} className='text-success' /> {ad.SellerName || "N/A"}</p>
                            <p className='w-50'><FontAwesomeIcon icon={faAngleRight} className='text-success' /> {ad.starts_on || "N/A"}</p>
                            <p className='w-50'><FontAwesomeIcon icon={faAngleRight} className='text-success' /> {ad.City_ID?.Name || "N/A"}</p>
                            <p className='w-50'><FontAwesomeIcon icon={faAngleRight} className='text-success' /> Price : {ad.Price || "N/A"}</p>
                            <p className='w-50'><FontAwesomeIcon icon={faAngleRight} className='text-success' /> Contact: {ad.Contact || "N/A"}</p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default LatestProfileAd
