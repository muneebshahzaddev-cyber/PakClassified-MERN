import SearchBar from './SearchBar'
import FinalCarasouel from './FinalCarasouel'
import { useEffect, useState } from 'react';
import ExploreCategoryitemList from './ExploreCategoryitemList';
import { Container, Row, Col, Button } from 'react-bootstrap';
import LatestPost from './LatestPost'
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { SearchContext } from '../context/SearchContext';

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [searchResults, setSearchResults] = useState([]); 
const {setSearchAd}=useContext(SearchContext)
    useEffect(() => {
        fetch("http://localhost:3000/api/catagory")
            .then(response => {
                if (response.status === 200) {
                    response.json().then(jsonData => {
                        setCategories(jsonData);
                    });
                }
            })
            .catch(err => {
                console.log(err.message);
            });
    }, []);

    return (
        <>
            <FinalCarasouel />

        
            <SearchBar onSearch={(ads) => setSearchResults(ads)} />

            <Container fluid>
              
                {searchResults.length > 0 ? (
                    <Row className="mt-4">
                        <h4 className="mb-3 text-success fw-bold fs-2">Search Results</h4>
                        {searchResults.map(ad => (
                            <Col md={3} sm={6} xs={12} key={ad._id} className="mb-3">
                                <div className="card shadow-sm h-100">
                                    {ad.Img && (
                                        <img src={ad.Img} alt={ad.Name} className="card-img-top" style={{height:"15rem",width:"100%"}} />
                                    )}
                                    <div className="card-body">
                                        <h5 className="card-title">{ad.Name}</h5>
                                        <p className="card-text">{ad.Description?.substring(0, 70)}...</p>
                                        <p className="text-muted small">
                                            {ad.City_ID?.Name} | {ad.Catagory_ID?.Name}
                                        </p>
                                        <Link to={'/searchDetail'} className='btn btn-success text-white fw-semibold ' onClick={()=>{
                                            setSearchAd(ad._id)
                                           localStorage.setItem("searchAd", JSON.stringify(ad));
                                        }}>View More</Link>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                ) : (
                   console.log('item not found')


                )}
            </Container>

            <Container fluid>
                <>
                    <Row className='mb-3'>
                        <Col>
                            <ExploreCategoryitemList categories={categories} />
                        </Col>
                    </Row>

                    <Container fluid>
                        <LatestPost />
                    </Container>
                </>
            </Container>
        </>
    )
}

export default Home;
