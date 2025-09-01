import { useState } from "react";
import { Button, Modal, FloatingLabel, Form, FormGroup, FormText } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { toast } from 'react-toastify';

export default function LoginForm({ setUser }) {   // ✅ accept setUser from Header
    const [show, setShow] = useState(false);

    function handleShow() { setShow(true) }
    function handleClose() { setShow(false) }

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = (data) => {
        const Payload = {
            Email: data.email,
            Password: data.password,
        };

        fetch('http://localhost:3000/api/user/login', {
            method: "POST",
            body: JSON.stringify(Payload),
            headers: { "Content-Type": "application/json; charset=UTF-8" }
        })
            .then(async (res) => {
                const data = await res.json();
                if (res.status === 200) {
                    const user = data.User;
                    localStorage.setItem("user", JSON.stringify(user));
                    setUser(user); // ✅ update parent state

                    toast.success("Login Successfully!", {
                        position: "top-right",
                        autoClose: 2000,
                        pauseOnHover: true,
                    });

                    setShow(false); // ✅ close modal
                } else {
                    toast.error(`Login failed: ${data.message || res.status}`, {
                        position: "top-right",
                    });
                }
            })
            .catch((err) => {
                toast.error(`Error: ${err.message}`, { position: "top-right" });
            });
    };

    return (
        <>
            <Button className='btn btn-success responsive-btn' onClick={handleShow}>Login in</Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton className="text-dark fw-bold">
                    Login
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <FormGroup className="mb-3">
                            <FloatingLabel controlId="txtName" label="Email">
                                <Form.Control
                                    {...register("email", { required: "this field is required" })}
                                    type="text"
                                    placeholder=""
                                />
                                {errors.email && <div className="text-danger">{errors.email.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <FloatingLabel controlId="txtRank" label="Password">
                                <Form.Control
                                    {...register('password', {
                                        required: "this field is required",
                                        minLength: { value: 6, message: "Minimum length is 6" }
                                    })}
                                    type="password"  // ✅ password instead of number
                                    placeholder=""
                                />
                                {errors.password && <div className="text-danger">{errors.password.message}</div>}
                            </FloatingLabel>
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn btn-primary"
                                style={{ minWidth: "100px" }}
                            >
                                Login
                            </Button>
                        </FormGroup>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    )
}
