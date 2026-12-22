import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { editProduct } from '../redux/productSlice';

function EditProduct() {

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {products} = useSelector((state) => state.productState);
    const {id} = useParams();
    const product = products.find((pr) => pr.id === Number(id));

    if(!product){
        return <h4 className='text-center mt-4'>Product not found!</h4>
    }

    const schema = yup.object().shape({
        name: yup.string().required("Please enter name"),
        price: yup.number().required("Please enter price"),
        description: yup.string().required("Please enter description"),
        image: yup.string().required("Add product image"),
        stock: yup.number().required("Please enter stock"),
    });

    const handleEditProduct = (values) => {

        values.id = Number(id); //6565656565

        dispatch(editProduct(values));
        toast.success("Product updated successfully!");
        navigate("/products/list");

    }



    return (
        <Container className='mt-4'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>
                                Edit Product
                            </h4>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <Formik
                                validationSchema={schema}
                                onSubmit={handleEditProduct}
                                initialValues={{
                                    name: product.name ||  '',
                                    price: product.price || "",
                                    description: product.description || "",
                                    image: product.image || "",
                                    stock: product.stock ||''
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
                                                Update Product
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

export default EditProduct;