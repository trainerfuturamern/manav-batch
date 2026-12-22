import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import * as formik from 'formik';
import * as yup from 'yup';
import { userRegister } from '../redux/userSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Register() {

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const schema = yup.object().shape({
        fullName: yup.string().required("Please enter fullname").min(2, "Funname should contain min 2 characters").max(50, "Fullname shouldn't exceed 50 characters"),
        email: yup.string().required("Please enter email").email("Please enter a valid email"),
        password: yup.string().required("Please enter password"),
        confirmPassword: yup.string().required("Please enter confirm password").oneOf([yup.ref("password")], "Confirm password should be same as password"),
    });

    const handleRegister = (values) => {

        values.id = Date.now(); //6565656565
        values.role = "user";
        values.status = true;

        delete values.confirmPassword;

        dispatch(userRegister(values));
        toast.success("User registered successfully!");
        navigate("/login");

    }



    return (
        <Container className='mt-4'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>
                                User Register
                            </h4>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <Formik
                                validationSchema={schema}
                                onSubmit={handleRegister}
                                initialValues={{
                                    fullName: '',
                                    email: "",
                                    password: "",
                                    confirmPassword: ""
                                }}
                            >
                                {({ handleSubmit, handleChange, values, touched, errors }) => (
                                    <Form noValidate onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Full name</Form.Label>
                                            <Form.Control
                                                onChange={handleChange}
                                                type="text"
                                                name='fullName'
                                                placeholder="Enter fullname"
                                                value={values.fullName}
                                                isValid={touched.fullName && !errors.fullName}
                                                isInvalid={touched.fullName && !!errors.fullName}

                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.fullName}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Email address</Form.Label>
                                            <Form.Control
                                                onChange={handleChange}
                                                type="email"
                                                name='email'
                                                value={values.email}
                                                placeholder="Enter email"
                                                isValid={touched.email && !errors.email}
                                                isInvalid={touched.email && !!errors.email}

                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.email}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control 
                                            onChange={handleChange} 
                                            type="password" 
                                            name='password' 
                                            value={values.password}
                                            placeholder="Password"
                                             isValid={touched.password && !errors.password}
                                                isInvalid={touched.password && !!errors.password}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.password}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Confirm Password</Form.Label>
                                            <Form.Control
                                             onChange={handleChange}
                                              type="password"
                                              value={values.confirmPassword}
                                               name='confirmPassword'
                                                placeholder="Confirm Password"
                                                 isValid={touched.confirmPassword && !errors.confirmPassword}
                                                isInvalid={touched.confirmPassword && !!errors.confirmPassword}
                                                />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.confirmPassword}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <div className='d-grid'>
                                            <Button variant="primary" type="submit">
                                                Register
                                            </Button>
                                        </div>

                                    </Form>
                                )}

                            </Formik>
                        </Col>
                    </Row>
                </Col>
            </Row>

        </Container>
    );
}

export default Register;