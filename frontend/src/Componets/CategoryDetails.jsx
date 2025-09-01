import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { adertismentContext } from "../context/context";
export default function CategoryDetails() {
  const { id } = useParams();
  const [ads, setAds] = useState([]);
  const { setSelectedAd } = useContext(adertismentContext)
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3000/api/advertisment/category/${id}`)
        .then(res => res.json())
        .then(data => {
          setAds(data);
        })
        .catch(err => console.error(err));
    }
  }, [id]);


  return (
    <>
      <div className='background d-flex align-items-center ' style={{ position: 'relative', paddingLeft: '5rem' }}>
        <h2 className='text-white fw-bold fs-1 text-success'>Advertisment Categories</h2>
      </div>
      <Container fluid className="my-3">
        <h3 className="text-success fw-bold fs-2 mb-3">Recommended Advertisment</h3>
        <Row >
          {ads.map(item => (
            <Col key={item._id} className='col-12 mb-3'>
              <Card style={{ border: "0.1rem solid green", backgroundColor: "white" }}>
                <Row>
                  <div className='col-md-3 col-sm-6 col-12 m-md-3
'>
                    <Card.Img variant="top" className='rounded-2' src={item.Img || "/images/none.png"} style={{ height: '13rem' }} alt={item.Name || "Category"} />

                  </div>
                  <div className='col ' style={{ display: "flex", alignItems: "start", flexDirection: "column", paddingTop: "2rem" }}>

                    <Card.Title className='fw-bold text-success fs-3 ps-md-0 ps-2' >{item.Name}</Card.Title>
                    <Card.Text className="ps-md-0 ps-2"> {item.Description?.substring(0, 250)}...</Card.Text>
                    <button
                      className="btn btn-primary responsive-btn ButtonView"

                    >
                      <Link
                        to='/car-detail'
                        className='btn btn-primary'
                        onClick={() => {
                          setSelectedAd(item);
                          localStorage.setItem("selectedAd", JSON.stringify(item));
                        }}
                      >
                        View Details
                      </Link>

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
}
