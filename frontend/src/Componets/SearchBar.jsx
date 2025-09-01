import React, { useState, useEffect } from 'react'
import Form from 'react-bootstrap/Form';
import { Button, Col, Container } from 'react-bootstrap';
import './styles/SearchBar.css'
import { useForm } from "react-hook-form"

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState([])
    const [category, setCategory] = useState([]);

  
    useEffect(() => {
        fetch('http://localhost:3000/api/city')
            .then((res) => {
                if (!res.ok) throw new Error("City fetch failed");
                return res.json();
            })
            .then(data => setCity(data))
            .catch(err => console.error(`City fetch error: ${err}`))
    }, []);

    
    useEffect(() => {
        fetch('http://localhost:3000/api/catagory')
            .then((res) => {
                if (!res.ok) throw new Error("Category fetch failed");
                return res.json();
            })
            .then(data => setCategory(data))
            .catch(err => console.error(`Category fetch error: ${err}`))
    }, []);

    const { register, handleSubmit, formState: { isSubmitting } } = useForm();

   
    const onSubmit = async (data) => {
        try {
            const query = new URLSearchParams();
            if (data.keyword) query.append("keyword", data.keyword);
            if (data.Catagory_ID) query.append("category", data.Catagory_ID);
            if (data.City_ID) query.append("city", data.City_ID);

            const res = await fetch(`http://localhost:3000/api/advertisment/search?${query.toString()}`, {
                headers: { "Accept": "application/json" }  
            });

            if (!res.ok) {
                throw new Error(`Search API failed. Status: ${res.status}`);
            }

            const ads = await res.json();   
            console.log("Search Result:", ads);

            if (onSearch) onSearch(ads); 
        } catch (err) {
            console.error("Search failed:", err.message);
        }
    };

    return (
        <Container fluid className='bg-success backgroundRemove'>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <div className='center-input py-2'>
                    {/* Keyword */}
                    <Col className='col-md-2 col-12'>
                        <input
                            type="text"
                            placeholder='Keyword'
                            {...register("keyword")}
                            style={{ height: "2.9rem", width: "100%", border: "none", borderRadius: "0.4rem", paddingLeft: "0.6rem" }}
                        />
                    </Col>

                    {/* Category */}
                    <Col className='col-md-2 col-12'>
                        <Form.Select {...register('Catagory_ID')} className="input-height">
                            <option value="">Select Category</option>
                            {category.length > 0
                                ? category.map(item => (
                                    <option key={item._id} value={item._id}>{item.Name}</option>
                                ))
                                : <option disabled>No categories found</option>}
                        </Form.Select>
                    </Col>

                    {/* City */}
                    <Col className='col-md-2 col-12'>
                        <Form.Select {...register('City_ID')} className="input-height">
                            <option value="">Select City</option>
                            {city.length > 0
                                ? city.map(item => (
                                    <option key={item._id} value={item._id}>{item.Name}</option>
                                ))
                                : <option disabled>No cities found</option>}
                        </Form.Select>
                    </Col>

                    {/* Search Button */}
                    <Col className='col-md-2 col-12'>
                        <Button type='submit' disabled={isSubmitting} className='btn btn-lg btn-dark btn-widht'>
                            <i className='fa fa-search'></i> Search
                        </Button>
                    </Col>
                </div>
            </Form>
        </Container>
    )
}

export default SearchBar;
