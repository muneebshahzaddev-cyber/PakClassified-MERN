import React, { useState } from 'react'
import { Button, Modal, FloatingLabel, Form, FormGroup, FormText } from "react-bootstrap";
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const SignupForm = () => {
    const navigate = useNavigate();
    const [show, setShow] = useState(false);

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append("Name", data.userName);
            formData.append("Email", data.userMail);
            formData.append("Password", data.password);
            formData.append("DOB", data.birthdate);
            formData.append("ContactNumber", data.userContact);
            formData.append("User_img", data.Img[0]); // file

            const res = await fetch("http://localhost:3000/api/user/signup", {
                method: "POST",
                body: formData // ab yahan JSON.stringify nahi karna
            });
            if (!res.ok) {
                const err = await res.json();
                alert(`Signup failed: ${err.message || err.error || res.status}`);
                return;
            }

            if (res.ok) {
                alert("User created successfully, please check email for verification code");
                setShow(false);
                navigate("/");
            } else {
                const err = await res.json();
                alert(`Signup failed: ${err.message}`);
            }
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    return (
        <>
            <Button className="btn btn-success" onClick={() => setShow(true)}>Sign up</Button>

            <Modal show={show} onHide={() => setShow(false)}>
                <Modal.Header closeButton>
                    Sign Up
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit(onSubmit)}>

                        {/* Name */}
                        <FormGroup className="mb-3">
                            <FloatingLabel label="Enter Name">
                                <Form.Control {...register("userName", { required: "This field is required", minLength: { value: 4, message: "Minimum 4 chars" } })} />
                                {errors.userName && <div className="text-danger">{errors.userName.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        {/* Email */}
                        <FormGroup className="mb-3">
                            <FloatingLabel label="Enter Email">
                                <Form.Control type="email" {...register("userMail", { required: "Email is required" })} />
                                {errors.userMail && <div className="text-danger">{errors.userMail.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        {/* Password */}
                        <FormGroup className="mb-3">
                            <FloatingLabel label="Enter Password">
                                <Form.Control type="password" {...register("password", { required: "Password required", minLength: { value: 6, message: "Minimum 6 chars" } })} />
                                {errors.password && <div className="text-danger">{errors.password.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        {/* Contact */}
                        <FormGroup className="mb-3">
                            <FloatingLabel label="Contact Number">
                                <Form.Control type="text" {...register("userContact", { required: "Contact required" })} />
                                {errors.userContact && <div className="text-danger">{errors.userContact.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        {/* DOB */}
                        <FormGroup className="mb-3">
                            <FloatingLabel label="Birthdate">
                                <Form.Control type="date" {...register("birthdate")} />
                            </FloatingLabel>
                        </FormGroup>

                        {/* Image Upload */}
                        <FormGroup className="mb-3">
                            <Form.Label>Upload Profile Image</Form.Label>
                            <Form.Control type="file" accept="image/*" {...register("Img", { required: "Image is required" })} />
                            {errors.Img && <div className="text-danger">{errors.Img.message}</div>}
                        </FormGroup>

                        <Button type="submit" disabled={isSubmitting} className="btn btn-primary w-100">Submit</Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default SignupForm;
