
import React, { useState, useEffect } from 'react'
import { Button, Navbar, Offcanvas, Container, Nav, NavDropdown } from 'react-bootstrap'
import Header from './Header'

import './styles/FinalNavbar.css'; // just fix dots
import { Outlet, useParams, Link } from "react-router-dom";
import PostAdvertisment from './PostAdvertisment';
// import ExpolerCategoryitem from './ExpolerCategoryitem';
import ExploreCategoryitemList from './ExploreCategoryitemList';
const FinalNavbar = () => {
    const expand = 'lg'
    const [categories, SetCategories] = useState([]);
    useEffect(() => {
      fetch("http://localhost:3000/api/catagory")
            .then(res => res.json())
            .then(data => SetCategories(data))
            .catch(err => console.error("Category fetch error:", err))
    }, [])

    return (
        <>
            <Header  />

            <Navbar expand={expand} className=" mb-3">
                <Container fluid>
                    <Navbar.Brand href="#" className='text-success fw-bold fs-3'>PakClassified</Navbar.Brand>
                    <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
                    <Navbar.Offcanvas
                        id={`offcanvasNavbar-expand-${expand}`}
                        aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
                        placement="start"
                    >
                        <Offcanvas.Header closeButton>
                            <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`} className='text-success fw-bold fs-3' >
                                PakClassified
                            </Offcanvas.Title>
                        </Offcanvas.Header>
                        <Offcanvas.Body>
                            <Nav className="justify-content-end flex-grow-1 gap-3 ">
                                <Link to='/' className='fw-semibold nav-link ' >Home</Link>
                                <Link to='/about' className='fw-semibold nav-link ' >About</Link>
                                <NavDropdown
                                    title="Catergiores"
                                    id={`offcanvasNavbarDropdown-expand-${expand}`}
                                >
                                    {
                                        (categories && categories.length > 0) ? categories.map(item =>

                                            <NavDropdown.Item
                                                key={item._id}
                                                href={`/category/${item._id}`}
                                                
                                            >
                                                {item.Name}
                                            </NavDropdown.Item>)
                                            : <div>no categories exists</div>
                                    }


                                </NavDropdown>
                                 <Link to='/carhighlight' className='fw-semibold  nav-link '  >Luxury Car Highlight</Link> 
                                 {/* <Link to="/chatbot" className='fw-semibold nav-link'>Chatbot</Link>  */}
                                <Link to='/contact' className='fw-semibold  nav-link '  >Contact</Link>
                                <Button className=' post-btn bg-success text-white '><PostAdvertisment /> <i className="fa-solid fa-arrow-right"></i></Button>
                            </Nav>

                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>

        </>
    )
}

export default FinalNavbar
