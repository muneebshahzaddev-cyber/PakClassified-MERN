import React from 'react';
import { Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './styles/CategoryCard.css'
const ExpolerCategoryitem = ({ item }) => {
  const navigate = useNavigate();

 

  return (
    item && (
        
      <Card onClick={() => navigate(`/category/${item._id}`)} style={{ cursor: 'pointer' }} >

        <Card.Img className='onHover'
          variant="top"
          src={item.Img || "/images/none.png"}
          alt={item.Name || "Category"}
       style={{height:"15rem"}} />
        <Card.Body>
          <Card.Title className="text-capitalize">{item.Name}</Card.Title>
        </Card.Body>
      </Card>
    )
  );
};

export default ExpolerCategoryitem;
