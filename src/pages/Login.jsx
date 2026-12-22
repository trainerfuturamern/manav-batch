import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userLogin } from '../redux/userSlice';

function Login() {

    const [validated, setValidated] = useState(false);
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const {users} = useSelector((state)=>state.userState);
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const handleChange = (e) => {
        // console.log( e.target.name, e.target.value);

        setLoginData((prev) => {
            const updatedLoginData = {...prev};
            
            updatedLoginData[e.target.name] = e.target.value;
            return updatedLoginData;
        });

    }

    const handleSubmit = (event) => {
        const form = event.currentTarget;
        event.preventDefault();
        setValidated(true);
        if (form.checkValidity() === false) {

            event.stopPropagation();

            return ;
        }

        const user = users.find((u) => u.email === loginData.email);

        if(!user){
            toast.error("User not found!");
            return
        }

        if(user.password !== loginData.password){
            toast.error("Invalid credentials!");
            return
        }

        if(!user.status){
            toast.error("User is inactive, contact admin!");
            return
        }

        dispatch(userLogin(user));
        toast.success("User logged successfully!");
        navigate("/");
        
    }

    


    return (
        <Container className='mt-4'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>
                                User Login
                            </h4>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control onChange={handleChange} required type="email" name='email' placeholder="Enter email" />
                                    <Form.Control.Feedback type='invalid'>
                                        Please enter email
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control onChange={handleChange} required type="password" name='password' placeholder="Password" />
                                    <Form.Control.Feedback type='invalid'>
                                        Please enter password
                                    </Form.Control.Feedback>
                                </Form.Group>
                                <div className='d-grid'>
                                    <Button variant="primary" type="submit">
                                    Submit
                                </Button>
                                </div>
                                
                            </Form>
                        </Col>
                    </Row>
                    <Row>
                        <Col className='text-center mt-3'>
                            If you don't have an account, <Link to={'/register'} > Register </Link> now
                        </Col>
                    </Row>
                </Col>
            </Row>

        </Container>
    );
}

export default Login;