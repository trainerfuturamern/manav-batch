import { Button, Col, Container, Image, Modal, Row, Table } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import "./ListProducts.css";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { useState } from "react";
import { deleteProduct } from "../redux/productSlice";
import { toast } from "react-toastify";

const ListProducts = () => {

    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.productState);
    const [deleteProductIndex, setDeleteProductIndex] = useState(null);
    const [show, setShow] = useState(false);
    


    const handleClose = () => setShow(false);


    const handleProductDelete = (productId) => {
        setDeleteProductIndex(productId);
        setShow(true);
    }

    const confirmProductDelete = ()=>{
        dispatch(deleteProduct(deleteProductIndex));
        toast.success("Product deleted!");
        setShow(false);

    }



    return (
        <Container className="mt-4">
            <Row>
                <Col className="d-flex justify-content-between mb-4">
                    <h4>
                        List Products
                    </h4>

                    <Link to={'/products/add'} className="btn btn-success">
                        Add Product
                    </Link>
                </Col>
            </Row>
            {products.length > 0 ? (
                <Row>
                    <Col>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Photo</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Edit</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product, i) => (
                                    <tr key={i} >
                                        <td>
                                            {i + 1}
                                        </td>
                                        <td>
                                            <Image className="product-thumb" src={product.image} alt={product.name} />
                                        </td>
                                        <td>
                                            {product.name}
                                        </td>
                                        <td>
                                            ₹{product.price}
                                        </td>
                                        <td>
                                            {product.stock}
                                        </td>
                                        <td>
                                            <Link to={`/products/${product.id}`}>
                                                <CiEdit size={23} />
                                            </Link>

                                        </td>
                                        <td>
                                            <Button variant="danger" onClick={() => handleProductDelete(product.id)}>
                                                <MdDelete size={18} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </Table>
                    </Col>
                </Row>
            ) : (
                <Row>
                    <Col>
                        <h4 className="text-center mt-4">
                            Products not found!
                        </h4>
                    </Col>
                </Row>
            )}


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete this product?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmProductDelete}>
                       Delete
                    </Button>
                </Modal.Footer>
            </Modal>

        </Container>
    )
}

export default ListProducts;