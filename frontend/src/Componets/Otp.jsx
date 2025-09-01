import { Container, Row, Col, Form, FormGroup, Button, Card, CardBody, CardHeader, CardTitle } from "react-bootstrap"
import { useForm } from 'react-hook-form';



const Otp = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = (fromData) =>{ console.log(fromData)}
    return (
        <>

            <Container fluid className="mt-5">
                <Row className="offset-4">
                    <Col className="col-6">
                        <Card>
                            <CardHeader className="bg-success text-white">
                                <CardTitle>Email-Verification-process</CardTitle>
                            </CardHeader>
                            <CardBody>
                                <Form onSubmit={handleSubmit(onSubmit)}>
                                    <FormGroup className="mb-3">
                                        <Form.Label>Enter a Valid Code</Form.Label>
                                        <Form.Control {...register('otp', { required: { value: true, message: "this feild must be required" }, minLength: { value: 6, message: "Minimum length 6 must b require" } })} type="text" placeholder=""></Form.Control>
                                        {errors.otp && <div className="text-danger">{errors.otp.message}</div>}
                                        
                                    </FormGroup>
                                    <div>
                                        <Button type="submit" disabled={isSubmitting} className="btn btn-success">Verifiy</Button>
                                    </div>
                                </Form>
                            </CardBody>
                        </Card>


                    </Col>
                </Row>

            </Container>
        </>
    )
}

export default Otp
