import React from 'react'
import { Card, Col, Row } from "react-bootstrap";
import ExpolerCategoryitem from './ExpolerCategoryitem';
const ExploreCategoryitemList = ({categories}) => {
  return (
    <>
  
            <div className='text-center my-5'>
                    <h1 className='fw-bold text-success'>Explore By Categories</h1>
            </div>
                    {
                        (categories && categories.length > 0)
                            ?
                            <Row style={{marginTop:"2rem"}}>
                                {
                                    categories.map(c =>
                                        <Col className="col-lg-3 col-md-4 col-sm-6 col-12  mb-4" key={c._id} >
                                            <ExpolerCategoryitem item={c} />
                                        </Col>
                                    )
                                }
                            </Row>
                            :
                            <div>Empty List</div>
                    }
              
    </>
  )
}

export default ExploreCategoryitemList
