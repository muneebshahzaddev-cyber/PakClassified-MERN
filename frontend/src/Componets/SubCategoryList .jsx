import  { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Row, Col, Container } from 'react-bootstrap';
import {  Link } from "react-router-dom";
const SubCategoryList = () => {
    const { id } = useParams(); // category id
    const [subcategories, setSubcategories] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:3000/api/subCatagory/byCategory?catId=${id}`)
            .then(res => res.json())
            .then(data => setSubcategories(data))
            .catch(err => console.error(err));
    }, [id]);

    return (
        <>
            <div className='background d-flex align-items-center ' style={{ position: 'relative', paddingLeft: '5rem' }}>
                <h2 className='text-white fw-bold fs-1 text-success'>Advertisment Categories</h2>
            </div>
            <Container fluid className="my-3">
                <h3>Subcategories</h3>
                <Row >
                    {subcategories.map(item => (
                        <Col key={item._id} className='col-12 mb-3'>
                            <Card style={{border:"0.1rem solid green",backgroundColor:"white"}}>
                                <Row>
                                    <div className='col-3 m-3'>
                                        <Card.Img variant="top" className='rounded-2' src={item.Img || "/images/none.png"} style={{ height: '13rem' }} alt={item.Name || "Category"} />

                                    </div>
                                    <div className='col ' style={{display:"flex",alignItems:"start",flexDirection:"column", paddingTop:"2rem"}}>

                                        <Card.Title className='fw-bold text-success fs-3' >{item.Name}</Card.Title>
                                        <Card.Text> Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique eligendi facilis mollitia illum explicabo officia reiciendis nihil ut quam impedit aliquid sapiente consequatur sit blanditiis, enim rerum. Ipsam nihil quibusdam possimus, veniam deserunt maxime libero quia ipsa voluptatum ex minima cumque autem iure minus perspiciatis incidunt enim dignissimos aliquid! Voluptas.</Card.Text>
                                        <button
                                            className="btn btn-primary"
                                            // onClick={he}
                                        >
                                      <Link to={'/car-detail'}className='nav-link' >View Details</Link>
                                        </button>

                                    </div>
                                </Row>


                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </>

    );
};

export default SubCategoryList;
