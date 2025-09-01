

import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Button, Card, Col, Row, Container } from 'react-bootstrap'

import { useContext } from 'react'
import { latestContext } from '../context/LatestContext'
import { Link } from 'react-router-dom'
import './styles/LatestPost.css'
const LatestPost = () => {
    const [post, setPost] = useState([])

const {setLatestpost}=useContext(latestContext)
    useEffect(() => {
        fetch('http://localhost:3000/api/advertisment/latest')
            .then(res => res.json())
            .then(data => setPost(data))
            .catch(err => console.error(err))
    })
    return (
        <>

            <Container fluid>
                <Row>
                    <div className='text-center my-5'>
                        <h1 className='fw-bold text-success'>Latest Posting</h1>
                    </div>
                </Row>
            </Container>
            <Container  >
                <Row className='response' >
                    {
        //    src={`http://localhost:3000/uploads/${item.Img}` ye bad me image me laga lu ga 
                        (post && post.length > 0) ? post.map(item =>
                            <Col key={item._id} className=' col-md-6 col-sm-6 col-12 mb-5' >
                                <Card style={{ height: "100%" }} >
                                    <Card.Img style={{ height: "20rem" }} src={item.Img}></Card.Img>
                                    <Card.Body>
                                        <Card.Title>{item.Name}</Card.Title>
                                        <Card.Text>{item.Description?.substring(0, 250)}...</Card.Text>

                                        <Link to={'/latestPost'} className='btn btn-success text-white fw-semibold ' onClick={() => {
                                            setLatestpost(item._id)
                                              localStorage.setItem("latestpost", JSON.stringify(item));
                                        }}>View more</Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ) : <div>LAtest post is not found</div>
                    }
                </Row>
            </Container>
        </>
    )
}

export default LatestPost
