import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Button, Modal, FloatingLabel, Form, FormGroup, FormText } from "react-bootstrap";
import { useForm, } from "react-hook-form"

import './styles/PostAdvertisment.css'
export default function PostAdvertisment() {
    const [show, setShow] = useState(false);
    const [city, setCity] = useState([])
    const [category, setCategory] = useState([]);
    const [type, setType] = useState([]);
    const [subcategory, setSubcategory] = useState([])
    useEffect(() => {
        fetch('http://localhost:3000/api/city')
            .then((res) => res.json())
            .then(data => setCity(data))
            .catch(err => { console.error(`city fecth err ${err}`) })
    }, []);

    useEffect(() => {
        fetch('http://localhost:3000/api/catagory')
            .then((res) => res.json())
            .then(data => setCategory(data))
            .catch(err => console.error(`fecthing error ${err}`))
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/types")
            .then((res) => res.json())
            .then(data => setType(data))
            .catch(err => console.error(`fecthin error ${err}`))
    }, []);



    function handleShow() {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            setShow(true);
        } else {
            Swal.fire({
                icon: "warning",
                title: "Login Required",
                text: "Pehle login karo, phir advertisement post kar sakte ho.",
                confirmButtonText: "OK"
            });
            setShow(false);
        }
    }
    function handleClose() {
        setShow(false)
    }

    const {
        register,
        handleSubmit,

        watch,
        formState: { errors, isSubmitting },
    } = useForm();

 
    const onSubmit = async (data) => {
        try {
            console.log("Form Data: ", data);  // Debug log, remove later

            const user = JSON.parse(localStorage.getItem("user"));
            if (!user || !user._id) {
                Swal.fire({
                    icon: "warning",
                    title: "Please login first",
                    text: "You need to be logged in to post an advertisement",
                    confirmButtonText: "OK"
                });
                return;
            }

            if (!data.Img || data.Img.length === 0) {
                Swal.fire({
                    icon: "error",
                    title: "Image Required",
                    text: "Please select an image to upload.",
                    confirmButtonText: "OK"
                });
                return;
            }

            const formData = new FormData();

            // Append all fields
            formData.append("Name", data.Name);
            formData.append("Price", data.Price);
            formData.append("Description", data.Description);
            formData.append("Feature", data.Feature);
            formData.append("starts_on", data.starts_on);
            formData.append("Ends_on", data.Ends_on);
            formData.append("City_ID", data.City_ID);
            formData.append("Catagory_ID", data.Catagory_ID);
            formData.append("Type_ID", data.Type_ID);
            formData.append("user_ID", user._id);
            formData.append("advImage", data.Img[0]);  // Append the first file in array

            const res = await fetch("http://localhost:3000/api/advertisment", {
                method: "POST",
                body: formData,
                // No Content-Type header here, browser sets it automatically
            });

            if (res.status === 200 || res.status === 201) {
                Swal.fire({
                    icon: "success",
                    title: "Added Successfully",
                    confirmButtonText: "OK"
                });
                setShow(false);
            } else {
                const errorMsg = await res.text();
                console.error(`Failed: ${res.status} - ${errorMsg}`);
                Swal.fire({
                    icon: "error",
                    title: "Failed to add advertisement",
                    text: errorMsg,
                    confirmButtonText: "OK"
                });
            }
        } catch (err) {
            alert("Error: " + err.message);
        }
    };  


    return (
        <>

            <button style={{ background: "none", outline: "none", border: "none", color: "white" }} onClick={handleShow}>Post Advertisment</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton className=" text-success fw-bold" >
                    {/* <Modal.Title> */}
                    Post Advertisment
                    {/* </Modal.Title> */}
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit(onSubmit)} >
                        <FormGroup className="mb-3" >
                            <FloatingLabel
                                controlId="txtName"
                                label="Name"
                            >
                                <Form.Control {...register("Name", { required: { value: true, message: "this field is required" }, minLength: { value: 6, message: "minimum length is 6" }, maxLength: { value: 50, message: "maximum 10 digit allow" } })} type="text" placeholder="" />
                                {errors.Name && <div className="text-danger">{errors.Name.message}</div>}
                            </FloatingLabel>
                            <FormText className="text-danger text-small">  </FormText>
                        </FormGroup>
                        <FormGroup className="mb-3" >
                            <FloatingLabel
                                controlId="txtPrice"
                                label="Price"
                            >
                                <Form.Control {...register("Price", { required: { value: true, message: "this feild iis required" }, })} type="number" placeholder="" min={1} step={1} />
                                {errors.Price && <div className="text-danger">{errors.Price.message}</div>}
                            </FloatingLabel>
                            <FormText className="text-danger text-small">  </FormText>
                        </FormGroup>
                        <FormGroup className="mb-3" >
                            <FloatingLabel
                                controlId="txtName"
                                label="Description"
                            >
                                <Form.Control {...register("Description", { required: { value: true, message: "this field is required" }, minLength: { value: 10, message: "your Description must be at least 10 character" } })} type="text" placeholder="" />
                                {errors.Description && <div className="text-danger">{errors.Description.message}</div>}
                            </FloatingLabel>
                            <FormText className="text-danger text-small">  </FormText>
                        </FormGroup>
                        <FormGroup className="mb-3" >
                            <FloatingLabel
                                controlId="txtName"
                                label="Feature"
                            >
                                <Form.Control {...register("Feature", { required: { value: true, message: "this field is required" }, minLength: { value: 10, message: "minimum length is 10" } })} type="text" placeholder="" />
                                {errors.Feature && <div className="text-danger">{errors.Feature.message}</div>}
                            </FloatingLabel>
                            <FormText className="text-danger text-small">  </FormText>
                        </FormGroup>
                        <div className="row" >
                            <div className="col">
                                <FormGroup className="mb-3">
                                    <Form.Label htmlFor="txtName">Start on</Form.Label>
                                    <Form.Control {...register("starts_on")} type="date" id="txtName" placeholder="Enter date" />
                                    <FormText className="text-danger text-small"></FormText>
                                </FormGroup>

                            </div>
                            <div className="col">
                                <FormGroup className="mb-3" >
                                    <Form.Label htmlFor="txtendOn">End On</Form.Label>
                                    <Form.Control {...register("Ends_on")} type="date" placeholder="" />
                                    <FormText className="text-danger text-small">  </FormText>

                                </FormGroup>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col  " >
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select className="bg-green" {...register('Catagory_ID')} >
                                        <option className="bg-white  "  >Category</option>
                                        {
                                            (category && category.length > 0) ? category.map(item =>
                                                <option className="bg-white  " key={item._id} value={item._id}  >{item.Name}</option>
                                            ) : <div>category list is empty</div>
                                        }
                                    </Form.Select>
                                </Form.Group>



                            </div>
                            <div className="col " >
                                <Form.Group className="mb-3">
                                    <Form.Label>Select City</Form.Label>
                                    <Form.Select className="bg-green" {...register('City_ID')} >
                                        <option className="bg-white  " >City</option>
                                        {
                                            (city && city.length > 0) ? city.map(item =>
                                                <option className="bg-white  " key={item._id} value={item._id}  >{item.Name}</option>
                                            ) : <div>city list is empty</div>
                                        }
                                    </Form.Select>
                                </Form.Group>



                            </div>

                            <div className="col">
                                <Form.Group className=" mb-3">
                                    <Form.Label>Select Type</Form.Label>
                                    <Form.Select className="bg-green" {...register('Type_ID')}>
                                        <option className="bg-white  " >Type</option>
                                        {
                                            (type && type.length > 0) ? type.map(item =>
                                                <option className="bg-white  " key={item._id} value={item._id}  >{item.Name}</option>
                                            ) : <div>Type list is empty</div>
                                        }



                                    </Form.Select>

                                </Form.Group>
                            </div>

                        </div>

                        {/*     subcategory
                        <div className="row">
                            <div className="col  " >
                                <Form.Group className="mb-3">
                                    <Form.Label>Select SubCategory</Form.Label>
                                    <Form.Select className="bg-green" {...register('SubCategory_ID')} >
                                        <option className="bg-white "  >SubCategory</option>
                                        {
                                            (subcategory && subcategory.length > 0) ? subcategory.map(item =>
                                                <option className="bg-white  " key={item._id} value={item._id}  >{item.Name}</option>
                                            ) : <div>subcategory list is empty</div>
                                        }
                                    </Form.Select>
                                </Form.Group>



                            </div>


                        </div> */}


                        <Form.Control
                            type="file"
                            {...register("Img", {
                                required: "Image is required",
                                onChange: (e) => e.target.files && e.target.files.length > 0
                            })}
                        />

                        <FormGroup className="mb-3" >
                            <Button type="submit" disabled={isSubmitting} className="btn btn-primary "   >
                                Post Advertisment
                            </Button>
                        </FormGroup>
                    </Form>
                </Modal.Body>
            </Modal>

        </>
    )
}