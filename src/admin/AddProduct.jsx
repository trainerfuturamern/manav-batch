import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addProduct } from '../redux/productSlice';

function AddProduct() {

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {user} = useSelector((state) => state.userState);

    const schema = yup.object().shape({
        name: yup.string().required("Please enter name"),
        price: yup.number().required("Please enter price"),
        description: yup.string().required("Please enter description"),
        image: yup.string().required("Add product image"),
        stock: yup.number().required("Please enter stock"),
    });

    const handleAddProduct = (values) => {

        values.id = Date.now(); //6565656565
        values.user = user.id;

        dispatch(addProduct(values));
        toast.success("Product added successfully!");
        navigate("/products/list");

    }



    return (
        <Container className='mt-4'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>
                                Add Product
                            </h4>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <Formik
                                validationSchema={schema}
                                onSubmit={handleAddProduct}
                                initialValues={{
                                    name: '',
                                    price: "",
                                    description: "",
                                    image: "",
                                    stock:''
                                }}
                            >
                                {({ handleSubmit, handleChange, values, touched, errors }) => (
                                    <Form noValidate onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Product name</Form.Label>
                                            <Form.Control
                                                onChange={handleChange}
                                                type="text"
                                                name='name'
                                                placeholder="Enter name"
                                                value={values.name}
                                                isValid={touched.name && !errors.name}
                                                isInvalid={touched.name && !!errors.name}

                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.name}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Price</Form.Label>
                                            <Form.Control
                                                onChange={handleChange}
                                                type="number"
                                                name='price'
                                                value={values.price}
                                                placeholder="Enter price"
                                                isValid={touched.price && !errors.price}
                                                isInvalid={touched.price && !!errors.price}

                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.price}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Description</Form.Label>
                                            <Form.Control
                                                onChange={handleChange}
                                                as="textarea"
                                                rows={5}
                                                name='description'
                                                value={values.description}
                                                placeholder="Enter price"
                                                isValid={touched.description && !errors.description}
                                                isInvalid={touched.description && !!errors.description}

                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.description}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Photo</Form.Label>
                                            <Form.Control 
                                            onChange={handleChange} 
                                            type="text" 
                                            name='image' 
                                            value={values.image}
                                            placeholder="Photo"
                                             isValid={touched.image && !errors.image}
                                                isInvalid={touched.image && !!errors.image}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.image}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Stock</Form.Label>
                                            <Form.Control
                                             onChange={handleChange}
                                              type="number"
                                               name='stock'
                                              value={values.stock}
                                              
                                                placeholder="Stock"
                                                 isValid={touched.stock && !errors.stock}
                                                isInvalid={touched.stock && !!errors.stock}
                                                />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.stock}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <div className='d-grid'>
                                            <Button variant="primary" type="submit">
                                                Add Product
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

export default AddProduct;